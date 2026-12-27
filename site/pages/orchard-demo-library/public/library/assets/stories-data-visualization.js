import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_LQOWSNCX as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>ne,Sample2:()=>i,Sample3:()=>a,__namedExportsOrder:()=>re,default:()=>te}),te,ne,i,a,re;function ie(){return(ie=e((()=>{n(),te={render:r,title:`Components/Data visualization/Area chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},annotations:{control:`object`,name:`annotations`,description:`Notes to place on the chart, each at a data point.`,table:{category:`Settings`,type:{summary:`DateNote[]`,detail:`export interface DateNote {
  date: string;
  series?: string;
  text: string;
}`},defaultValue:{summary:`[]`}}},area:{control:`boolean`,name:`area`,description:`Fills the area under the line. The area chart always fills it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`true`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},dateLabel:{control:`text`,name:`dateLabel`,description:'The name of the date column in the table of the data. Without it, the text `date` of the language of the page: "Date" in English.',table:{category:`Settings`,type:{summary:`string`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideLegend:{control:`boolean`,name:`hideLegend`,description:`Leaves out the legend.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The highest value of the value axis.`,table:{category:`Settings`,type:{summary:`number`}}},min:{control:`number`,name:`min`,description:`The lowest value of the value axis.`,table:{category:`Settings`,type:{summary:`number`}}},reference:{control:`object`,name:`reference`,description:`One reference line, with a value and a label, such as a budget limit.`,table:{category:`Settings`,type:{summary:`ChartReference | null`,detail:`export interface ChartReference {
  value: number;
  label: string;
  variant?: 'target' | 'threshold' | 'today';
}`}}},references:{control:`object`,name:`references`,description:`Reference lines to draw across the chart, each with a value and a label.`,table:{category:`Settings`,type:{summary:`ChartReference[]`,detail:`export interface ChartReference {
  value: number;
  label: string;
  variant?: 'target' | 'threshold' | 'today';
}`},defaultValue:{summary:`[]`}}},series:{control:`object`,name:`series`,description:`The series to draw, each with its name and values.`,table:{category:`Settings`,type:{summary:`LineSeries[]`,detail:`export interface LineSeries {
  key: string;
  label: string;
  slot?: number;
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-area-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a date becomes the active reading, by pointer or keyboard. detail: { index, date, values }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; date: string | undefined; values: Readonly<Record<string, number | null | undefined>> | undefined; }`}}},"cf-area-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A chart that shows the size of one series over time as a filled area. `series` is \\[{ key, label }] and holds one series; any further series are ignored. `data` is \\[{ date: '2026-10-01', values: { \\[key]: number } }], in date order.\n\n`<cf-area-chart>`"}},confection:{guidance:`## When to use

- Show a volume that accumulates or that matters in its size, such as stored data, active sessions, or daily spend.
- Show one series where the distance from zero is part of the message.
- Show one series with a budget or a limit drawn across it.

## When not to use

- There are 2 or more series: use [\`multi-series-line-chart\`](?path=/docs/components-data-visualization-multi-series-line-chart--docs), or [\`stacked-area-chart\`](?path=/docs/components-data-visualization-stacked-area-chart--docs) when they add up to a total.
- The distance from zero is not meaningful, such as a rate that stays between 97% and 99%: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs), which can start above zero.
- The values are counts for separate periods: use [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs).
- The trend sits beside a number, in a table cell or a tile: use [\`sparkline\`](?path=/docs/components-data-visualization-sparkline--docs).

## Content rules

1. Name the chart for what it measures and for which period: "Records data lake size, October 2026".
2. Name the series for what it measures. A single series has no legend, so the title carries the name.
3. Name a reference line with a noun and its value: "Daily budget, $2,600".
4. Write the summary as one sentence that states the finding.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each row.
- 1.4.1 Use of color: the values are written as text (end label, tooltip, reading, and table), and the series is named in the chart title.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1. They use text tokens, never a series color.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and text keeps its size.
- 1.4.11 Non-text contrast: marks meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip, and it stays until the pointer leaves or focus moves. The tooltip repeats values that the arrow-key reading and the data table also give, and it does not take the pointer.
- 2.1.1 Keyboard: every value is reachable with the arrow keys, and the data table opens with Enter or Space.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs): the same chart with a value axis that may start above zero, and with several series.
- [\`multi-series-line-chart\`](?path=/docs/components-data-visualization-multi-series-line-chart--docs): several series on one scale.
- [\`stacked-area-chart\`](?path=/docs/components-data-visualization-stacked-area-chart--docs): several series stacked into a total.
- [\`sparkline\`](?path=/docs/components-data-visualization-sparkline--docs): the same trend with no axes.
- \`chart-axis, chart-tooltip, chart-data-table\`: the parts every chart shares.`,components:{"cf-area-chart":{attributes:{area:`area`,dateLabel:`date-label`,format:`format`,hideLegend:`hide-legend`,hideTable:`hide-table`,label:`label`,max:`max`,min:`min`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`},defaults:{annotations:[],area:!0,data:[],format:`number`,hideLegend:!1,hideTable:!1,label:``,references:[],series:[],size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},ne={name:`Daily spend with a budget line`,args:{annotations:[],area:!0,data:[{date:`2026-10-01`,values:{spend:2230}},{date:`2026-10-02`,values:{spend:2312}},{date:`2026-10-03`,values:{spend:2198}},{date:`2026-10-04`,values:{spend:2370}},{date:`2026-10-05`,values:{spend:2282}},{date:`2026-10-06`,values:{spend:2166}},{date:`2026-10-07`,values:{spend:2324}},{date:`2026-10-08`,values:{spend:2256}},{date:`2026-10-09`,values:{spend:2382}},{date:`2026-10-10`,values:{spend:2222}},{date:`2026-10-11`,values:{spend:2324}},{date:`2026-10-12`,values:{spend:2384}},{date:`2026-10-13`,values:{spend:2264}},{date:`2026-10-14`,values:{spend:2320}},{date:`2026-10-15`,values:{spend:2314}},{date:`2026-10-16`,values:{spend:2396}},{date:`2026-10-17`,values:{spend:2282}},{date:`2026-10-18`,values:{spend:2454}},{date:`2026-10-19`,values:{spend:2366}},{date:`2026-10-20`,values:{spend:2250}},{date:`2026-10-21`,values:{spend:2408}},{date:`2026-10-22`,values:{spend:2340}},{date:`2026-10-23`,values:{spend:2466}},{date:`2026-10-24`,values:{spend:2306}},{date:`2026-10-25`,values:{spend:2408}},{date:`2026-10-26`,values:{spend:2468}},{date:`2026-10-27`,values:{spend:2348}},{date:`2026-10-28`,values:{spend:2404}},{date:`2026-10-29`,values:{spend:2398}},{date:`2026-10-30`,values:{spend:2480}}],format:`currency`,hideLegend:!1,hideTable:!1,label:`Daily spend, October 2026`,references:[],series:[{key:`spend`,label:`Storefront`,slot:1}],size:`md`,skeletonActive:!1,summary:`Storefront spent between $2,166 and $2,480 a day and stayed under the $2,600 daily budget.`,unit:``,reference:{value:2600,label:`Daily budget`},innerHTML:``},parameters:{confection:{tag:`cf-area-chart`}}},i={name:`Stored data that only grows, large`,args:{annotations:[{date:`2026-10-20`,series:`tb`,text:`New archive`}],area:!0,data:[{date:`2026-10-01`,values:{tb:410.8}},{date:`2026-10-02`,values:{tb:415.9}},{date:`2026-10-03`,values:{tb:418.2}},{date:`2026-10-04`,values:{tb:422.9}},{date:`2026-10-05`,values:{tb:424}},{date:`2026-10-06`,values:{tb:428.4}},{date:`2026-10-07`,values:{tb:432.3}},{date:`2026-10-08`,values:{tb:433.9}},{date:`2026-10-09`,values:{tb:437.8}},{date:`2026-10-10`,values:{tb:440.8}},{date:`2026-10-11`,values:{tb:445}},{date:`2026-10-12`,values:{tb:446.7}},{date:`2026-10-13`,values:{tb:451.9}},{date:`2026-10-14`,values:{tb:454}},{date:`2026-10-15`,values:{tb:455.6}},{date:`2026-10-16`,values:{tb:460.7}},{date:`2026-10-17`,values:{tb:463}},{date:`2026-10-18`,values:{tb:467.7}},{date:`2026-10-19`,values:{tb:468.8}},{date:`2026-10-20`,values:{tb:473.2}},{date:`2026-10-21`,values:{tb:477.1}},{date:`2026-10-22`,values:{tb:478.7}},{date:`2026-10-23`,values:{tb:482.6}},{date:`2026-10-24`,values:{tb:485.6}},{date:`2026-10-25`,values:{tb:489.8}},{date:`2026-10-26`,values:{tb:491.5}},{date:`2026-10-27`,values:{tb:496.7}},{date:`2026-10-28`,values:{tb:498.8}},{date:`2026-10-29`,values:{tb:500.4}},{date:`2026-10-30`,values:{tb:505.5}}],format:`number`,hideLegend:!1,hideTable:!1,label:`Records data lake size, October 2026`,references:[],series:[{key:`tb`,label:`Stored data`,slot:2}],size:`lg`,skeletonActive:!1,summary:`The records data lake grew every day of October 2026, from 411 TB to 506 TB.`,unit:`TB`,innerHTML:``},parameters:{confection:{tag:`cf-area-chart`}}},a={name:`Weekly pattern, small, no table`,args:{annotations:[],area:!0,data:[{date:`2026-10-17`,values:{sessions:2600}},{date:`2026-10-18`,values:{sessions:2980}},{date:`2026-10-19`,values:{sessions:4980}},{date:`2026-10-20`,values:{sessions:5810}},{date:`2026-10-21`,values:{sessions:5340}},{date:`2026-10-22`,values:{sessions:4730}},{date:`2026-10-23`,values:{sessions:5490}},{date:`2026-10-24`,values:{sessions:2520}},{date:`2026-10-25`,values:{sessions:3120}},{date:`2026-10-26`,values:{sessions:4890}},{date:`2026-10-27`,values:{sessions:5370}},{date:`2026-10-28`,values:{sessions:5640}},{date:`2026-10-29`,values:{sessions:5010}},{date:`2026-10-30`,values:{sessions:5260}}],format:`number`,hideLegend:!1,hideTable:!0,label:`Signed-in sessions, last 14 days`,references:[],series:[{key:`sessions`,label:`Sessions`,slot:3}],size:`sm`,skeletonActive:!1,summary:`Sessions drop by about half on Saturdays and Sundays.`,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-area-chart`}}},re=[`Sample1`,`Sample2`,`Sample3`],ne.parameters={...ne.parameters,docs:{...ne.parameters?.docs,source:{originalSource:`{
  "name": "Daily spend with a budget line",
  "args": {
    "annotations": [],
    "area": true,
    "data": [
      {
        "date": "2026-10-01",
        "values": {
          "spend": 2230
        }
      },
      {
        "date": "2026-10-02",
        "values": {
          "spend": 2312
        }
      },
      {
        "date": "2026-10-03",
        "values": {
          "spend": 2198
        }
      },
      {
        "date": "2026-10-04",
        "values": {
          "spend": 2370
        }
      },
      {
        "date": "2026-10-05",
        "values": {
          "spend": 2282
        }
      },
      {
        "date": "2026-10-06",
        "values": {
          "spend": 2166
        }
      },
      {
        "date": "2026-10-07",
        "values": {
          "spend": 2324
        }
      },
      {
        "date": "2026-10-08",
        "values": {
          "spend": 2256
        }
      },
      {
        "date": "2026-10-09",
        "values": {
          "spend": 2382
        }
      },
      {
        "date": "2026-10-10",
        "values": {
          "spend": 2222
        }
      },
      {
        "date": "2026-10-11",
        "values": {
          "spend": 2324
        }
      },
      {
        "date": "2026-10-12",
        "values": {
          "spend": 2384
        }
      },
      {
        "date": "2026-10-13",
        "values": {
          "spend": 2264
        }
      },
      {
        "date": "2026-10-14",
        "values": {
          "spend": 2320
        }
      },
      {
        "date": "2026-10-15",
        "values": {
          "spend": 2314
        }
      },
      {
        "date": "2026-10-16",
        "values": {
          "spend": 2396
        }
      },
      {
        "date": "2026-10-17",
        "values": {
          "spend": 2282
        }
      },
      {
        "date": "2026-10-18",
        "values": {
          "spend": 2454
        }
      },
      {
        "date": "2026-10-19",
        "values": {
          "spend": 2366
        }
      },
      {
        "date": "2026-10-20",
        "values": {
          "spend": 2250
        }
      },
      {
        "date": "2026-10-21",
        "values": {
          "spend": 2408
        }
      },
      {
        "date": "2026-10-22",
        "values": {
          "spend": 2340
        }
      },
      {
        "date": "2026-10-23",
        "values": {
          "spend": 2466
        }
      },
      {
        "date": "2026-10-24",
        "values": {
          "spend": 2306
        }
      },
      {
        "date": "2026-10-25",
        "values": {
          "spend": 2408
        }
      },
      {
        "date": "2026-10-26",
        "values": {
          "spend": 2468
        }
      },
      {
        "date": "2026-10-27",
        "values": {
          "spend": 2348
        }
      },
      {
        "date": "2026-10-28",
        "values": {
          "spend": 2404
        }
      },
      {
        "date": "2026-10-29",
        "values": {
          "spend": 2398
        }
      },
      {
        "date": "2026-10-30",
        "values": {
          "spend": 2480
        }
      }
    ],
    "format": "currency",
    "hideLegend": false,
    "hideTable": false,
    "label": "Daily spend, October 2026",
    "references": [],
    "series": [
      {
        "key": "spend",
        "label": "Storefront",
        "slot": 1
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "summary": "Storefront spent between $2,166 and $2,480 a day and stayed under the $2,600 daily budget.",
    "unit": "",
    "reference": {
      "value": 2600,
      "label": "Daily budget"
    },
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-area-chart"
    }
  }
}`,...ne.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  "name": "Stored data that only grows, large",
  "args": {
    "annotations": [
      {
        "date": "2026-10-20",
        "series": "tb",
        "text": "New archive"
      }
    ],
    "area": true,
    "data": [
      {
        "date": "2026-10-01",
        "values": {
          "tb": 410.8
        }
      },
      {
        "date": "2026-10-02",
        "values": {
          "tb": 415.9
        }
      },
      {
        "date": "2026-10-03",
        "values": {
          "tb": 418.2
        }
      },
      {
        "date": "2026-10-04",
        "values": {
          "tb": 422.9
        }
      },
      {
        "date": "2026-10-05",
        "values": {
          "tb": 424
        }
      },
      {
        "date": "2026-10-06",
        "values": {
          "tb": 428.4
        }
      },
      {
        "date": "2026-10-07",
        "values": {
          "tb": 432.3
        }
      },
      {
        "date": "2026-10-08",
        "values": {
          "tb": 433.9
        }
      },
      {
        "date": "2026-10-09",
        "values": {
          "tb": 437.8
        }
      },
      {
        "date": "2026-10-10",
        "values": {
          "tb": 440.8
        }
      },
      {
        "date": "2026-10-11",
        "values": {
          "tb": 445
        }
      },
      {
        "date": "2026-10-12",
        "values": {
          "tb": 446.7
        }
      },
      {
        "date": "2026-10-13",
        "values": {
          "tb": 451.9
        }
      },
      {
        "date": "2026-10-14",
        "values": {
          "tb": 454
        }
      },
      {
        "date": "2026-10-15",
        "values": {
          "tb": 455.6
        }
      },
      {
        "date": "2026-10-16",
        "values": {
          "tb": 460.7
        }
      },
      {
        "date": "2026-10-17",
        "values": {
          "tb": 463
        }
      },
      {
        "date": "2026-10-18",
        "values": {
          "tb": 467.7
        }
      },
      {
        "date": "2026-10-19",
        "values": {
          "tb": 468.8
        }
      },
      {
        "date": "2026-10-20",
        "values": {
          "tb": 473.2
        }
      },
      {
        "date": "2026-10-21",
        "values": {
          "tb": 477.1
        }
      },
      {
        "date": "2026-10-22",
        "values": {
          "tb": 478.7
        }
      },
      {
        "date": "2026-10-23",
        "values": {
          "tb": 482.6
        }
      },
      {
        "date": "2026-10-24",
        "values": {
          "tb": 485.6
        }
      },
      {
        "date": "2026-10-25",
        "values": {
          "tb": 489.8
        }
      },
      {
        "date": "2026-10-26",
        "values": {
          "tb": 491.5
        }
      },
      {
        "date": "2026-10-27",
        "values": {
          "tb": 496.7
        }
      },
      {
        "date": "2026-10-28",
        "values": {
          "tb": 498.8
        }
      },
      {
        "date": "2026-10-29",
        "values": {
          "tb": 500.4
        }
      },
      {
        "date": "2026-10-30",
        "values": {
          "tb": 505.5
        }
      }
    ],
    "format": "number",
    "hideLegend": false,
    "hideTable": false,
    "label": "Records data lake size, October 2026",
    "references": [],
    "series": [
      {
        "key": "tb",
        "label": "Stored data",
        "slot": 2
      }
    ],
    "size": "lg",
    "skeletonActive": false,
    "summary": "The records data lake grew every day of October 2026, from 411 TB to 506 TB.",
    "unit": "TB",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-area-chart"
    }
  }
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  "name": "Weekly pattern, small, no table",
  "args": {
    "annotations": [],
    "area": true,
    "data": [
      {
        "date": "2026-10-17",
        "values": {
          "sessions": 2600
        }
      },
      {
        "date": "2026-10-18",
        "values": {
          "sessions": 2980
        }
      },
      {
        "date": "2026-10-19",
        "values": {
          "sessions": 4980
        }
      },
      {
        "date": "2026-10-20",
        "values": {
          "sessions": 5810
        }
      },
      {
        "date": "2026-10-21",
        "values": {
          "sessions": 5340
        }
      },
      {
        "date": "2026-10-22",
        "values": {
          "sessions": 4730
        }
      },
      {
        "date": "2026-10-23",
        "values": {
          "sessions": 5490
        }
      },
      {
        "date": "2026-10-24",
        "values": {
          "sessions": 2520
        }
      },
      {
        "date": "2026-10-25",
        "values": {
          "sessions": 3120
        }
      },
      {
        "date": "2026-10-26",
        "values": {
          "sessions": 4890
        }
      },
      {
        "date": "2026-10-27",
        "values": {
          "sessions": 5370
        }
      },
      {
        "date": "2026-10-28",
        "values": {
          "sessions": 5640
        }
      },
      {
        "date": "2026-10-29",
        "values": {
          "sessions": 5010
        }
      },
      {
        "date": "2026-10-30",
        "values": {
          "sessions": 5260
        }
      }
    ],
    "format": "number",
    "hideLegend": false,
    "hideTable": true,
    "label": "Signed-in sessions, last 14 days",
    "references": [],
    "series": [
      {
        "key": "sessions",
        "label": "Sessions",
        "slot": 3
      }
    ],
    "size": "sm",
    "skeletonActive": false,
    "summary": "Sessions drop by about half on Saturdays and Sundays.",
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-area-chart"
    }
  }
}`,...a.parameters?.docs?.source}}}})))()}var ae=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>se,default:()=>oe}),oe,o,s,c,se;function ce(){return(ce=e((()=>{n(),oe={render:r,title:`Components/Data visualization/Bar chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},annotations:{control:`object`,name:`annotations`,description:`Notes to place on the chart, each at a data point.`,table:{category:`Settings`,type:{summary:`CategoryNote[]`,detail:`export interface CategoryNote {
  label: string;
  series?: string;
  text: string;
}`},defaultValue:{summary:`[]`}}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the category column in the table of the data. Without it, the text `category` of the language of the page: "Category" in English.',table:{category:`Settings`,type:{summary:`string`}}},color:{control:`number`,name:`color`,description:`The categorical color of the bars, from 1 to 8.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},labels:{control:`select`,options:[`auto`,`all`,`none`],name:`labels`,description:`Which value labels show over the bars: auto, all, or none.`,table:{category:`Settings`,type:{summary:`'auto' | 'all' | 'none'`},defaultValue:{summary:`"auto"`}}},references:{control:`object`,name:`references`,description:`Reference lines to draw across the chart, each with a value and a label.`,table:{category:`Settings`,type:{summary:`ChartReference[]`,detail:`export interface ChartReference {
  value: number;
  label: string;
  variant?: 'target' | 'threshold' | 'today';
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:'The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-bar-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value }.`,control:!1,table:{category:`Events`,type:{summary:`BarFocus`}}},"cf-bar-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A chart that compares one value across categories as vertical bars. `references` is \\[{ value, label, variant }] and draws a reference line for each. `annotations` is \\[{ label, text }] and labels the bar of the category with that label.\n\n`<cf-bar-chart>`"}},confection:{guidance:`## When to use

- Compare one measure across 3 to 12 categories, such as October 2026 spend for each account.
- Show a count for each class, such as open findings for each severity.
- Show change above and below zero, such as the change in budget from September for each account.
- Show the highest and the lowest value at a glance. The highest bar carries its value.

## When not to use

- The category names are long or there are more than 12 categories: use [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs).
- The categories are days or other periods in order, and there are many of them: use [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs).
- Each bar splits into parts: use [\`stacked-bar-chart\`](?path=/docs/components-data-visualization-stacked-bar-chart--docs).
- The values are a trend over time: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs).
- The categories are parts of one whole: use [\`donut-chart\`](?path=/docs/components-data-visualization-donut-chart--docs) for up to 6 parts, or [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs) to rank them.
- One number is the story: use [\`metric-card\`](?path=/docs/components-cards-metric-card--docs).

## Content rules

1. Name the chart for what it measures and for which period: "Service spend by account, October 2026".
2. Write the summary as one sentence that states the finding: "Ridgeline Outfitters spent the most in October 2026, $73,910."
3. Name the unit once, in the title or the value label of the table, and let ticks and labels carry the number.
4. Write category names as people say them. Use full account names when they fit and the short name when they do not.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: the values are written as text (tooltip, reading, and table), and every series is named in text.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1. They use text tokens, never a series color.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and text keeps its size.
- 1.4.11 Non-text contrast: marks meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip, and it stays until the pointer leaves or focus moves. The tooltip repeats values that the arrow-key reading and the data table also give, and it does not take the pointer.
- 2.1.1 Keyboard: every value is reachable with the arrow keys, and the data table opens with Enter or Space.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs): long names or many categories.
- [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs): values by date or period.
- [\`stacked-bar-chart\`](?path=/docs/components-data-visualization-stacked-bar-chart--docs): bars that split into parts.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs): the parts every chart shares.
- [\`legend\`](?path=/docs/components-data-display-legend--docs): names the series of any chart with 2 or more series.`,components:{"cf-bar-chart":{attributes:{categoryLabel:`category-label`,color:`color`,format:`format`,hideTable:`hide-table`,label:`label`,labels:`labels`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`,valueLabel:`value-label`},defaults:{annotations:[],color:1,data:[],format:`number`,hideTable:!1,label:``,labels:`auto`,references:[],size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},o={name:`Spend by team with a budget line and a note`,args:{annotations:[{label:`Billing`,text:`Data backfill`}],color:1,data:[{label:`Records team`,value:58280},{label:`Storefront`,value:43490},{label:`Billing`,value:73910},{label:`Support`,value:29890},{label:`Platform`,value:24010}],format:`currency`,hideTable:!1,label:`Spend by team, October 2026`,labels:`auto`,references:[{value:6e4,label:`Monthly budget`}],size:`md`,skeletonActive:!1,summary:`Billing is the only team over the $60,000 monthly budget.`,unit:``,categoryLabel:`Team`,valueLabel:`Spend, October 2026`,innerHTML:``},parameters:{confection:{tag:`cf-bar-chart`}}},s={name:`Counts, in another color, small`,args:{annotations:[],color:4,data:[{label:`Critical`,value:3},{label:`High`,value:14},{label:`Medium`,value:41},{label:`Low`,value:67}],format:`number`,hideTable:!1,label:`Open findings by severity`,labels:`auto`,references:[],size:`sm`,skeletonActive:!1,summary:`Most open findings are low severity. 3 are critical.`,unit:``,categoryLabel:`Severity`,valueLabel:`Open findings`,innerHTML:``},parameters:{confection:{tag:`cf-bar-chart`}}},c={name:`Negative percent values, large, all labels`,args:{annotations:[],color:1,data:[{label:`Records team`,value:12.4},{label:`Storefront`,value:-6.1},{label:`Billing`,value:21.8},{label:`Support`,value:-2.3},{label:`Platform`,value:4.9},{label:`Search`,value:.8},{label:`Mobile`,value:-9.4}],format:`percent`,hideTable:!1,label:`Budget change by team`,labels:`all`,references:[],size:`lg`,skeletonActive:!1,summary:`3 teams spent less than in September. Billing spent 21.8% more.`,unit:``,categoryLabel:`Team`,valueLabel:`Change from September`,innerHTML:``},parameters:{confection:{tag:`cf-bar-chart`}}},se=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Spend by team with a budget line and a note",
  "args": {
    "annotations": [
      {
        "label": "Billing",
        "text": "Data backfill"
      }
    ],
    "color": 1,
    "data": [
      {
        "label": "Records team",
        "value": 58280
      },
      {
        "label": "Storefront",
        "value": 43490
      },
      {
        "label": "Billing",
        "value": 73910
      },
      {
        "label": "Support",
        "value": 29890
      },
      {
        "label": "Platform",
        "value": 24010
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Spend by team, October 2026",
    "labels": "auto",
    "references": [
      {
        "value": 60000,
        "label": "Monthly budget"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "summary": "Billing is the only team over the $60,000 monthly budget.",
    "unit": "",
    "categoryLabel": "Team",
    "valueLabel": "Spend, October 2026",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-bar-chart"
    }
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "Counts, in another color, small",
  "args": {
    "annotations": [],
    "color": 4,
    "data": [
      {
        "label": "Critical",
        "value": 3
      },
      {
        "label": "High",
        "value": 14
      },
      {
        "label": "Medium",
        "value": 41
      },
      {
        "label": "Low",
        "value": 67
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Open findings by severity",
    "labels": "auto",
    "references": [],
    "size": "sm",
    "skeletonActive": false,
    "summary": "Most open findings are low severity. 3 are critical.",
    "unit": "",
    "categoryLabel": "Severity",
    "valueLabel": "Open findings",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-bar-chart"
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "Negative percent values, large, all labels",
  "args": {
    "annotations": [],
    "color": 1,
    "data": [
      {
        "label": "Records team",
        "value": 12.4
      },
      {
        "label": "Storefront",
        "value": -6.1
      },
      {
        "label": "Billing",
        "value": 21.8
      },
      {
        "label": "Support",
        "value": -2.3
      },
      {
        "label": "Platform",
        "value": 4.9
      },
      {
        "label": "Search",
        "value": 0.8
      },
      {
        "label": "Mobile",
        "value": -9.4
      }
    ],
    "format": "percent",
    "hideTable": false,
    "label": "Budget change by team",
    "labels": "all",
    "references": [],
    "size": "lg",
    "skeletonActive": false,
    "summary": "3 teams spent less than in September. Billing spent 21.8% more.",
    "unit": "",
    "categoryLabel": "Team",
    "valueLabel": "Change from September",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-bar-chart"
    }
  }
}`,...c.parameters?.docs?.source}}}})))()}var le=t({Sample1:()=>l,Sample2:()=>u,Sample3:()=>d,__namedExportsOrder:()=>de,default:()=>ue}),ue,l,u,d,de;function fe(){return(fe=e((()=>{n(),ue={render:r,title:`Components/Data visualization/Bubble chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},annotations:{control:`object`,name:`annotations`,description:`Notes to place on the chart, each at a data point.`,table:{category:`Settings`,type:{summary:`ScatterNote[]`,detail:`export interface ScatterNote {
  id: ChartRow[string];
  text: string;
}`},defaultValue:{summary:`[]`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},emptyHeading:{control:`text`,name:`emptyHeading`,description:'The heading shown when there is nothing to show. Without it, the text `noDataForPeriod` of the language of the page: "No data for this period" in English.',table:{category:`Settings`,type:{summary:`string`}}},emptyText:{control:`text`,name:`emptyText`,description:`The text shown when there is nothing to show.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},groupLabel:{control:`text`,name:`groupLabel`,description:'The name of the group column in the table of the data. Without it, the text `group` of the language of the page: "Group" in English.',table:{category:`Settings`,type:{summary:`string`}}},groups:{control:`object`,name:`groups`,description:`The groups of marks, each with a key, a label, and a categorical color. At most 3 are drawn apart.`,table:{category:`Settings`,type:{summary:`ScatterGroupInput[]`,detail:`export interface ScatterGroupInput {
  key: string;
  label: string;
  slot?: number;
}`},defaultValue:{summary:`[]`}}},hidden:{control:`object`,name:`hidden`,description:`The keys of the groups that are switched off.`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},interactiveLegend:{control:`boolean`,name:`interactiveLegend`,description:`Lets the reader show and hide groups through the legend.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},nameLabel:{control:`text`,name:`nameLabel`,description:'The name of the column of point names in the table of the data. Without it, the text `name` of the language of the page: "Name" in English.',table:{category:`Settings`,type:{summary:`string`}}},references:{control:`object`,name:`references`,description:`Reference lines to draw across the chart, each with a value and a label.`,table:{category:`Settings`,type:{summary:`ScatterReference[]`,detail:`export interface ScatterReference extends ChartReference {
  axis?: 'x' | 'y';
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},sizeFormat:{control:`select`,options:[`number`,`percent`,`currency`],name:`sizeFormat`,description:`How a size value is written: as a number, an amount of money, or a percent.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},sizeLabel:{control:`text`,name:`sizeLabel`,description:'The name of what the area of a bubble shows. Without it, the text `size` of the language of the page: "Size" in English.',table:{category:`Settings`,type:{summary:`string`}}},sizeUnit:{control:`text`,name:`sizeUnit`,description:`The unit written after a size value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},xFormat:{control:`select`,options:[`number`,`percent`,`currency`],name:`xFormat`,description:`How a value of the horizontal axis is written.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},xLabel:{control:`text`,name:`xLabel`,description:'The name of the horizontal axis. Without it, the text `xAxis` of the language of the page: "X" in English.',table:{category:`Settings`,type:{summary:`string`}}},xUnit:{control:`text`,name:`xUnit`,description:`The unit written after a value of the horizontal axis.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},yLabel:{control:`text`,name:`yLabel`,description:'The name of the vertical axis. Without it, the text `yAxis` of the language of the page: "Y" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-bubble-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a mark becomes the active reading, by pointer or keyboard. detail: { index, ...item }, the data item with its index.`,control:!1,table:{category:`Events`,type:{summary:`RowFocus`}}},"cf-bubble-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A chart that plots each item by two numbers and sizes it by a third. `data` is \\[{ id, label, x, y, size, group }]. The area of a bubble is proportional to `size`, so a bubble with 4 times the value has 4 times the area and twice the radius. Bubbles of at most 3 groups take the colors of the scatter plot. All other properties are the scatter plot's.\n\n`<cf-bubble-chart>`"}},confection:{guidance:`## When to use

- Three measures of the same items, such as monthly spend, compliance score, and number of users for each workload.
- 5 to 40 items. More items overlap too much to read.
- A third measure that is a count or an amount that cannot be negative.

## When not to use

- Two measures: use [\`scatter-plot\`](?path=/docs/components-data-visualization-scatter-plot--docs).
- A third measure that can be zero or negative, or that readers must compare exactly: use a table or a [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs). People judge area less precisely than length.
- Values over time: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs).
- More than 3 groups that need to be told apart: filter to 3 groups, or show one bubble chart for each group.

## Content rules

1. The \`label\` states what is plotted and the period: "Workload spend, compliance score, and users, October 2026".
2. \`size-label\` names what the area shows: "Users". The size key reads "Area shows users".
3. The \`summary\` is one sentence with a finding that uses all 3 measures where it can.
4. Item names are the names people use, the same in the tooltip and the table.
5. Text never takes a series color.

## Accessibility

- 1.1.1 Non-text content: the plot is \`aria-hidden\`. The \`summary\` states the finding, and the data table holds every value, including the size.
- 1.3.1 Info and relationships: the chart is a \`figure\`. The plot is a labelled group that is described by the summary. The size key is an image with a text alternative that states what the area shows and the largest value.
- 1.4.1 Use of color: the group name is in the legend, the tooltip, and the table. Position and size carry the values.
- 1.4.11 Non-text contrast: each outline color has at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every bubble can be read with the arrow keys.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): each bubble has a target of at least 24 px; the table disclosure is at least 24 px tall.
- 4.1.3 Status messages: the live region announces each reading.
- ARIA pattern: None. The plot is a \`group\` with a name, and the live region announces readings.

## Related items

- [\`scatter-plot\`](?path=/docs/components-data-visualization-scatter-plot--docs): the same plot with 2 measures and a marker shape for each group.
- [\`reference-line\`](?path=/docs/components-data-visualization-reference-line--docs), [\`chart-annotation\`](?path=/docs/components-data-visualization-chart-annotation--docs): the parts it reuses.
- [\`interactive-legend\`](?path=/docs/components-data-visualization-interactive-legend--docs): the legend that switches groups.
- [\`chart-empty-state\`](?path=/docs/components-data-visualization-chart-empty-state--docs): the display when there is no data.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs), [\`legend\`](?path=/docs/components-data-display-legend--docs): the parts it reuses.`,components:{"cf-bubble-chart":{attributes:{emptyHeading:`empty-heading`,emptyText:`empty-text`,format:`format`,groupLabel:`group-label`,hideTable:`hide-table`,interactiveLegend:`interactive-legend`,label:`label`,nameLabel:`name-label`,size:`size`,sizeFormat:`size-format`,sizeLabel:`size-label`,sizeUnit:`size-unit`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`,xFormat:`x-format`,xLabel:`x-label`,xUnit:`x-unit`,yLabel:`y-label`},defaults:{annotations:[],data:[],emptyText:``,format:`number`,groups:[],hidden:[],hideTable:!1,interactiveLegend:!1,label:``,references:[],size:`md`,sizeFormat:`number`,sizeUnit:``,skeletonActive:!1,summary:``,unit:``,xFormat:`number`,xUnit:``}}},events:[`cf-point-focus`]}}},l={name:`Three teams`,args:{annotations:[],data:[{id:`portal`,label:`Storefront portal`,x:38200,y:96,size:412e3,group:`records`},{id:`search`,label:`Search index`,x:27400,y:91,size:286e3,group:`records`},{id:`export`,label:`Export jobs`,x:9100,y:88,size:58e3,group:`records`},{id:`auth`,label:`Sign-in service`,x:44900,y:99,size:9400,group:`billing`},{id:`invoices`,label:`Invoice runner`,x:21800,y:94,size:31e3,group:`billing`},{id:`ledger`,label:`Ledger sync`,x:13600,y:82,size:6200,group:`billing`},{id:`orders`,label:`Online orders`,x:31500,y:79,size:198e3,group:`support`},{id:`tickets`,label:`Ticket desk`,x:12400,y:85,size:74e3,group:`support`},{id:`chat`,label:`Chat relay`,x:5200,y:72,size:8800,group:`support`}],emptyText:``,format:`percent`,groups:[{key:`records`,label:`Records team`},{key:`billing`,label:`Billing`},{key:`support`,label:`Support`}],hidden:[],hideTable:!1,interactiveLegend:!1,label:`Workload spend, compliance score, and users, October 2026`,references:[],size:`md`,sizeFormat:`number`,sizeUnit:`users`,skeletonActive:!1,summary:`Spend and compliance are both highest for the storefront and sign-in workloads.`,unit:``,xFormat:`currency`,xUnit:``,xLabel:`Monthly spend`,yLabel:`Compliance score`,sizeLabel:`Users`,nameLabel:`Workload`,groupLabel:`Team`,innerHTML:``},parameters:{confection:{tag:`cf-bubble-chart`}}},u={name:`With a compliance floor and a legend that hides teams`,args:{annotations:[],data:[{id:`portal`,label:`Storefront portal`,x:38200,y:96,size:412e3,group:`records`},{id:`search`,label:`Search index`,x:27400,y:91,size:286e3,group:`records`},{id:`export`,label:`Export jobs`,x:9100,y:88,size:58e3,group:`records`},{id:`auth`,label:`Sign-in service`,x:44900,y:99,size:9400,group:`billing`},{id:`invoices`,label:`Invoice runner`,x:21800,y:94,size:31e3,group:`billing`},{id:`ledger`,label:`Ledger sync`,x:13600,y:82,size:6200,group:`billing`},{id:`orders`,label:`Online orders`,x:31500,y:79,size:198e3,group:`support`},{id:`tickets`,label:`Ticket desk`,x:12400,y:85,size:74e3,group:`support`},{id:`chat`,label:`Chat relay`,x:5200,y:72,size:8800,group:`support`}],emptyText:``,format:`percent`,groups:[{key:`records`,label:`Records team`},{key:`billing`,label:`Billing`},{key:`support`,label:`Support`}],hidden:[],hideTable:!1,interactiveLegend:!0,label:`Workload spend, compliance score, and users, October 2026`,references:[{axis:`y`,value:90,label:`Compliance floor, 90%`,variant:`threshold`}],size:`lg`,sizeFormat:`number`,sizeUnit:`users`,skeletonActive:!1,summary:`5 workloads are under the 90% compliance floor.`,unit:``,xFormat:`currency`,xUnit:``,xLabel:`Monthly spend`,yLabel:`Compliance score`,sizeLabel:`Users`,nameLabel:`Workload`,groupLabel:`Team`,innerHTML:``},parameters:{confection:{tag:`cf-bubble-chart`}}},d={name:`One team, small`,args:{annotations:[],data:[{id:`portal`,label:`Storefront portal`,x:38200,y:96,size:412e3,group:`records`},{id:`search`,label:`Search index`,x:27400,y:91,size:286e3,group:`records`},{id:`export`,label:`Export jobs`,x:9100,y:88,size:58e3,group:`records`}],emptyText:``,format:`percent`,groups:[],hidden:[],hideTable:!1,interactiveLegend:!1,label:`Records team workloads, October 2026`,references:[],size:`sm`,sizeFormat:`number`,sizeUnit:`users`,skeletonActive:!1,summary:`The storefront portal has the most users.`,unit:``,xFormat:`currency`,xUnit:``,xLabel:`Monthly spend`,yLabel:`Compliance score`,sizeLabel:`Users`,nameLabel:`Workload`,groupLabel:`Team`,innerHTML:``},parameters:{confection:{tag:`cf-bubble-chart`}}},de=[`Sample1`,`Sample2`,`Sample3`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  "name": "Three teams",
  "args": {
    "annotations": [],
    "data": [
      {
        "id": "portal",
        "label": "Storefront portal",
        "x": 38200,
        "y": 96,
        "size": 412000,
        "group": "records"
      },
      {
        "id": "search",
        "label": "Search index",
        "x": 27400,
        "y": 91,
        "size": 286000,
        "group": "records"
      },
      {
        "id": "export",
        "label": "Export jobs",
        "x": 9100,
        "y": 88,
        "size": 58000,
        "group": "records"
      },
      {
        "id": "auth",
        "label": "Sign-in service",
        "x": 44900,
        "y": 99,
        "size": 9400,
        "group": "billing"
      },
      {
        "id": "invoices",
        "label": "Invoice runner",
        "x": 21800,
        "y": 94,
        "size": 31000,
        "group": "billing"
      },
      {
        "id": "ledger",
        "label": "Ledger sync",
        "x": 13600,
        "y": 82,
        "size": 6200,
        "group": "billing"
      },
      {
        "id": "orders",
        "label": "Online orders",
        "x": 31500,
        "y": 79,
        "size": 198000,
        "group": "support"
      },
      {
        "id": "tickets",
        "label": "Ticket desk",
        "x": 12400,
        "y": 85,
        "size": 74000,
        "group": "support"
      },
      {
        "id": "chat",
        "label": "Chat relay",
        "x": 5200,
        "y": 72,
        "size": 8800,
        "group": "support"
      }
    ],
    "emptyText": "",
    "format": "percent",
    "groups": [
      {
        "key": "records",
        "label": "Records team"
      },
      {
        "key": "billing",
        "label": "Billing"
      },
      {
        "key": "support",
        "label": "Support"
      }
    ],
    "hidden": [],
    "hideTable": false,
    "interactiveLegend": false,
    "label": "Workload spend, compliance score, and users, October 2026",
    "references": [],
    "size": "md",
    "sizeFormat": "number",
    "sizeUnit": "users",
    "skeletonActive": false,
    "summary": "Spend and compliance are both highest for the storefront and sign-in workloads.",
    "unit": "",
    "xFormat": "currency",
    "xUnit": "",
    "xLabel": "Monthly spend",
    "yLabel": "Compliance score",
    "sizeLabel": "Users",
    "nameLabel": "Workload",
    "groupLabel": "Team",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-bubble-chart"
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  "name": "With a compliance floor and a legend that hides teams",
  "args": {
    "annotations": [],
    "data": [
      {
        "id": "portal",
        "label": "Storefront portal",
        "x": 38200,
        "y": 96,
        "size": 412000,
        "group": "records"
      },
      {
        "id": "search",
        "label": "Search index",
        "x": 27400,
        "y": 91,
        "size": 286000,
        "group": "records"
      },
      {
        "id": "export",
        "label": "Export jobs",
        "x": 9100,
        "y": 88,
        "size": 58000,
        "group": "records"
      },
      {
        "id": "auth",
        "label": "Sign-in service",
        "x": 44900,
        "y": 99,
        "size": 9400,
        "group": "billing"
      },
      {
        "id": "invoices",
        "label": "Invoice runner",
        "x": 21800,
        "y": 94,
        "size": 31000,
        "group": "billing"
      },
      {
        "id": "ledger",
        "label": "Ledger sync",
        "x": 13600,
        "y": 82,
        "size": 6200,
        "group": "billing"
      },
      {
        "id": "orders",
        "label": "Online orders",
        "x": 31500,
        "y": 79,
        "size": 198000,
        "group": "support"
      },
      {
        "id": "tickets",
        "label": "Ticket desk",
        "x": 12400,
        "y": 85,
        "size": 74000,
        "group": "support"
      },
      {
        "id": "chat",
        "label": "Chat relay",
        "x": 5200,
        "y": 72,
        "size": 8800,
        "group": "support"
      }
    ],
    "emptyText": "",
    "format": "percent",
    "groups": [
      {
        "key": "records",
        "label": "Records team"
      },
      {
        "key": "billing",
        "label": "Billing"
      },
      {
        "key": "support",
        "label": "Support"
      }
    ],
    "hidden": [],
    "hideTable": false,
    "interactiveLegend": true,
    "label": "Workload spend, compliance score, and users, October 2026",
    "references": [
      {
        "axis": "y",
        "value": 90,
        "label": "Compliance floor, 90%",
        "variant": "threshold"
      }
    ],
    "size": "lg",
    "sizeFormat": "number",
    "sizeUnit": "users",
    "skeletonActive": false,
    "summary": "5 workloads are under the 90% compliance floor.",
    "unit": "",
    "xFormat": "currency",
    "xUnit": "",
    "xLabel": "Monthly spend",
    "yLabel": "Compliance score",
    "sizeLabel": "Users",
    "nameLabel": "Workload",
    "groupLabel": "Team",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-bubble-chart"
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  "name": "One team, small",
  "args": {
    "annotations": [],
    "data": [
      {
        "id": "portal",
        "label": "Storefront portal",
        "x": 38200,
        "y": 96,
        "size": 412000,
        "group": "records"
      },
      {
        "id": "search",
        "label": "Search index",
        "x": 27400,
        "y": 91,
        "size": 286000,
        "group": "records"
      },
      {
        "id": "export",
        "label": "Export jobs",
        "x": 9100,
        "y": 88,
        "size": 58000,
        "group": "records"
      }
    ],
    "emptyText": "",
    "format": "percent",
    "groups": [],
    "hidden": [],
    "hideTable": false,
    "interactiveLegend": false,
    "label": "Records team workloads, October 2026",
    "references": [],
    "size": "sm",
    "sizeFormat": "number",
    "sizeUnit": "users",
    "skeletonActive": false,
    "summary": "The storefront portal has the most users.",
    "unit": "",
    "xFormat": "currency",
    "xUnit": "",
    "xLabel": "Monthly spend",
    "yLabel": "Compliance score",
    "sizeLabel": "Users",
    "nameLabel": "Workload",
    "groupLabel": "Team",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-bubble-chart"
    }
  }
}`,...d.parameters?.docs?.source}}}})))()}var pe=t({Sample1:()=>f,Sample2:()=>p,Sample3:()=>m,__namedExportsOrder:()=>he,default:()=>me}),me,f,p,m,he;function ge(){return(ge=e((()=>{n(),me={render:r,title:`Components/Data visualization/Burn-down chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},annotations:{control:`object`,name:`annotations`,description:`Notes to place on the chart, each at a data point.`,table:{category:`Settings`,type:{summary:`DateNote[]`,detail:`export interface DateNote {
  date: string;
  series?: string;
  text: string;
}`},defaultValue:{summary:`[]`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},dateLabel:{control:`text`,name:`dateLabel`,description:'The name of the date column in the table of the data. Without it, the text `date` of the language of the page: "Date" in English.',table:{category:`Settings`,type:{summary:`string`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},remainingLabel:{control:`text`,name:`remainingLabel`,description:'The name of the series of remaining work. Without it, the text `remaining` of the language of the page: "Remaining" in English.',table:{category:`Settings`,type:{summary:`string`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},total:{control:`number`,name:`total`,description:`The work that remains at the start. The default is the first value.`,table:{category:`Settings`,type:{summary:`number`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-burn-down-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a date becomes the active reading, by pointer or keyboard. detail: { index, date, values }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; date: string | undefined; values: Record<string, number | null | undefined>; }`}}},"cf-burn-down-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A chart that shows the work remaining each day of a sprint or project against the ideal line. `data` is \\[{ date: '2026-10-05', remaining }], one row for every calendar day from the start to the end, with `remaining` left out (or `null`) for days that have not happened. `total` is the work at the start, and defaults to the first value.\n\n`<cf-burn-down-chart>`"}},confection:{guidance:`## When to use

- Show whether a sprint or a project with a fixed scope and a fixed end date is on pace, such as open stories in a 2-week sprint.
- Show the day that remaining work moved away from the ideal line, so a team can act on it.
- Compare the remaining work with the ideal line for every day from the start date to the end date.

## When not to use

- The scope grows during the period and the reader needs to see the growth: use [\`burn-up-chart\`](?path=/docs/components-data-visualization-burn-up-chart--docs).
- The reader needs the items completed in each week: use [\`throughput-chart\`](?path=/docs/components-data-visualization-throughput-chart--docs).
- The reader needs a trend of any other value over dates: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs).
- The chart would need a forecast of the finish date. The burn-down chart shows no forecast.
- The values have 2 scales in 1 chart. A burn-down chart has 1 value axis.

## Content rules

1. The title of the chart or the \`label\` states what is plotted and the period: "Open stories, sprint 14".
2. The \`summary\` is one sentence with a figure: "12 stories remain, 4 more than the ideal line."
3. Dates are written "Oct 5" on the axis and "October 5, 2026" in the tooltip and the table.
4. Name the unit of work in the title and in the \`unit\` property, such as "stories" or "points".
5. Text never takes a series color. The line and the end dot carry the identity.

## Accessibility

- 1.1.1 Non-text content: the plot is \`aria-hidden\`. The \`summary\` states the finding, and the data table holds every value.
- 1.3.1 Info and relationships: the chart is a \`figure\`. The plot is a labelled group that is described by the summary.
- 1.4.1 Use of color: the 2 lines differ by shape (solid and dashed), both are named in the legend, and both are listed by name in the tooltip and the table.
- 1.4.11 Non-text contrast: the remaining line and the ideal line have at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every date and both values can be read with the arrow keys.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): the table disclosure is at least 24 px tall.
- 4.1.3 Status messages: the live region announces each date reading.
- ARIA pattern: None. The plot is a \`group\` with a name, and the live region announces readings.

## Related items

- [\`chart-card\`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds the chart, its title, takeaway, and freshness line.
- [\`burn-up-chart\`](?path=/docs/components-data-visualization-burn-up-chart--docs): the same period with a scope line that can grow.
- [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs): any other value over dates.
- [\`throughput-chart\`](?path=/docs/components-data-visualization-throughput-chart--docs): items completed in each week.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs), [\`legend\`](?path=/docs/components-data-display-legend--docs): the parts it reuses.`,components:{"cf-burn-down-chart":{attributes:{dateLabel:`date-label`,format:`format`,hideTable:`hide-table`,label:`label`,remainingLabel:`remaining-label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,total:`total`,unit:`unit`},defaults:{annotations:[],data:[],format:`number`,hideTable:!1,label:``,size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},f={name:`Sprint in progress`,args:{annotations:[{date:`2026-10-10`,text:`Weekend`}],data:[{date:`2026-10-05`,remaining:54},{date:`2026-10-06`,remaining:50},{date:`2026-10-07`,remaining:47},{date:`2026-10-08`,remaining:41},{date:`2026-10-09`,remaining:38},{date:`2026-10-10`,remaining:38},{date:`2026-10-11`,remaining:38},{date:`2026-10-12`,remaining:33},{date:`2026-10-13`,remaining:29},{date:`2026-10-14`,remaining:null},{date:`2026-10-15`,remaining:null},{date:`2026-10-16`,remaining:null}],format:`number`,hideTable:!1,label:`Story points remaining, sprint 41`,size:`md`,skeletonActive:!1,summary:`On October 13, 29 of 54 story points remain, 11 more than the ideal line of 18.`,unit:``,total:54,remainingLabel:`Story points remaining`,innerHTML:``},parameters:{confection:{tag:`cf-burn-down-chart`}}},p={name:`Sprint finished late, large`,args:{annotations:[],data:[{date:`2026-10-05`,remaining:48},{date:`2026-10-06`,remaining:46},{date:`2026-10-07`,remaining:44},{date:`2026-10-08`,remaining:41},{date:`2026-10-09`,remaining:40},{date:`2026-10-10`,remaining:40},{date:`2026-10-11`,remaining:40},{date:`2026-10-12`,remaining:34},{date:`2026-10-13`,remaining:29},{date:`2026-10-14`,remaining:21},{date:`2026-10-15`,remaining:14},{date:`2026-10-16`,remaining:9}],format:`number`,hideTable:!1,label:`Story points remaining, sprint 40`,size:`lg`,skeletonActive:!1,summary:`The sprint ended with 9 of 48 story points remaining.`,unit:``,total:48,remainingLabel:`Story points remaining`,innerHTML:``},parameters:{confection:{tag:`cf-burn-down-chart`}}},m={name:`Early in the sprint, small`,args:{annotations:[],data:[{date:`2026-10-05`,remaining:36},{date:`2026-10-06`,remaining:34},{date:`2026-10-07`,remaining:31},{date:`2026-10-08`,remaining:null},{date:`2026-10-09`,remaining:null},{date:`2026-10-10`,remaining:null},{date:`2026-10-11`,remaining:null},{date:`2026-10-12`,remaining:null},{date:`2026-10-13`,remaining:null},{date:`2026-10-14`,remaining:null},{date:`2026-10-15`,remaining:null},{date:`2026-10-16`,remaining:null}],format:`number`,hideTable:!1,label:`Story points remaining, sprint 42`,size:`sm`,skeletonActive:!1,summary:`On October 7, 31 of 36 story points remain.`,unit:``,total:36,remainingLabel:`Points left`,innerHTML:``},parameters:{confection:{tag:`cf-burn-down-chart`}}},he=[`Sample1`,`Sample2`,`Sample3`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  "name": "Sprint in progress",
  "args": {
    "annotations": [
      {
        "date": "2026-10-10",
        "text": "Weekend"
      }
    ],
    "data": [
      {
        "date": "2026-10-05",
        "remaining": 54
      },
      {
        "date": "2026-10-06",
        "remaining": 50
      },
      {
        "date": "2026-10-07",
        "remaining": 47
      },
      {
        "date": "2026-10-08",
        "remaining": 41
      },
      {
        "date": "2026-10-09",
        "remaining": 38
      },
      {
        "date": "2026-10-10",
        "remaining": 38
      },
      {
        "date": "2026-10-11",
        "remaining": 38
      },
      {
        "date": "2026-10-12",
        "remaining": 33
      },
      {
        "date": "2026-10-13",
        "remaining": 29
      },
      {
        "date": "2026-10-14",
        "remaining": null
      },
      {
        "date": "2026-10-15",
        "remaining": null
      },
      {
        "date": "2026-10-16",
        "remaining": null
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Story points remaining, sprint 41",
    "size": "md",
    "skeletonActive": false,
    "summary": "On October 13, 29 of 54 story points remain, 11 more than the ideal line of 18.",
    "unit": "",
    "total": 54,
    "remainingLabel": "Story points remaining",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-burn-down-chart"
    }
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Sprint finished late, large",
  "args": {
    "annotations": [],
    "data": [
      {
        "date": "2026-10-05",
        "remaining": 48
      },
      {
        "date": "2026-10-06",
        "remaining": 46
      },
      {
        "date": "2026-10-07",
        "remaining": 44
      },
      {
        "date": "2026-10-08",
        "remaining": 41
      },
      {
        "date": "2026-10-09",
        "remaining": 40
      },
      {
        "date": "2026-10-10",
        "remaining": 40
      },
      {
        "date": "2026-10-11",
        "remaining": 40
      },
      {
        "date": "2026-10-12",
        "remaining": 34
      },
      {
        "date": "2026-10-13",
        "remaining": 29
      },
      {
        "date": "2026-10-14",
        "remaining": 21
      },
      {
        "date": "2026-10-15",
        "remaining": 14
      },
      {
        "date": "2026-10-16",
        "remaining": 9
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Story points remaining, sprint 40",
    "size": "lg",
    "skeletonActive": false,
    "summary": "The sprint ended with 9 of 48 story points remaining.",
    "unit": "",
    "total": 48,
    "remainingLabel": "Story points remaining",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-burn-down-chart"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "Early in the sprint, small",
  "args": {
    "annotations": [],
    "data": [
      {
        "date": "2026-10-05",
        "remaining": 36
      },
      {
        "date": "2026-10-06",
        "remaining": 34
      },
      {
        "date": "2026-10-07",
        "remaining": 31
      },
      {
        "date": "2026-10-08",
        "remaining": null
      },
      {
        "date": "2026-10-09",
        "remaining": null
      },
      {
        "date": "2026-10-10",
        "remaining": null
      },
      {
        "date": "2026-10-11",
        "remaining": null
      },
      {
        "date": "2026-10-12",
        "remaining": null
      },
      {
        "date": "2026-10-13",
        "remaining": null
      },
      {
        "date": "2026-10-14",
        "remaining": null
      },
      {
        "date": "2026-10-15",
        "remaining": null
      },
      {
        "date": "2026-10-16",
        "remaining": null
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Story points remaining, sprint 42",
    "size": "sm",
    "skeletonActive": false,
    "summary": "On October 7, 31 of 36 story points remain.",
    "unit": "",
    "total": 36,
    "remainingLabel": "Points left",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-burn-down-chart"
    }
  }
}`,...m.parameters?.docs?.source}}}})))()}var _e=t({Sample1:()=>h,Sample2:()=>g,Sample3:()=>_,__namedExportsOrder:()=>tt,default:()=>et}),et,h,g,_,tt;function nt(){return(nt=e((()=>{n(),et={render:r,title:`Components/Data visualization/Burn-up chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},annotations:{control:`object`,name:`annotations`,description:`Notes to place on the chart, each at a data point.`,table:{category:`Settings`,type:{summary:`DateNote[]`,detail:`export interface DateNote {
  date: string;
  series?: string;
  text: string;
}`},defaultValue:{summary:`[]`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},dateLabel:{control:`text`,name:`dateLabel`,description:'The name of the date column in the table of the data. Without it, the text `date` of the language of the page: "Date" in English.',table:{category:`Settings`,type:{summary:`string`}}},doneLabel:{control:`text`,name:`doneLabel`,description:'The name of the completed series. Without it, the text `completed` of the language of the page: "Completed" in English.',table:{category:`Settings`,type:{summary:`string`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-burn-up-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a date becomes the active reading, by pointer or keyboard. detail: { index, date, values }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; date: string | undefined; values: Record<string, number | null | undefined>; }`}}},"cf-burn-up-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A chart that shows the work completed each day against the total scope and the ideal line. `data` is \\[{ date: '2026-10-05', done, scope }], one row for every calendar day from the start to the end. `done` is left out (or `null`) for days that have not happened. `scope` is the total work on that date; a date with no `scope` keeps the scope of the date before it.\n\n`<cf-burn-up-chart>`"}},confection:{guidance:`## When to use

- Show progress on a project whose scope changes, such as a release that gains 6 stories in week 2.
- Show how much of the scope is done and how much scope was added, in 1 chart.
- Compare the completed work with the ideal line for every day from the start date to the end date.

## When not to use

- The scope is fixed and the reader needs the work remaining: use [\`burn-down-chart\`](?path=/docs/components-data-visualization-burn-down-chart--docs).
- The reader needs the items completed in each week: use [\`throughput-chart\`](?path=/docs/components-data-visualization-throughput-chart--docs).
- The reader needs a trend of any other value over dates: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs).
- The chart would need a forecast range for the finish date. The burn-up chart shows no forecast.
- The values have 2 scales in 1 chart. A burn-up chart has 1 value axis.

## Content rules

1. The title of the chart or the \`label\` states what is plotted and the period: "Release 3 stories, Oct 5 to Oct 30".
2. The \`summary\` is one sentence with a figure: "28 of 60 stories are done, and the scope grew by 6 in week 2."
3. Dates are written "Oct 5" on the axis and "October 5, 2026" in the tooltip and the table.
4. Name the unit of work in the title and in the \`unit\` property, such as "stories" or "points".
5. Text never takes a series color. The lines and the end dots carry the identity.

## Accessibility

- 1.1.1 Non-text content: the plot is \`aria-hidden\`. The \`summary\` states the finding, and the data table holds every value.
- 1.3.1 Info and relationships: the chart is a \`figure\`. The plot is a labelled group that is described by the summary.
- 1.4.1 Use of color: the ideal line differs from the data lines by shape (dashed), all 3 lines are named in the legend, and all 3 are listed by name in the tooltip and the table.
- 1.4.11 Non-text contrast: each line has at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every date and every value can be read with the arrow keys.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): the table disclosure is at least 24 px tall.
- 4.1.3 Status messages: the live region announces each date reading.
- ARIA pattern: None. The plot is a \`group\` with a name, and the live region announces readings.

## Related items

- [\`chart-card\`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds the chart, its title, takeaway, and freshness line.
- [\`burn-down-chart\`](?path=/docs/components-data-visualization-burn-down-chart--docs): the work remaining against an ideal line, for a fixed scope.
- [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs): any other value over dates.
- [\`throughput-chart\`](?path=/docs/components-data-visualization-throughput-chart--docs): items completed in each week.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs), [\`legend\`](?path=/docs/components-data-display-legend--docs): the parts it reuses.`,components:{"cf-burn-up-chart":{attributes:{dateLabel:`date-label`,doneLabel:`done-label`,format:`format`,hideTable:`hide-table`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`},defaults:{annotations:[],data:[],format:`number`,hideTable:!1,label:``,size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},h={name:`Scope grew mid-project`,args:{annotations:[{date:`2026-10-14`,series:`scope`,text:`Six items added`}],data:[{date:`2026-10-05`,done:0,scope:40},{date:`2026-10-06`,done:2,scope:40},{date:`2026-10-07`,done:3,scope:40},{date:`2026-10-08`,done:6,scope:40},{date:`2026-10-09`,done:8,scope:40},{date:`2026-10-10`,done:8,scope:40},{date:`2026-10-11`,done:8,scope:40},{date:`2026-10-12`,done:11,scope:40},{date:`2026-10-13`,done:13,scope:40},{date:`2026-10-14`,done:15,scope:46},{date:`2026-10-15`,done:17,scope:46},{date:`2026-10-16`,done:19,scope:46},{date:`2026-10-17`,done:19,scope:46},{date:`2026-10-18`,done:19,scope:46},{date:`2026-10-19`,done:22,scope:46},{date:`2026-10-20`,done:25,scope:46},{date:`2026-10-21`,done:27,scope:46},{date:`2026-10-22`,done:null,scope:46},{date:`2026-10-23`,done:null,scope:46},{date:`2026-10-24`,done:null,scope:46},{date:`2026-10-25`,done:null,scope:46},{date:`2026-10-26`,done:null,scope:46},{date:`2026-10-27`,done:null,scope:46},{date:`2026-10-28`,done:null,scope:46},{date:`2026-10-29`,done:null,scope:46},{date:`2026-10-30`,done:null,scope:46}],format:`number`,hideTable:!1,label:`Roadmap items completed, document intake project`,size:`md`,skeletonActive:!1,summary:`On October 21, 27 of 46 items are done. Scope grew by 6 items on October 14.`,unit:``,doneLabel:`Items completed`,innerHTML:``},parameters:{confection:{tag:`cf-burn-up-chart`}}},g={name:`Fixed scope, large`,args:{annotations:[],data:[{date:`2026-10-05`,done:0,scope:40},{date:`2026-10-06`,done:3,scope:40},{date:`2026-10-07`,done:5,scope:40},{date:`2026-10-08`,done:8,scope:40},{date:`2026-10-09`,done:11,scope:40},{date:`2026-10-10`,done:11,scope:40},{date:`2026-10-11`,done:11,scope:40},{date:`2026-10-12`,done:15,scope:40},{date:`2026-10-13`,done:18,scope:40},{date:`2026-10-14`,done:20,scope:40},{date:`2026-10-15`,done:24,scope:40},{date:`2026-10-16`,done:27,scope:40},{date:`2026-10-17`,done:27,scope:40},{date:`2026-10-18`,done:27,scope:40},{date:`2026-10-19`,done:30,scope:40},{date:`2026-10-20`,done:34,scope:40},{date:`2026-10-21`,done:36,scope:40},{date:`2026-10-22`,done:38,scope:40},{date:`2026-10-23`,done:40,scope:40},{date:`2026-10-24`,done:null,scope:40},{date:`2026-10-25`,done:null,scope:40},{date:`2026-10-26`,done:null,scope:40},{date:`2026-10-27`,done:null,scope:40},{date:`2026-10-28`,done:null,scope:40},{date:`2026-10-29`,done:null,scope:40},{date:`2026-10-30`,done:null,scope:40}],format:`number`,hideTable:!1,label:`Roadmap items completed, billing project`,size:`lg`,skeletonActive:!1,summary:`On October 23, all 40 items are done.`,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-burn-up-chart`}}},_={name:`Project just started, small`,args:{annotations:[],data:[{date:`2026-10-05`,done:0,scope:24},{date:`2026-10-06`,done:1,scope:24},{date:`2026-10-07`,done:2,scope:24},{date:`2026-10-08`,done:4,scope:24},{date:`2026-10-09`,done:null,scope:24},{date:`2026-10-10`,done:null,scope:24},{date:`2026-10-11`,done:null,scope:24},{date:`2026-10-12`,done:null,scope:24},{date:`2026-10-13`,done:null,scope:24},{date:`2026-10-14`,done:null,scope:24},{date:`2026-10-15`,done:null,scope:24},{date:`2026-10-16`,done:null,scope:24},{date:`2026-10-17`,done:null,scope:24},{date:`2026-10-18`,done:null,scope:24},{date:`2026-10-19`,done:null,scope:24},{date:`2026-10-20`,done:null,scope:24},{date:`2026-10-21`,done:null,scope:24},{date:`2026-10-22`,done:null,scope:24},{date:`2026-10-23`,done:null,scope:24},{date:`2026-10-24`,done:null,scope:24},{date:`2026-10-25`,done:null,scope:24},{date:`2026-10-26`,done:null,scope:24},{date:`2026-10-27`,done:null,scope:24},{date:`2026-10-28`,done:null,scope:24},{date:`2026-10-29`,done:null,scope:24},{date:`2026-10-30`,done:null,scope:24}],format:`number`,hideTable:!1,label:`Roadmap items completed, search project`,size:`sm`,skeletonActive:!1,summary:`On October 8, 4 of 24 items are done.`,unit:``,doneLabel:`Done`,innerHTML:``},parameters:{confection:{tag:`cf-burn-up-chart`}}},tt=[`Sample1`,`Sample2`,`Sample3`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "Scope grew mid-project",
  "args": {
    "annotations": [
      {
        "date": "2026-10-14",
        "series": "scope",
        "text": "Six items added"
      }
    ],
    "data": [
      {
        "date": "2026-10-05",
        "done": 0,
        "scope": 40
      },
      {
        "date": "2026-10-06",
        "done": 2,
        "scope": 40
      },
      {
        "date": "2026-10-07",
        "done": 3,
        "scope": 40
      },
      {
        "date": "2026-10-08",
        "done": 6,
        "scope": 40
      },
      {
        "date": "2026-10-09",
        "done": 8,
        "scope": 40
      },
      {
        "date": "2026-10-10",
        "done": 8,
        "scope": 40
      },
      {
        "date": "2026-10-11",
        "done": 8,
        "scope": 40
      },
      {
        "date": "2026-10-12",
        "done": 11,
        "scope": 40
      },
      {
        "date": "2026-10-13",
        "done": 13,
        "scope": 40
      },
      {
        "date": "2026-10-14",
        "done": 15,
        "scope": 46
      },
      {
        "date": "2026-10-15",
        "done": 17,
        "scope": 46
      },
      {
        "date": "2026-10-16",
        "done": 19,
        "scope": 46
      },
      {
        "date": "2026-10-17",
        "done": 19,
        "scope": 46
      },
      {
        "date": "2026-10-18",
        "done": 19,
        "scope": 46
      },
      {
        "date": "2026-10-19",
        "done": 22,
        "scope": 46
      },
      {
        "date": "2026-10-20",
        "done": 25,
        "scope": 46
      },
      {
        "date": "2026-10-21",
        "done": 27,
        "scope": 46
      },
      {
        "date": "2026-10-22",
        "done": null,
        "scope": 46
      },
      {
        "date": "2026-10-23",
        "done": null,
        "scope": 46
      },
      {
        "date": "2026-10-24",
        "done": null,
        "scope": 46
      },
      {
        "date": "2026-10-25",
        "done": null,
        "scope": 46
      },
      {
        "date": "2026-10-26",
        "done": null,
        "scope": 46
      },
      {
        "date": "2026-10-27",
        "done": null,
        "scope": 46
      },
      {
        "date": "2026-10-28",
        "done": null,
        "scope": 46
      },
      {
        "date": "2026-10-29",
        "done": null,
        "scope": 46
      },
      {
        "date": "2026-10-30",
        "done": null,
        "scope": 46
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Roadmap items completed, document intake project",
    "size": "md",
    "skeletonActive": false,
    "summary": "On October 21, 27 of 46 items are done. Scope grew by 6 items on October 14.",
    "unit": "",
    "doneLabel": "Items completed",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-burn-up-chart"
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  "name": "Fixed scope, large",
  "args": {
    "annotations": [],
    "data": [
      {
        "date": "2026-10-05",
        "done": 0,
        "scope": 40
      },
      {
        "date": "2026-10-06",
        "done": 3,
        "scope": 40
      },
      {
        "date": "2026-10-07",
        "done": 5,
        "scope": 40
      },
      {
        "date": "2026-10-08",
        "done": 8,
        "scope": 40
      },
      {
        "date": "2026-10-09",
        "done": 11,
        "scope": 40
      },
      {
        "date": "2026-10-10",
        "done": 11,
        "scope": 40
      },
      {
        "date": "2026-10-11",
        "done": 11,
        "scope": 40
      },
      {
        "date": "2026-10-12",
        "done": 15,
        "scope": 40
      },
      {
        "date": "2026-10-13",
        "done": 18,
        "scope": 40
      },
      {
        "date": "2026-10-14",
        "done": 20,
        "scope": 40
      },
      {
        "date": "2026-10-15",
        "done": 24,
        "scope": 40
      },
      {
        "date": "2026-10-16",
        "done": 27,
        "scope": 40
      },
      {
        "date": "2026-10-17",
        "done": 27,
        "scope": 40
      },
      {
        "date": "2026-10-18",
        "done": 27,
        "scope": 40
      },
      {
        "date": "2026-10-19",
        "done": 30,
        "scope": 40
      },
      {
        "date": "2026-10-20",
        "done": 34,
        "scope": 40
      },
      {
        "date": "2026-10-21",
        "done": 36,
        "scope": 40
      },
      {
        "date": "2026-10-22",
        "done": 38,
        "scope": 40
      },
      {
        "date": "2026-10-23",
        "done": 40,
        "scope": 40
      },
      {
        "date": "2026-10-24",
        "done": null,
        "scope": 40
      },
      {
        "date": "2026-10-25",
        "done": null,
        "scope": 40
      },
      {
        "date": "2026-10-26",
        "done": null,
        "scope": 40
      },
      {
        "date": "2026-10-27",
        "done": null,
        "scope": 40
      },
      {
        "date": "2026-10-28",
        "done": null,
        "scope": 40
      },
      {
        "date": "2026-10-29",
        "done": null,
        "scope": 40
      },
      {
        "date": "2026-10-30",
        "done": null,
        "scope": 40
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Roadmap items completed, billing project",
    "size": "lg",
    "skeletonActive": false,
    "summary": "On October 23, all 40 items are done.",
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-burn-up-chart"
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  "name": "Project just started, small",
  "args": {
    "annotations": [],
    "data": [
      {
        "date": "2026-10-05",
        "done": 0,
        "scope": 24
      },
      {
        "date": "2026-10-06",
        "done": 1,
        "scope": 24
      },
      {
        "date": "2026-10-07",
        "done": 2,
        "scope": 24
      },
      {
        "date": "2026-10-08",
        "done": 4,
        "scope": 24
      },
      {
        "date": "2026-10-09",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-10",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-11",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-12",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-13",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-14",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-15",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-16",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-17",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-18",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-19",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-20",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-21",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-22",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-23",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-24",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-25",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-26",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-27",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-28",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-29",
        "done": null,
        "scope": 24
      },
      {
        "date": "2026-10-30",
        "done": null,
        "scope": 24
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Roadmap items completed, search project",
    "size": "sm",
    "skeletonActive": false,
    "summary": "On October 8, 4 of 24 items are done.",
    "unit": "",
    "doneLabel": "Done",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-burn-up-chart"
    }
  }
}`,..._.parameters?.docs?.source}}}})))()}var rt=t({Sample1:()=>v,Sample2:()=>y,Sample3:()=>b,__namedExportsOrder:()=>at,default:()=>it}),it,v,y,b,at;function ot(){return(ot=e((()=>{n(),it={render:r,title:`Components/Data visualization/Candlestick chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},annotations:{control:`object`,name:`annotations`,description:`Notes to place on the chart, each at a data point.`,table:{category:`Settings`,type:{summary:`CategoryNote[]`,detail:`export interface CategoryNote {
  label: string;
  series?: string;
  text: string;
}`},defaultValue:{summary:`[]`}}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the column of periods in the table of the data. Without it, the text `period` of the language of the page: "Period" in English.',table:{category:`Settings`,type:{summary:`string`}}},closeLabel:{control:`text`,name:`closeLabel`,description:'The name of the last value of a period. Without it, the text `closingPrice` of the language of the page: "Close" in English.',table:{category:`Settings`,type:{summary:`string`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},highLabel:{control:`text`,name:`highLabel`,description:'The name of the highest value of a period. Without it, the text `high` of the language of the page: "High" in English.',table:{category:`Settings`,type:{summary:`string`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},lowLabel:{control:`text`,name:`lowLabel`,description:'The name of the lowest value of a period. Without it, the text `low` of the language of the page: "Low" in English.',table:{category:`Settings`,type:{summary:`string`}}},openLabel:{control:`text`,name:`openLabel`,description:'The name of the first value of a period. Without it, the text `openingPrice` of the language of the page: "Open" in English.',table:{category:`Settings`,type:{summary:`string`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-candlestick-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a candle becomes the active reading, by pointer or keyboard. detail: { index, label, open, high, low, close }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; label: string; } & { readonly open: number | null; readonly high: number | null; readonly low: number | null; readonly close: number | null; }`}}},"cf-candlestick-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:'A chart that shows the first, highest, lowest, and last value of each period. `data` is \\[{ label, open, high, low, close }], oldest period first. A period that ended higher has a hollow body, and one that ended lower has a filled body. A period without all four values has no candle and reads "No data".\n\n`<cf-candlestick-chart>`'}},confection:{guidance:`## When to use

- Show how a price moved inside each period as well as from period to period, such as a share price by day or an exchange rate by month.
- Show any measure that has a first, highest, lowest, and last value for each period, such as the depth of a queue by hour.
- The readers know this kind of chart, or the page explains it in one sentence.

## When not to use

- The reader needs only the trend: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs) with the last value of each period.
- There are only a low and a high value: use [\`range-bar-chart\`](?path=/docs/components-data-visualization-range-bar-chart--docs).
- Each period has one value: use [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs).
- The chart shows how often values occur: use [\`histogram\`](?path=/docs/components-data-visualization-histogram--docs).
- There are more than about 40 periods: group them into longer periods, such as weeks in place of days.

## Content rules

1. Name the chart for the measure and the period: "Share price by week".
2. Write the summary as one sentence that states the main move: "The share price closed at $116 in the week of April 6, its highest close in the period."
3. Give the periods in order, oldest first, and keep a period with no values in its place so the gap shows.
4. Keep the name of each period short, such as "Mar 2" or "January". When there is no room for every name, the chart shows some of them.
5. Change the names of the four values when "Open" and "Close" do not fit the measure, such as "First" and "Last".
6. Do not describe a rise or a fall as good or bad with color. Say it in the summary.
7. Say in the summary or near the chart that the axis does not start at zero when the size of the change matters.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the four values of every period.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each period.
- 1.4.1 Use of color: a rise has a hollow body and a fall has a filled body. The legend, the tooltip, and the reading say it in words.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1 and use text tokens.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container.
- 1.4.11 Non-text contrast: candles meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats values that the reading and the table also give.
- 2.1.1 Keyboard: every period is reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing in the chart is animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- Forced colors: candles draw in \`CanvasText\`, and a rise keeps its hollow body.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its periods.

## Related items

- [\`chart-card\`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds the chart, its title, takeaway, and freshness line.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs), [\`legend\`](?path=/docs/components-data-display-legend--docs): the parts it reuses.
- [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs): the trend of one value over time.
- [\`range-bar-chart\`](?path=/docs/components-data-visualization-range-bar-chart--docs): a low and a high value for each category.
- [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs): one value for each period.`,components:{"cf-candlestick-chart":{attributes:{categoryLabel:`category-label`,closeLabel:`close-label`,format:`format`,hideTable:`hide-table`,highLabel:`high-label`,label:`label`,lowLabel:`low-label`,openLabel:`open-label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`},defaults:{annotations:[],data:[],format:`number`,hideTable:!1,label:``,size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},v={name:`Share price by week`,args:{annotations:[{label:`Mar 16`,text:`Results below forecast`}],data:[{label:`Mar 2`,open:102,high:109,low:99,close:107},{label:`Mar 9`,open:107,high:111,low:103,close:104},{label:`Mar 16`,open:104,high:106,low:94,close:96},{label:`Mar 23`,open:96,high:105,low:95,close:103},{label:`Mar 30`,open:103,high:108,low:100,close:103},{label:`Apr 6`,open:103,high:118,low:102,close:116}],format:`currency`,hideTable:!1,label:`Share price by week`,size:`md`,skeletonActive:!1,summary:`The share price closed at $116 in the week of April 6, its highest close in the period.`,unit:``,categoryLabel:`Week`,innerHTML:``},parameters:{confection:{tag:`cf-candlestick-chart`}}},y={name:`Electricity price by day, 24 days, large`,args:{annotations:[],data:[{label:`Sep 1`,open:62,high:66,low:61,close:65},{label:`Sep 2`,open:65,high:67,low:61,close:63},{label:`Sep 3`,open:63,high:70,low:62,close:67},{label:`Sep 4`,open:67,high:69,low:65,close:68},{label:`Sep 5`,open:68,high:70,low:62,close:63},{label:`Sep 6`,open:63,high:68,low:61,close:65},{label:`Sep 7`,open:65,high:72,low:64,close:71},{label:`Sep 8`,open:71,high:73,low:66,close:68},{label:`Sep 9`,open:68,high:71,low:66,close:67},{label:`Sep 10`,open:67,high:73,low:65,close:72},{label:`Sep 11`,open:72,high:74,low:71,close:72},{label:`Sep 12`,open:72,high:75,low:66,close:68},{label:`Sep 13`,open:68,high:72,low:67,close:71},{label:`Sep 14`,open:71,high:75,low:69,close:73},{label:`Sep 15`,open:73,high:76,low:70,close:71},{label:`Sep 16`,open:71,high:76,low:69,close:75},{label:`Sep 17`,open:75,high:77,low:68,close:69},{label:`Sep 18`,open:69,high:73,low:67,close:70},{label:`Sep 19`,open:70,high:74,low:69,close:73},{label:`Sep 20`,open:73,high:77,low:71,close:75},{label:`Sep 21`,open:75,high:78,low:73,close:74},{label:`Sep 22`,open:74,high:79,low:72,close:78},{label:`Sep 23`,open:78,high:80,low:74,close:75},{label:`Sep 24`,open:75,high:83,low:73,close:80}],format:`currency`,hideTable:!1,label:`Electricity price by day`,size:`lg`,skeletonActive:!1,summary:`The price rose from $62 to $80 over 24 days.`,unit:``,categoryLabel:`Day`,innerHTML:``},parameters:{confection:{tag:`cf-candlestick-chart`}}},b={name:`Exchange rate by month, one with no data, small`,args:{annotations:[],data:[{label:`January`,open:1.08,high:1.12,low:1.07,close:1.11},{label:`February`,open:1.11,high:1.13,low:1.05,close:1.06},{label:`March`,open:null,high:null,low:null,close:null},{label:`April`,open:1.07,high:1.1,low:1.04,close:1.09}],format:`number`,hideTable:!1,label:`Exchange rate by month`,size:`sm`,skeletonActive:!1,summary:`The rate ended April at 1.09. March has no data.`,unit:``,categoryLabel:`Month`,openLabel:`First`,highLabel:`Highest`,lowLabel:`Lowest`,closeLabel:`Last`,innerHTML:``},parameters:{confection:{tag:`cf-candlestick-chart`}}},at=[`Sample1`,`Sample2`,`Sample3`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  "name": "Share price by week",
  "args": {
    "annotations": [
      {
        "label": "Mar 16",
        "text": "Results below forecast"
      }
    ],
    "data": [
      {
        "label": "Mar 2",
        "open": 102,
        "high": 109,
        "low": 99,
        "close": 107
      },
      {
        "label": "Mar 9",
        "open": 107,
        "high": 111,
        "low": 103,
        "close": 104
      },
      {
        "label": "Mar 16",
        "open": 104,
        "high": 106,
        "low": 94,
        "close": 96
      },
      {
        "label": "Mar 23",
        "open": 96,
        "high": 105,
        "low": 95,
        "close": 103
      },
      {
        "label": "Mar 30",
        "open": 103,
        "high": 108,
        "low": 100,
        "close": 103
      },
      {
        "label": "Apr 6",
        "open": 103,
        "high": 118,
        "low": 102,
        "close": 116
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Share price by week",
    "size": "md",
    "skeletonActive": false,
    "summary": "The share price closed at $116 in the week of April 6, its highest close in the period.",
    "unit": "",
    "categoryLabel": "Week",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-candlestick-chart"
    }
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  "name": "Electricity price by day, 24 days, large",
  "args": {
    "annotations": [],
    "data": [
      {
        "label": "Sep 1",
        "open": 62,
        "high": 66,
        "low": 61,
        "close": 65
      },
      {
        "label": "Sep 2",
        "open": 65,
        "high": 67,
        "low": 61,
        "close": 63
      },
      {
        "label": "Sep 3",
        "open": 63,
        "high": 70,
        "low": 62,
        "close": 67
      },
      {
        "label": "Sep 4",
        "open": 67,
        "high": 69,
        "low": 65,
        "close": 68
      },
      {
        "label": "Sep 5",
        "open": 68,
        "high": 70,
        "low": 62,
        "close": 63
      },
      {
        "label": "Sep 6",
        "open": 63,
        "high": 68,
        "low": 61,
        "close": 65
      },
      {
        "label": "Sep 7",
        "open": 65,
        "high": 72,
        "low": 64,
        "close": 71
      },
      {
        "label": "Sep 8",
        "open": 71,
        "high": 73,
        "low": 66,
        "close": 68
      },
      {
        "label": "Sep 9",
        "open": 68,
        "high": 71,
        "low": 66,
        "close": 67
      },
      {
        "label": "Sep 10",
        "open": 67,
        "high": 73,
        "low": 65,
        "close": 72
      },
      {
        "label": "Sep 11",
        "open": 72,
        "high": 74,
        "low": 71,
        "close": 72
      },
      {
        "label": "Sep 12",
        "open": 72,
        "high": 75,
        "low": 66,
        "close": 68
      },
      {
        "label": "Sep 13",
        "open": 68,
        "high": 72,
        "low": 67,
        "close": 71
      },
      {
        "label": "Sep 14",
        "open": 71,
        "high": 75,
        "low": 69,
        "close": 73
      },
      {
        "label": "Sep 15",
        "open": 73,
        "high": 76,
        "low": 70,
        "close": 71
      },
      {
        "label": "Sep 16",
        "open": 71,
        "high": 76,
        "low": 69,
        "close": 75
      },
      {
        "label": "Sep 17",
        "open": 75,
        "high": 77,
        "low": 68,
        "close": 69
      },
      {
        "label": "Sep 18",
        "open": 69,
        "high": 73,
        "low": 67,
        "close": 70
      },
      {
        "label": "Sep 19",
        "open": 70,
        "high": 74,
        "low": 69,
        "close": 73
      },
      {
        "label": "Sep 20",
        "open": 73,
        "high": 77,
        "low": 71,
        "close": 75
      },
      {
        "label": "Sep 21",
        "open": 75,
        "high": 78,
        "low": 73,
        "close": 74
      },
      {
        "label": "Sep 22",
        "open": 74,
        "high": 79,
        "low": 72,
        "close": 78
      },
      {
        "label": "Sep 23",
        "open": 78,
        "high": 80,
        "low": 74,
        "close": 75
      },
      {
        "label": "Sep 24",
        "open": 75,
        "high": 83,
        "low": 73,
        "close": 80
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Electricity price by day",
    "size": "lg",
    "skeletonActive": false,
    "summary": "The price rose from $62 to $80 over 24 days.",
    "unit": "",
    "categoryLabel": "Day",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-candlestick-chart"
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Exchange rate by month, one with no data, small",
  "args": {
    "annotations": [],
    "data": [
      {
        "label": "January",
        "open": 1.08,
        "high": 1.12,
        "low": 1.07,
        "close": 1.11
      },
      {
        "label": "February",
        "open": 1.11,
        "high": 1.13,
        "low": 1.05,
        "close": 1.06
      },
      {
        "label": "March",
        "open": null,
        "high": null,
        "low": null,
        "close": null
      },
      {
        "label": "April",
        "open": 1.07,
        "high": 1.1,
        "low": 1.04,
        "close": 1.09
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Exchange rate by month",
    "size": "sm",
    "skeletonActive": false,
    "summary": "The rate ended April at 1.09. March has no data.",
    "unit": "",
    "categoryLabel": "Month",
    "openLabel": "First",
    "highLabel": "Highest",
    "lowLabel": "Lowest",
    "closeLabel": "Last",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-candlestick-chart"
    }
  }
}`,...b.parameters?.docs?.source}}}})))()}var st=t({Sample1:()=>x,Sample2:()=>S,Sample3:()=>C,__namedExportsOrder:()=>lt,default:()=>ct}),ct,x,S,C,lt;function ut(){return(ut=e((()=>{n(),ct={render:r,title:`Components/Data visualization/Chart annotation`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A chart annotation is a short note at one mark of a chart, so that a reader sees what is unusual about it without searching. Give the note to the chart in its `annotations` setting: the chart draws it, finds a clear place for it, and repeats it in the tooltip and in the table. Use these classes only for a chart that you draw yourself."}},confection:{guidance:'## When to use\n\n- One point that needs an explanation, such as a project with far more findings than its spend predicts.\n- An event that explains a change in the data, such as a launch.\n- At most 3 annotations in one chart.\n\n### Charts that take notes\n\nSet `annotations` to a list. Each note has a `text`, and it names its mark in one of three ways.\n\n- By category, `{ label, text }`: [`bar-chart`](?path=/docs/components-data-visualization-bar-chart--docs), [`candlestick-chart`](?path=/docs/components-data-visualization-candlestick-chart--docs), [`column-chart`](?path=/docs/components-data-visualization-column-chart--docs), [`combo-chart`](?path=/docs/components-data-visualization-combo-chart--docs), [`grouped-bar-chart`](?path=/docs/components-data-visualization-grouped-bar-chart--docs), [`throughput-chart`](?path=/docs/components-data-visualization-throughput-chart--docs), [`waterfall-chart`](?path=/docs/components-data-visualization-waterfall-chart--docs).\n- By date, `{ date, text }`: [`area-chart`](?path=/docs/components-data-visualization-area-chart--docs), [`burn-down-chart`](?path=/docs/components-data-visualization-burn-down-chart--docs), [`burn-up-chart`](?path=/docs/components-data-visualization-burn-up-chart--docs), [`line-chart`](?path=/docs/components-data-visualization-line-chart--docs), [`stacked-area-chart`](?path=/docs/components-data-visualization-stacked-area-chart--docs).\n- By point, `{ id, text }`: [`bubble-chart`](?path=/docs/components-data-visualization-bubble-chart--docs), [`scatter-plot`](?path=/docs/components-data-visualization-scatter-plot--docs).\n\nIn a chart with several series, `series` holds the key of the one that the note belongs to.\n\n### Charts without notes\n\n- Their marks lie close together, so a note would cover the ones beside it: [`choropleth-map`](?path=/docs/components-data-visualization-choropleth-map--docs), [`diverging-bar-chart`](?path=/docs/components-data-visualization-diverging-bar-chart--docs), [`gantt-chart`](?path=/docs/components-data-visualization-gantt-chart--docs), [`heatmap`](?path=/docs/components-data-visualization-heatmap--docs), [`horizontal-bar-chart`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs), [`matrix-grid`](?path=/docs/components-data-visualization-matrix-grid--docs), [`pyramid-chart`](?path=/docs/components-data-visualization-pyramid-chart--docs), [`range-bar-chart`](?path=/docs/components-data-visualization-range-bar-chart--docs), [`roadmap-chart`](?path=/docs/components-data-visualization-roadmap-chart--docs), [`stacked-bar-chart`](?path=/docs/components-data-visualization-stacked-bar-chart--docs), [`stacked-column-chart`](?path=/docs/components-data-visualization-stacked-column-chart--docs), [`status-strip`](?path=/docs/components-data-visualization-status-strip--docs), [`treemap`](?path=/docs/components-data-visualization-treemap--docs).\n- The room around the circle belongs to the names of the parts: [`donut-chart`](?path=/docs/components-data-visualization-donut-chart--docs), [`pie-chart`](?path=/docs/components-data-visualization-pie-chart--docs), [`radar-chart`](?path=/docs/components-data-visualization-radar-chart--docs), [`radial-bar-chart`](?path=/docs/components-data-visualization-radial-bar-chart--docs), [`radial-line-chart`](?path=/docs/components-data-visualization-radial-line-chart--docs).\n- Every part already has its name and its value beside it: [`funnel-chart`](?path=/docs/components-data-visualization-funnel-chart--docs), [`gauge`](?path=/docs/components-data-visualization-gauge--docs), [`meter-and-progress-chart`](?path=/docs/components-data-visualization-meter-and-progress-chart--docs), [`proportion-bar`](?path=/docs/components-data-visualization-proportion-bar--docs).\n- A bar is a range of values and not one thing: [`histogram`](?path=/docs/components-data-visualization-histogram--docs).\n- The chart is a small picture beside a number: [`mini-bars`](?path=/docs/components-data-visualization-mini-bars--docs), [`percent-sparkline`](?path=/docs/components-data-visualization-percent-sparkline--docs), [`ring-progress`](?path=/docs/components-data-visualization-ring-progress--docs), [`sparkline`](?path=/docs/components-data-visualization-sparkline--docs).\n- Another component draws it: [`multi-series-line-chart`](?path=/docs/components-data-visualization-multi-series-line-chart--docs) holds line charts, and [`echart`](?path=/docs/components-data-visualization-echarts-chart--docs) takes the marks of ECharts in its `option`.\n\nFor these, write the note in the `summary` of the chart.\n\n## When not to use\n\n- A label for every point: use direct labels or the tooltip.\n- A long explanation: put it in the `summary` of the chart.\n- A value to compare against: use [`reference-line`](?path=/docs/components-data-visualization-reference-line--docs).\n- A range of dates or values: describe the range in the `summary`.\n\n## Content rules\n\n1. State the point and its reason in a fact: "Most findings: 31, after the Q3 launch". Do not write "Look here".\n2. Use the same number format as the chart.\n3. Name the point the way the data names it: "storefront-prod".\n4. No exclamation marks, no humor, and no blame.\n\n## Accessibility\n\n- 1.1.1 Non-text content: the annotation is inside the `aria-hidden` plot, so the chart also reads its text with the point, shows it in the tooltip, and lists it in the data table.\n- 1.4.1 Use of color: the annotation uses a ring and a line, not a color.\n- 1.4.3 Contrast (minimum): the text is [`color.text.primary`](?path=/story/tokens-colors--all) on [`color.background.surface`](?path=/story/tokens-colors--all).\n- 1.4.11 Non-text contrast: the ring, the leader, and the box outline have at least 3:1 contrast with the surface.\n- ARIA pattern: None. The annotation is part of a drawing that is `aria-hidden`.\n\n## Related items\n\n- [`bar-chart`](?path=/docs/components-data-visualization-bar-chart--docs), [`line-chart`](?path=/docs/components-data-visualization-line-chart--docs), [`scatter-plot`](?path=/docs/components-data-visualization-scatter-plot--docs): a chart of each kind that takes notes.\n- [`reference-line`](?path=/docs/components-data-visualization-reference-line--docs): a line at a value or a date.\n- [`chart-tooltip`](?path=/docs/components-data-visualization-chart-tooltip--docs): the hover reading that also shows the note.\n- [`chart-data-table`](?path=/docs/components-data-visualization-chart-data-table--docs): the table that lists the note.',components:{},events:[]}}},x={name:`On a category`,args:{innerHTML:`<cf-bar-chart data-inner="spend" label="Spend by team, October 2026" format="currency" category-label="Team" value-label="Spend" summary="Billing spent the most in October."></cf-bar-chart>`,innerSettings:{spend:{data:[{label:`Records`,value:58280},{label:`Storefront`,value:43490},{label:`Billing`,value:73910},{label:`Support`,value:29890}],annotations:[{label:`Billing`,text:`Loaded two years of old bills`}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},S={name:`On a date`,args:{innerHTML:`<cf-line-chart data-inner="visits" label="Visits a day, October 2026" summary="Visits rose by half on October 17 and stayed high."></cf-line-chart>`,innerSettings:{visits:{series:[{key:`visits`,label:`Visits`}],data:[{date:`2026-10-12`,values:{visits:410}},{date:`2026-10-13`,values:{visits:430}},{date:`2026-10-14`,values:{visits:425}},{date:`2026-10-15`,values:{visits:440}},{date:`2026-10-16`,values:{visits:435}},{date:`2026-10-17`,values:{visits:690}},{date:`2026-10-18`,values:{visits:640}},{date:`2026-10-19`,values:{visits:610}},{date:`2026-10-20`,values:{visits:595}},{date:`2026-10-21`,values:{visits:600}}],annotations:[{date:`2026-10-17`,text:`New booking page`}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},C={name:`On a point`,args:{innerHTML:`<cf-scatter-plot data-inner="projects" label="Open findings and monthly spend by project" x-label="Monthly spend" x-format="currency" y-label="Open findings" name-label="Project" summary="Records has twice as many findings as its spend suggests."></cf-scatter-plot>`,innerSettings:{projects:{data:[{id:`Storefront`,label:`Storefront`,x:5200,y:14,group:`live`},{id:`Booking`,label:`Booking`,x:3100,y:9,group:`live`},{id:`Records`,label:`Records`,x:6400,y:31,group:`live`},{id:`Billing`,label:`Billing`,x:7100,y:17,group:`live`},{id:`Search`,label:`Search`,x:1900,y:4,group:`live`},{id:`Mobile`,label:`Mobile`,x:4300,y:11,group:`live`}],groups:[{key:`live`,label:`Live projects`}],annotations:[{id:`Records`,text:`Most findings: 31, after the summer launch`}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},lt=[`Sample1`,`Sample2`,`Sample3`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "On a category",
  "args": {
    "innerHTML": "<cf-bar-chart data-inner=\\"spend\\" label=\\"Spend by team, October 2026\\" format=\\"currency\\" category-label=\\"Team\\" value-label=\\"Spend\\" summary=\\"Billing spent the most in October.\\"></cf-bar-chart>",
    "innerSettings": {
      "spend": {
        "data": [
          {
            "label": "Records",
            "value": 58280
          },
          {
            "label": "Storefront",
            "value": 43490
          },
          {
            "label": "Billing",
            "value": 73910
          },
          {
            "label": "Support",
            "value": 29890
          }
        ],
        "annotations": [
          {
            "label": "Billing",
            "text": "Loaded two years of old bills"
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "On a date",
  "args": {
    "innerHTML": "<cf-line-chart data-inner=\\"visits\\" label=\\"Visits a day, October 2026\\" summary=\\"Visits rose by half on October 17 and stayed high.\\"></cf-line-chart>",
    "innerSettings": {
      "visits": {
        "series": [
          {
            "key": "visits",
            "label": "Visits"
          }
        ],
        "data": [
          {
            "date": "2026-10-12",
            "values": {
              "visits": 410
            }
          },
          {
            "date": "2026-10-13",
            "values": {
              "visits": 430
            }
          },
          {
            "date": "2026-10-14",
            "values": {
              "visits": 425
            }
          },
          {
            "date": "2026-10-15",
            "values": {
              "visits": 440
            }
          },
          {
            "date": "2026-10-16",
            "values": {
              "visits": 435
            }
          },
          {
            "date": "2026-10-17",
            "values": {
              "visits": 690
            }
          },
          {
            "date": "2026-10-18",
            "values": {
              "visits": 640
            }
          },
          {
            "date": "2026-10-19",
            "values": {
              "visits": 610
            }
          },
          {
            "date": "2026-10-20",
            "values": {
              "visits": 595
            }
          },
          {
            "date": "2026-10-21",
            "values": {
              "visits": 600
            }
          }
        ],
        "annotations": [
          {
            "date": "2026-10-17",
            "text": "New booking page"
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  "name": "On a point",
  "args": {
    "innerHTML": "<cf-scatter-plot data-inner=\\"projects\\" label=\\"Open findings and monthly spend by project\\" x-label=\\"Monthly spend\\" x-format=\\"currency\\" y-label=\\"Open findings\\" name-label=\\"Project\\" summary=\\"Records has twice as many findings as its spend suggests.\\"></cf-scatter-plot>",
    "innerSettings": {
      "projects": {
        "data": [
          {
            "id": "Storefront",
            "label": "Storefront",
            "x": 5200,
            "y": 14,
            "group": "live"
          },
          {
            "id": "Booking",
            "label": "Booking",
            "x": 3100,
            "y": 9,
            "group": "live"
          },
          {
            "id": "Records",
            "label": "Records",
            "x": 6400,
            "y": 31,
            "group": "live"
          },
          {
            "id": "Billing",
            "label": "Billing",
            "x": 7100,
            "y": 17,
            "group": "live"
          },
          {
            "id": "Search",
            "label": "Search",
            "x": 1900,
            "y": 4,
            "group": "live"
          },
          {
            "id": "Mobile",
            "label": "Mobile",
            "x": 4300,
            "y": 11,
            "group": "live"
          }
        ],
        "groups": [
          {
            "key": "live",
            "label": "Live projects"
          }
        ],
        "annotations": [
          {
            "id": "Records",
            "text": "Most findings: 31, after the summer launch"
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
}`,...C.parameters?.docs?.source}}}})))()}var dt=t({Sample1:()=>w,Sample2:()=>T,Sample3:()=>E,__namedExportsOrder:()=>pt,default:()=>ft}),ft,w,T,E,pt;function mt(){return(mt=e((()=>{n(),ft={render:r,title:`Components/Data visualization/Chart axis`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A chart axis draws the tick labels, gridlines, baseline, category labels, and value labels that a chart shares.

\`.cf-chart-axis\``}},confection:{guidance:"## When to use\n\n- Every chart with a scale uses the axis parts: [`bar-chart`](?path=/docs/components-data-visualization-bar-chart--docs), [`horizontal-bar-chart`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs), [`column-chart`](?path=/docs/components-data-visualization-column-chart--docs), [`stacked-bar-chart`](?path=/docs/components-data-visualization-stacked-bar-chart--docs), and [`line-chart`](?path=/docs/components-data-visualization-line-chart--docs).\n- The same parts set the plot frame, the focus ring, the hover tint, and the summary line of every chart.\n\n## When not to use\n\n- A chart without a scale, such as [`donut-chart`](?path=/docs/components-data-visualization-donut-chart--docs) and [`sparkline`](?path=/docs/components-data-visualization-sparkline--docs), uses only the frame, the summary, and the tooltip.\n- Do not use these parts outside a chart. A table of figures uses [`data-table`](?path=/docs/components-data-display-data-table--docs).\n\n## Content rules\n\n1. State the unit once, in the chart title or the value label of the data table, and let ticks carry the number.\n2. Write tick labels as the reader writes numbers: $20K, 1,200, 94.8%.\n3. Write category names in sentence case, as the people of the account say them.\n4. Write the summary as one sentence that states the main finding, and end it with a period.\n\n## Accessibility\n\n- 1.4.3 Contrast (minimum): tick labels, category labels, and the summary use [`color.text.secondary`](?path=/story/tokens-colors--all) or [`color.text.primary`](?path=/story/tokens-colors--all) and meet 4.5:1 against the surface in both modes.\n- 1.4.11 Non-text contrast: the baseline meets 3:1 against the surface. Gridlines are decorative, because every value is also in text.\n- 1.4.4 Resize text: labels keep the type size of the system and do not shrink with the chart.\n- 2.4.7 Focus visible: the plot shows the focus ring.\n- 1.4.1 Use of color: the axis labels state the categories and values in text.\n- ARIA pattern: no APG pattern. The drawing is hidden from assistive technology, and the plot is a named group.\n\n## Related items\n\n- [`bar-chart`](?path=/docs/components-data-visualization-bar-chart--docs), [`horizontal-bar-chart`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs), [`column-chart`](?path=/docs/components-data-visualization-column-chart--docs), [`stacked-bar-chart`](?path=/docs/components-data-visualization-stacked-bar-chart--docs), [`line-chart`](?path=/docs/components-data-visualization-line-chart--docs): use the axis.\n- [`chart-tooltip`](?path=/docs/components-data-visualization-chart-tooltip--docs): the panel that shows a value.\n- [`chart-data-table`](?path=/docs/components-data-visualization-chart-data-table--docs): the same values as a table.",components:{},events:[]}}},w={name:`Money ticks`,args:{innerHTML:`<figure class="cf-chart-axis"><div class="cf-chart-axis__plot" style="--chart-axis-plot-block-size: 160px"><svg class="cf-chart-axis__svg" viewBox="0 0 400 160" width="400" height="160" role="img" aria-label="Axis"><line class="cf-chart-axis__baseline" x1="50" x2="380" y1="130" y2="130"></line><text class="cf-chart-axis__tick" x="44" y="134" text-anchor="end">$0</text><line class="cf-chart-axis__grid" x1="50" x2="380" y1="102.5" y2="102.5"></line><text class="cf-chart-axis__tick" x="44" y="106.5" text-anchor="end">$20K</text><line class="cf-chart-axis__grid" x1="50" x2="380" y1="75" y2="75"></line><text class="cf-chart-axis__tick" x="44" y="79" text-anchor="end">$40K</text><line class="cf-chart-axis__grid" x1="50" x2="380" y1="47.5" y2="47.5"></line><text class="cf-chart-axis__tick" x="44" y="51.5" text-anchor="end">$60K</text><line class="cf-chart-axis__grid" x1="50" x2="380" y1="20" y2="20"></line><text class="cf-chart-axis__tick" x="44" y="24" text-anchor="end">$80K</text><text class="cf-chart-axis__category" x="91.25" y="150" text-anchor="middle">Records</text><text class="cf-chart-axis__category cf-chart-axis__category--active" x="173.75" y="150" text-anchor="middle">Billing</text><text class="cf-chart-axis__category" x="256.25" y="150" text-anchor="middle">Support</text><text class="cf-chart-axis__category" x="338.75" y="150" text-anchor="middle">Platform</text></svg></div><figcaption class="cf-chart-axis__summary">The value axis runs from $0 to $80K in steps of $20K. Billing is the active category.</figcaption></figure>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},T={name:`Count ticks`,args:{innerHTML:`<figure class="cf-chart-axis"><div class="cf-chart-axis__plot" style="--chart-axis-plot-block-size: 160px"><svg class="cf-chart-axis__svg" viewBox="0 0 400 160" width="400" height="160" role="img" aria-label="Axis"><line class="cf-chart-axis__baseline" x1="50" x2="380" y1="130" y2="130"></line><text class="cf-chart-axis__tick" x="44" y="134" text-anchor="end">0</text><line class="cf-chart-axis__grid" x1="50" x2="380" y1="102.5" y2="102.5"></line><text class="cf-chart-axis__tick" x="44" y="106.5" text-anchor="end">20</text><line class="cf-chart-axis__grid" x1="50" x2="380" y1="75" y2="75"></line><text class="cf-chart-axis__tick" x="44" y="79" text-anchor="end">40</text><line class="cf-chart-axis__grid" x1="50" x2="380" y1="47.5" y2="47.5"></line><text class="cf-chart-axis__tick" x="44" y="51.5" text-anchor="end">60</text><line class="cf-chart-axis__grid" x1="50" x2="380" y1="20" y2="20"></line><text class="cf-chart-axis__tick" x="44" y="24" text-anchor="end">80</text><text class="cf-chart-axis__category" x="91.25" y="150" text-anchor="middle">Critical</text><text class="cf-chart-axis__category cf-chart-axis__category--active" x="173.75" y="150" text-anchor="middle">High</text><text class="cf-chart-axis__category" x="256.25" y="150" text-anchor="middle">Medium</text><text class="cf-chart-axis__category" x="338.75" y="150" text-anchor="middle">Low</text></svg></div><figcaption class="cf-chart-axis__summary">The value axis runs from 0 to 80 in steps of 20. High is the active category.</figcaption></figure>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},E={name:`Percent ticks`,args:{innerHTML:`<figure class="cf-chart-axis"><div class="cf-chart-axis__plot" style="--chart-axis-plot-block-size: 160px"><svg class="cf-chart-axis__svg" viewBox="0 0 400 160" width="400" height="160" role="img" aria-label="Axis"><line class="cf-chart-axis__baseline" x1="50" x2="380" y1="130" y2="130"></line><text class="cf-chart-axis__tick" x="44" y="134" text-anchor="end">90%</text><line class="cf-chart-axis__grid" x1="50" x2="380" y1="102.5" y2="102.5"></line><text class="cf-chart-axis__tick" x="44" y="106.5" text-anchor="end">92.5%</text><line class="cf-chart-axis__grid" x1="50" x2="380" y1="75" y2="75"></line><text class="cf-chart-axis__tick" x="44" y="79" text-anchor="end">95%</text><line class="cf-chart-axis__grid" x1="50" x2="380" y1="47.5" y2="47.5"></line><text class="cf-chart-axis__tick" x="44" y="51.5" text-anchor="end">97.5%</text><line class="cf-chart-axis__grid" x1="50" x2="380" y1="20" y2="20"></line><text class="cf-chart-axis__tick" x="44" y="24" text-anchor="end">100%</text><text class="cf-chart-axis__category" x="91.25" y="150" text-anchor="middle">Records</text><text class="cf-chart-axis__category cf-chart-axis__category--active" x="173.75" y="150" text-anchor="middle">Billing</text><text class="cf-chart-axis__category" x="256.25" y="150" text-anchor="middle">Support</text><text class="cf-chart-axis__category" x="338.75" y="150" text-anchor="middle">Platform</text></svg></div><figcaption class="cf-chart-axis__summary">The value axis starts at 90%, not at 0, and runs to 100% in steps of 2.5%. Billing is the active category.</figcaption></figure>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},pt=[`Sample1`,`Sample2`,`Sample3`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  "name": "Money ticks",
  "args": {
    "innerHTML": "<figure class=\\"cf-chart-axis\\"><div class=\\"cf-chart-axis__plot\\" style=\\"--chart-axis-plot-block-size: 160px\\"><svg class=\\"cf-chart-axis__svg\\" viewBox=\\"0 0 400 160\\" width=\\"400\\" height=\\"160\\" role=\\"img\\" aria-label=\\"Axis\\"><line class=\\"cf-chart-axis__baseline\\" x1=\\"50\\" x2=\\"380\\" y1=\\"130\\" y2=\\"130\\"></line><text class=\\"cf-chart-axis__tick\\" x=\\"44\\" y=\\"134\\" text-anchor=\\"end\\">$0</text><line class=\\"cf-chart-axis__grid\\" x1=\\"50\\" x2=\\"380\\" y1=\\"102.5\\" y2=\\"102.5\\"></line><text class=\\"cf-chart-axis__tick\\" x=\\"44\\" y=\\"106.5\\" text-anchor=\\"end\\">$20K</text><line class=\\"cf-chart-axis__grid\\" x1=\\"50\\" x2=\\"380\\" y1=\\"75\\" y2=\\"75\\"></line><text class=\\"cf-chart-axis__tick\\" x=\\"44\\" y=\\"79\\" text-anchor=\\"end\\">$40K</text><line class=\\"cf-chart-axis__grid\\" x1=\\"50\\" x2=\\"380\\" y1=\\"47.5\\" y2=\\"47.5\\"></line><text class=\\"cf-chart-axis__tick\\" x=\\"44\\" y=\\"51.5\\" text-anchor=\\"end\\">$60K</text><line class=\\"cf-chart-axis__grid\\" x1=\\"50\\" x2=\\"380\\" y1=\\"20\\" y2=\\"20\\"></line><text class=\\"cf-chart-axis__tick\\" x=\\"44\\" y=\\"24\\" text-anchor=\\"end\\">$80K</text><text class=\\"cf-chart-axis__category\\" x=\\"91.25\\" y=\\"150\\" text-anchor=\\"middle\\">Records</text><text class=\\"cf-chart-axis__category cf-chart-axis__category--active\\" x=\\"173.75\\" y=\\"150\\" text-anchor=\\"middle\\">Billing</text><text class=\\"cf-chart-axis__category\\" x=\\"256.25\\" y=\\"150\\" text-anchor=\\"middle\\">Support</text><text class=\\"cf-chart-axis__category\\" x=\\"338.75\\" y=\\"150\\" text-anchor=\\"middle\\">Platform</text></svg></div><figcaption class=\\"cf-chart-axis__summary\\">The value axis runs from $0 to $80K in steps of $20K. Billing is the active category.</figcaption></figure>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  "name": "Count ticks",
  "args": {
    "innerHTML": "<figure class=\\"cf-chart-axis\\"><div class=\\"cf-chart-axis__plot\\" style=\\"--chart-axis-plot-block-size: 160px\\"><svg class=\\"cf-chart-axis__svg\\" viewBox=\\"0 0 400 160\\" width=\\"400\\" height=\\"160\\" role=\\"img\\" aria-label=\\"Axis\\"><line class=\\"cf-chart-axis__baseline\\" x1=\\"50\\" x2=\\"380\\" y1=\\"130\\" y2=\\"130\\"></line><text class=\\"cf-chart-axis__tick\\" x=\\"44\\" y=\\"134\\" text-anchor=\\"end\\">0</text><line class=\\"cf-chart-axis__grid\\" x1=\\"50\\" x2=\\"380\\" y1=\\"102.5\\" y2=\\"102.5\\"></line><text class=\\"cf-chart-axis__tick\\" x=\\"44\\" y=\\"106.5\\" text-anchor=\\"end\\">20</text><line class=\\"cf-chart-axis__grid\\" x1=\\"50\\" x2=\\"380\\" y1=\\"75\\" y2=\\"75\\"></line><text class=\\"cf-chart-axis__tick\\" x=\\"44\\" y=\\"79\\" text-anchor=\\"end\\">40</text><line class=\\"cf-chart-axis__grid\\" x1=\\"50\\" x2=\\"380\\" y1=\\"47.5\\" y2=\\"47.5\\"></line><text class=\\"cf-chart-axis__tick\\" x=\\"44\\" y=\\"51.5\\" text-anchor=\\"end\\">60</text><line class=\\"cf-chart-axis__grid\\" x1=\\"50\\" x2=\\"380\\" y1=\\"20\\" y2=\\"20\\"></line><text class=\\"cf-chart-axis__tick\\" x=\\"44\\" y=\\"24\\" text-anchor=\\"end\\">80</text><text class=\\"cf-chart-axis__category\\" x=\\"91.25\\" y=\\"150\\" text-anchor=\\"middle\\">Critical</text><text class=\\"cf-chart-axis__category cf-chart-axis__category--active\\" x=\\"173.75\\" y=\\"150\\" text-anchor=\\"middle\\">High</text><text class=\\"cf-chart-axis__category\\" x=\\"256.25\\" y=\\"150\\" text-anchor=\\"middle\\">Medium</text><text class=\\"cf-chart-axis__category\\" x=\\"338.75\\" y=\\"150\\" text-anchor=\\"middle\\">Low</text></svg></div><figcaption class=\\"cf-chart-axis__summary\\">The value axis runs from 0 to 80 in steps of 20. High is the active category.</figcaption></figure>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  "name": "Percent ticks",
  "args": {
    "innerHTML": "<figure class=\\"cf-chart-axis\\"><div class=\\"cf-chart-axis__plot\\" style=\\"--chart-axis-plot-block-size: 160px\\"><svg class=\\"cf-chart-axis__svg\\" viewBox=\\"0 0 400 160\\" width=\\"400\\" height=\\"160\\" role=\\"img\\" aria-label=\\"Axis\\"><line class=\\"cf-chart-axis__baseline\\" x1=\\"50\\" x2=\\"380\\" y1=\\"130\\" y2=\\"130\\"></line><text class=\\"cf-chart-axis__tick\\" x=\\"44\\" y=\\"134\\" text-anchor=\\"end\\">90%</text><line class=\\"cf-chart-axis__grid\\" x1=\\"50\\" x2=\\"380\\" y1=\\"102.5\\" y2=\\"102.5\\"></line><text class=\\"cf-chart-axis__tick\\" x=\\"44\\" y=\\"106.5\\" text-anchor=\\"end\\">92.5%</text><line class=\\"cf-chart-axis__grid\\" x1=\\"50\\" x2=\\"380\\" y1=\\"75\\" y2=\\"75\\"></line><text class=\\"cf-chart-axis__tick\\" x=\\"44\\" y=\\"79\\" text-anchor=\\"end\\">95%</text><line class=\\"cf-chart-axis__grid\\" x1=\\"50\\" x2=\\"380\\" y1=\\"47.5\\" y2=\\"47.5\\"></line><text class=\\"cf-chart-axis__tick\\" x=\\"44\\" y=\\"51.5\\" text-anchor=\\"end\\">97.5%</text><line class=\\"cf-chart-axis__grid\\" x1=\\"50\\" x2=\\"380\\" y1=\\"20\\" y2=\\"20\\"></line><text class=\\"cf-chart-axis__tick\\" x=\\"44\\" y=\\"24\\" text-anchor=\\"end\\">100%</text><text class=\\"cf-chart-axis__category\\" x=\\"91.25\\" y=\\"150\\" text-anchor=\\"middle\\">Records</text><text class=\\"cf-chart-axis__category cf-chart-axis__category--active\\" x=\\"173.75\\" y=\\"150\\" text-anchor=\\"middle\\">Billing</text><text class=\\"cf-chart-axis__category\\" x=\\"256.25\\" y=\\"150\\" text-anchor=\\"middle\\">Support</text><text class=\\"cf-chart-axis__category\\" x=\\"338.75\\" y=\\"150\\" text-anchor=\\"middle\\">Platform</text></svg></div><figcaption class=\\"cf-chart-axis__summary\\">The value axis starts at 90%, not at 0, and runs to 100% in steps of 2.5%. Billing is the active category.</figcaption></figure>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...E.parameters?.docs?.source}}}})))()}var ht=t({Sample1:()=>D,Sample2:()=>O,Sample3:()=>k,__namedExportsOrder:()=>_t,default:()=>gt}),gt,D,O,k,_t;function en(){return(en=e((()=>{n(),gt={render:r,title:`Components/Data visualization/Chart card`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},asOf:{control:`text`,name:`asOf`,description:`The date of the data, written after "Data as of".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},eyebrow:{control:`text`,name:`eyebrow`,description:`A short line above the title.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},level:{control:`number`,name:`level`,description:`The level of the heading, from 1 to 6.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`3`}}},source:{control:`text`,name:`source`,description:`The source of the data. It is shown only when the date is set.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},takeaway:{control:`text`,name:`takeaway`,description:`The one-sentence takeaway of the chart.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-chart-card slot ":{name:`default`,description:`The chart.`,control:!1,table:{category:`Slots`}},"cf-chart-card slot actions":{name:`actions`,description:"A [`cf-dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs) of actions, such as Download CSV and View full screen.",control:!1,table:{category:`Slots`}},"cf-chart-card slot legend":{name:`legend`,description:`A legend for a chart that does not draw its own.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:`A card that holds one chart, with its title, a one-sentence takeaway, a legend, the date of the data, and actions.

\`<cf-chart-card>\``}},confection:{guidance:`## When to use

- A chart on a dashboard or a chart page, where the reader needs the title, the conclusion, and the age of the data.
- Any chart that is shared as a unit, such as a chart with a Download CSV action.

## When not to use

- A chart inside the body text of a report: use a \`figure\` with a caption.
- A single number: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs) or [\`metric-card\`](?path=/docs/components-cards-metric-card--docs).
- A card that holds a table or a list: use [\`card\`](?path=/docs/components-cards-card--docs).

## Content rules

1. The title names the measure and does not repeat the period: "Daily service spend by account".
2. The takeaway states a conclusion with a figure: "Harbor Supply Company spend grew fastest and no account passed the $2,600 daily budget." It does not repeat the title.
3. The freshness line gives the date, the time, and the time zone: "Data as of October 30, 2026, 6:00 a.m. UTC".
4. The menu items are "Download CSV" and "View full screen". The trigger is named "Actions for {title}".
5. Sentence case, no final period on titles and eyebrows.

## Accessibility

- 1.3.1 Info and relationships: the card is an \`article\` that is labelled by its title. The title is a heading with the level set by the page.
- 1.4.1 Use of color: the card adds no color meaning. Chart rules apply to the chart.
- 2.4.6 Headings and labels: the title names the measure.
- 2.4.3 Focus order: the menu trigger comes before the chart, in reading order.
- 4.1.2 Name, role, value: the menu trigger has an accessible name that includes the title.
- ARIA pattern: None for the card. Menu Button for the actions menu.

## Related items

- [\`card\`](?path=/docs/components-cards-card--docs): the container.
- [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs), [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs), [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs), [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs), [\`stacked-bar-chart\`](?path=/docs/components-data-visualization-stacked-bar-chart--docs), [\`donut-chart\`](?path=/docs/components-data-visualization-donut-chart--docs): the charts it holds.
- [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs): the actions menu.
- [\`legend\`](?path=/docs/components-data-display-legend--docs): the legend slot.
- [\`chart-with-table-fallback\`](?path=/docs/components-data-visualization-chart-with-table-fallback--docs): every chart has a text summary and a data table.
- [\`chart-page\`](?path=/docs/components-page-chart-page--docs): a page of chart cards.`,components:{"cf-chart-card":{attributes:{asOf:`as-of`,eyebrow:`eyebrow`,heading:`heading`,level:`level`,source:`source`,takeaway:`takeaway`},defaults:{asOf:``,eyebrow:``,heading:``,level:3,source:``,takeaway:``}}},events:[]}}},D={name:`Line chart with an actions menu`,args:{asOf:`October 30, 2026, 6:00 a.m. UTC`,eyebrow:`October 2026`,heading:`Daily cloud spend by team`,level:3,source:`Billing export`,takeaway:`Records team spend grew fastest and no team passed the $2,600 daily budget.`,innerHTML:`<cf-dropdown-menu slot="actions" data-inner="menu" icon-only variant="tertiary" size="sm" align="end" label="Actions for Daily cloud spend by team"></cf-dropdown-menu><cf-line-chart data-inner="spend" label="Daily spend, October 2026" format="currency" summary="Storefront spent the most each day. Records team spend grew fastest."></cf-line-chart>`,innerSettings:{menu:{items:[{label:`Download CSV`,value:`csv`,icon:`download`},{label:`View full screen`,value:`fullscreen`,icon:`external`}]},spend:{series:[{key:`storefront`,label:`Storefront`},{key:`booking`,label:`Booking`},{key:`records`,label:`Records team`}],data:[{date:`2026-10-01`,values:{storefront:2230,booking:1736,records:1558}},{date:`2026-10-02`,values:{storefront:2312,booking:1892,records:1663}},{date:`2026-10-03`,values:{storefront:2198,booking:1822,records:1726}},{date:`2026-10-04`,values:{storefront:2370,booking:1946,records:1609}},{date:`2026-10-05`,values:{storefront:2282,booking:1784,records:1668}},{date:`2026-10-06`,values:{storefront:2166,booking:1884,records:1665}},{date:`2026-10-07`,values:{storefront:2324,booking:1942,records:1750}},{date:`2026-10-08`,values:{storefront:2256,booking:1820,records:1639}},{date:`2026-10-09`,values:{storefront:2382,booking:1874,records:1814}},{date:`2026-10-10`,values:{storefront:2222,booking:1866,records:1729}},{date:`2026-10-11`,values:{storefront:2324,booking:1946,records:1616}},{date:`2026-10-12`,values:{storefront:2384,booking:1830,records:1777}},{date:`2026-10-13`,values:{storefront:2264,booking:2e3,records:1712}},{date:`2026-10-14`,values:{storefront:2320,booking:1910,records:1841}},{date:`2026-10-15`,values:{storefront:2314,booking:1792,records:1684}},{date:`2026-10-16`,values:{storefront:2396,booking:1948,records:1789}},{date:`2026-10-17`,values:{storefront:2282,booking:1878,records:1852}},{date:`2026-10-18`,values:{storefront:2454,booking:2002,records:1735}},{date:`2026-10-19`,values:{storefront:2366,booking:1840,records:1794}},{date:`2026-10-20`,values:{storefront:2250,booking:1940,records:1791}},{date:`2026-10-21`,values:{storefront:2408,booking:1998,records:1876}},{date:`2026-10-22`,values:{storefront:2340,booking:1876,records:1765}},{date:`2026-10-23`,values:{storefront:2466,booking:1930,records:1940}},{date:`2026-10-24`,values:{storefront:2306,booking:1922,records:1855}},{date:`2026-10-25`,values:{storefront:2408,booking:2002,records:1742}},{date:`2026-10-26`,values:{storefront:2468,booking:1886,records:1903}},{date:`2026-10-27`,values:{storefront:2348,booking:2056,records:1838}},{date:`2026-10-28`,values:{storefront:2404,booking:1966,records:1967}},{date:`2026-10-29`,values:{storefront:2398,booking:1848,records:1810}},{date:`2026-10-30`,values:{storefront:2480,booking:2004,records:1915}}],reference:{value:2600,label:`Daily budget`}}}},parameters:{confection:{tag:`cf-chart-card`}}},O={name:`Bar chart without an eyebrow, level 2`,args:{asOf:`October 30, 2026, 6:00 a.m. UTC`,eyebrow:``,heading:`Open security findings by severity`,level:2,source:`Security scanner`,takeaway:`3 critical findings need a fix by November 6, 2026.`,innerHTML:`<cf-dropdown-menu slot="actions" data-inner="menu" icon-only variant="tertiary" size="sm" align="end" label="Actions for Open security findings by severity"></cf-dropdown-menu><cf-bar-chart data-inner="findings" label="Open findings by severity" category-label="Severity" value-label="Open findings" summary="Low severity findings are the most common."></cf-bar-chart>`,innerSettings:{menu:{items:[{label:`Download CSV`,value:`csv`,icon:`download`},{label:`View full screen`,value:`fullscreen`,icon:`external`}]},findings:{data:[{label:`Critical`,value:3},{label:`High`,value:14},{label:`Medium`,value:41},{label:`Low`,value:67}]}}},parameters:{confection:{tag:`cf-chart-card`}}},k={name:`Heading only`,args:{asOf:``,eyebrow:`Last 8 days`,heading:`Signed-in sessions`,level:3,source:``,takeaway:``,innerHTML:`<cf-bar-chart data-inner="sessions" label="Signed-in sessions" category-label="Day" value-label="Sessions" size="sm" color="2" summary="Sessions drop on weekends."></cf-bar-chart>`,innerSettings:{sessions:{data:[{label:`Oct 17`,value:460},{label:`Oct 18`,value:410},{label:`Oct 19`,value:1210},{label:`Oct 20`,value:1340},{label:`Oct 21`,value:1380},{label:`Oct 22`,value:1425},{label:`Oct 23`,value:1390},{label:`Oct 24`,value:470}]}}},parameters:{confection:{tag:`cf-chart-card`}}},_t=[`Sample1`,`Sample2`,`Sample3`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Line chart with an actions menu",
  "args": {
    "asOf": "October 30, 2026, 6:00 a.m. UTC",
    "eyebrow": "October 2026",
    "heading": "Daily cloud spend by team",
    "level": 3,
    "source": "Billing export",
    "takeaway": "Records team spend grew fastest and no team passed the $2,600 daily budget.",
    "innerHTML": "<cf-dropdown-menu slot=\\"actions\\" data-inner=\\"menu\\" icon-only variant=\\"tertiary\\" size=\\"sm\\" align=\\"end\\" label=\\"Actions for Daily cloud spend by team\\"></cf-dropdown-menu><cf-line-chart data-inner=\\"spend\\" label=\\"Daily spend, October 2026\\" format=\\"currency\\" summary=\\"Storefront spent the most each day. Records team spend grew fastest.\\"></cf-line-chart>",
    "innerSettings": {
      "menu": {
        "items": [
          {
            "label": "Download CSV",
            "value": "csv",
            "icon": "download"
          },
          {
            "label": "View full screen",
            "value": "fullscreen",
            "icon": "external"
          }
        ]
      },
      "spend": {
        "series": [
          {
            "key": "storefront",
            "label": "Storefront"
          },
          {
            "key": "booking",
            "label": "Booking"
          },
          {
            "key": "records",
            "label": "Records team"
          }
        ],
        "data": [
          {
            "date": "2026-10-01",
            "values": {
              "storefront": 2230,
              "booking": 1736,
              "records": 1558
            }
          },
          {
            "date": "2026-10-02",
            "values": {
              "storefront": 2312,
              "booking": 1892,
              "records": 1663
            }
          },
          {
            "date": "2026-10-03",
            "values": {
              "storefront": 2198,
              "booking": 1822,
              "records": 1726
            }
          },
          {
            "date": "2026-10-04",
            "values": {
              "storefront": 2370,
              "booking": 1946,
              "records": 1609
            }
          },
          {
            "date": "2026-10-05",
            "values": {
              "storefront": 2282,
              "booking": 1784,
              "records": 1668
            }
          },
          {
            "date": "2026-10-06",
            "values": {
              "storefront": 2166,
              "booking": 1884,
              "records": 1665
            }
          },
          {
            "date": "2026-10-07",
            "values": {
              "storefront": 2324,
              "booking": 1942,
              "records": 1750
            }
          },
          {
            "date": "2026-10-08",
            "values": {
              "storefront": 2256,
              "booking": 1820,
              "records": 1639
            }
          },
          {
            "date": "2026-10-09",
            "values": {
              "storefront": 2382,
              "booking": 1874,
              "records": 1814
            }
          },
          {
            "date": "2026-10-10",
            "values": {
              "storefront": 2222,
              "booking": 1866,
              "records": 1729
            }
          },
          {
            "date": "2026-10-11",
            "values": {
              "storefront": 2324,
              "booking": 1946,
              "records": 1616
            }
          },
          {
            "date": "2026-10-12",
            "values": {
              "storefront": 2384,
              "booking": 1830,
              "records": 1777
            }
          },
          {
            "date": "2026-10-13",
            "values": {
              "storefront": 2264,
              "booking": 2000,
              "records": 1712
            }
          },
          {
            "date": "2026-10-14",
            "values": {
              "storefront": 2320,
              "booking": 1910,
              "records": 1841
            }
          },
          {
            "date": "2026-10-15",
            "values": {
              "storefront": 2314,
              "booking": 1792,
              "records": 1684
            }
          },
          {
            "date": "2026-10-16",
            "values": {
              "storefront": 2396,
              "booking": 1948,
              "records": 1789
            }
          },
          {
            "date": "2026-10-17",
            "values": {
              "storefront": 2282,
              "booking": 1878,
              "records": 1852
            }
          },
          {
            "date": "2026-10-18",
            "values": {
              "storefront": 2454,
              "booking": 2002,
              "records": 1735
            }
          },
          {
            "date": "2026-10-19",
            "values": {
              "storefront": 2366,
              "booking": 1840,
              "records": 1794
            }
          },
          {
            "date": "2026-10-20",
            "values": {
              "storefront": 2250,
              "booking": 1940,
              "records": 1791
            }
          },
          {
            "date": "2026-10-21",
            "values": {
              "storefront": 2408,
              "booking": 1998,
              "records": 1876
            }
          },
          {
            "date": "2026-10-22",
            "values": {
              "storefront": 2340,
              "booking": 1876,
              "records": 1765
            }
          },
          {
            "date": "2026-10-23",
            "values": {
              "storefront": 2466,
              "booking": 1930,
              "records": 1940
            }
          },
          {
            "date": "2026-10-24",
            "values": {
              "storefront": 2306,
              "booking": 1922,
              "records": 1855
            }
          },
          {
            "date": "2026-10-25",
            "values": {
              "storefront": 2408,
              "booking": 2002,
              "records": 1742
            }
          },
          {
            "date": "2026-10-26",
            "values": {
              "storefront": 2468,
              "booking": 1886,
              "records": 1903
            }
          },
          {
            "date": "2026-10-27",
            "values": {
              "storefront": 2348,
              "booking": 2056,
              "records": 1838
            }
          },
          {
            "date": "2026-10-28",
            "values": {
              "storefront": 2404,
              "booking": 1966,
              "records": 1967
            }
          },
          {
            "date": "2026-10-29",
            "values": {
              "storefront": 2398,
              "booking": 1848,
              "records": 1810
            }
          },
          {
            "date": "2026-10-30",
            "values": {
              "storefront": 2480,
              "booking": 2004,
              "records": 1915
            }
          }
        ],
        "reference": {
          "value": 2600,
          "label": "Daily budget"
        }
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-chart-card"
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  "name": "Bar chart without an eyebrow, level 2",
  "args": {
    "asOf": "October 30, 2026, 6:00 a.m. UTC",
    "eyebrow": "",
    "heading": "Open security findings by severity",
    "level": 2,
    "source": "Security scanner",
    "takeaway": "3 critical findings need a fix by November 6, 2026.",
    "innerHTML": "<cf-dropdown-menu slot=\\"actions\\" data-inner=\\"menu\\" icon-only variant=\\"tertiary\\" size=\\"sm\\" align=\\"end\\" label=\\"Actions for Open security findings by severity\\"></cf-dropdown-menu><cf-bar-chart data-inner=\\"findings\\" label=\\"Open findings by severity\\" category-label=\\"Severity\\" value-label=\\"Open findings\\" summary=\\"Low severity findings are the most common.\\"></cf-bar-chart>",
    "innerSettings": {
      "menu": {
        "items": [
          {
            "label": "Download CSV",
            "value": "csv",
            "icon": "download"
          },
          {
            "label": "View full screen",
            "value": "fullscreen",
            "icon": "external"
          }
        ]
      },
      "findings": {
        "data": [
          {
            "label": "Critical",
            "value": 3
          },
          {
            "label": "High",
            "value": 14
          },
          {
            "label": "Medium",
            "value": 41
          },
          {
            "label": "Low",
            "value": 67
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-chart-card"
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  "name": "Heading only",
  "args": {
    "asOf": "",
    "eyebrow": "Last 8 days",
    "heading": "Signed-in sessions",
    "level": 3,
    "source": "",
    "takeaway": "",
    "innerHTML": "<cf-bar-chart data-inner=\\"sessions\\" label=\\"Signed-in sessions\\" category-label=\\"Day\\" value-label=\\"Sessions\\" size=\\"sm\\" color=\\"2\\" summary=\\"Sessions drop on weekends.\\"></cf-bar-chart>",
    "innerSettings": {
      "sessions": {
        "data": [
          {
            "label": "Oct 17",
            "value": 460
          },
          {
            "label": "Oct 18",
            "value": 410
          },
          {
            "label": "Oct 19",
            "value": 1210
          },
          {
            "label": "Oct 20",
            "value": 1340
          },
          {
            "label": "Oct 21",
            "value": 1380
          },
          {
            "label": "Oct 22",
            "value": 1425
          },
          {
            "label": "Oct 23",
            "value": 1390
          },
          {
            "label": "Oct 24",
            "value": 470
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-chart-card"
    }
  }
}`,...k.parameters?.docs?.source}}}})))()}var tn=t({Sample1:()=>A,Sample2:()=>j,Sample3:()=>M,__namedExportsOrder:()=>rn,default:()=>nn}),nn,A,j,M,rn;function an(){return(an=e((()=>{n(),nn={render:r,title:`Components/Data visualization/Chart data table`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A chart data table lists the values behind a chart as a table, behind a link under the chart.`}},confection:{guidance:`## When to use

- Every chart carries one. It gives the same values as the chart to people who cannot see the marks, who use a keyboard or a screen reader, who want the exact figures, or who want to copy them.
- The consumer may hide it only when the page already shows the same values in a table beside the chart.

## When not to use

- A page whose main content is a table of figures: use [\`data-table\`](?path=/docs/components-data-display-data-table--docs).
- The values are already in a table beside the chart, on the same page: hide the chart's table.

## Content rules

1. The toggle always reads "Show the data as a table". It does not change when the table is open.
2. Name the first column for the categories: "Account", "Severity", "Date". Name the value column for the measure and its period: "Spend, October 2026".
3. Write numbers as the chart does. Do not abbreviate values in the table.
4. Use sentence case for headers and no final period.

## Accessibility

- 1.1.1 Non-text content: the table is the text alternative of the chart, with the same values.
- 1.3.1 Info and relationships: the table has a caption, \`th\` column headers with \`scope="col"\`, and a \`th\` row header for each category with \`scope="row"\`.
- 1.4.3 Contrast (minimum): the toggle link meets 4.5:1 against the surface.
- 1.4.10 Reflow: the table scrolls inside its wrapper at 320 px wide.
- 2.1.1 Keyboard: the disclosure opens with Enter or Space.
- 2.4.7 Focus visible: the toggle shows the focus ring.
- 2.5.8 Target size (minimum): the toggle is at least 24 px tall.
- 4.1.2 Name, role, value: the native \`details\` element exposes the open and closed state.
- ARIA pattern: no ARIA is added. The native disclosure and table carry the roles.

## Related items

- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): a table that is the content of the page.
- [\`table\`](?path=/docs/components-data-display-table--docs): the element that draws the grid.
- [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs), [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs), [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs), [\`stacked-bar-chart\`](?path=/docs/components-data-visualization-stacked-bar-chart--docs), [\`donut-chart\`](?path=/docs/components-data-visualization-donut-chart--docs), [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs): carry it.
- [\`chart-with-table-fallback\`](?path=/docs/components-data-visualization-chart-with-table-fallback--docs): the component that pairs a chart with its table.`,components:{},events:[]}}},A={name:`Open table of spend`,args:{innerHTML:`<details class="cf-chart-data-table" open><summary class="cf-chart-data-table__toggle">Show the data as a table</summary><div class="cf-table__wrapper cf-chart-data-table__scroll"><table class="cf-table cf-table--compact cf-chart-data-table__table"><caption class="cf-visually-hidden-text">Spend by team, October 2026</caption><thead class="cf-table__head"><tr class="cf-table__row"><th scope="col" class="cf-table__header-cell">Team</th><th scope="col" class="cf-table__header-cell cf-chart-data-table__number">Spend, October 2026</th></tr></thead><tbody class="cf-table__body"><tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">Records team</th><td class="cf-table__cell cf-chart-data-table__number">$58,280</td></tr><tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">Storefront</th><td class="cf-table__cell cf-chart-data-table__number">$43,490</td></tr><tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">Billing</th><td class="cf-table__cell cf-chart-data-table__number">$73,910</td></tr><tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">Support</th><td class="cf-table__cell cf-chart-data-table__number">$29,890</td></tr><tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">Platform</th><td class="cf-table__cell cf-chart-data-table__number">$24,010</td></tr></tbody></table></div></details>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},j={name:`Open table of counts`,args:{innerHTML:`<details class="cf-chart-data-table" open><summary class="cf-chart-data-table__toggle">Show the data as a table</summary><div class="cf-table__wrapper cf-chart-data-table__scroll"><table class="cf-table cf-table--compact cf-chart-data-table__table"><caption class="cf-visually-hidden-text">Open findings by severity</caption><thead class="cf-table__head"><tr class="cf-table__row"><th scope="col" class="cf-table__header-cell">Severity</th><th scope="col" class="cf-table__header-cell cf-chart-data-table__number">Open findings</th></tr></thead><tbody class="cf-table__body"><tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">Critical</th><td class="cf-table__cell cf-chart-data-table__number">3</td></tr><tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">High</th><td class="cf-table__cell cf-chart-data-table__number">14</td></tr><tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">Medium</th><td class="cf-table__cell cf-chart-data-table__number">41</td></tr><tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">Low</th><td class="cf-table__cell cf-chart-data-table__number">67</td></tr></tbody></table></div></details>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},M={name:`Closed table of rates`,args:{innerHTML:`<details class="cf-chart-data-table"><summary class="cf-chart-data-table__toggle">Show the data as a table</summary><div class="cf-table__wrapper cf-chart-data-table__scroll"><table class="cf-table cf-table--compact cf-chart-data-table__table"><caption class="cf-visually-hidden-text">Backup success rate</caption><thead class="cf-table__head"><tr class="cf-table__row"><th scope="col" class="cf-table__header-cell">Team</th><th scope="col" class="cf-table__header-cell cf-chart-data-table__number">Backups that succeeded</th></tr></thead><tbody class="cf-table__body"><tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">Records team</th><td class="cf-table__cell cf-chart-data-table__number">99.6%</td></tr><tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">Billing</th><td class="cf-table__cell cf-chart-data-table__number">98.9%</td></tr><tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">Support</th><td class="cf-table__cell cf-chart-data-table__number">97.2%</td></tr><tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">Storefront</th><td class="cf-table__cell cf-chart-data-table__number">94.8%</td></tr></tbody></table></div></details>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},rn=[`Sample1`,`Sample2`,`Sample3`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  "name": "Open table of spend",
  "args": {
    "innerHTML": "<details class=\\"cf-chart-data-table\\" open><summary class=\\"cf-chart-data-table__toggle\\">Show the data as a table</summary><div class=\\"cf-table__wrapper cf-chart-data-table__scroll\\"><table class=\\"cf-table cf-table--compact cf-chart-data-table__table\\"><caption class=\\"cf-visually-hidden-text\\">Spend by team, October 2026</caption><thead class=\\"cf-table__head\\"><tr class=\\"cf-table__row\\"><th scope=\\"col\\" class=\\"cf-table__header-cell\\">Team</th><th scope=\\"col\\" class=\\"cf-table__header-cell cf-chart-data-table__number\\">Spend, October 2026</th></tr></thead><tbody class=\\"cf-table__body\\"><tr class=\\"cf-table__row\\"><th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">Records team</th><td class=\\"cf-table__cell cf-chart-data-table__number\\">$58,280</td></tr><tr class=\\"cf-table__row\\"><th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">Storefront</th><td class=\\"cf-table__cell cf-chart-data-table__number\\">$43,490</td></tr><tr class=\\"cf-table__row\\"><th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">Billing</th><td class=\\"cf-table__cell cf-chart-data-table__number\\">$73,910</td></tr><tr class=\\"cf-table__row\\"><th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">Support</th><td class=\\"cf-table__cell cf-chart-data-table__number\\">$29,890</td></tr><tr class=\\"cf-table__row\\"><th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">Platform</th><td class=\\"cf-table__cell cf-chart-data-table__number\\">$24,010</td></tr></tbody></table></div></details>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  "name": "Open table of counts",
  "args": {
    "innerHTML": "<details class=\\"cf-chart-data-table\\" open><summary class=\\"cf-chart-data-table__toggle\\">Show the data as a table</summary><div class=\\"cf-table__wrapper cf-chart-data-table__scroll\\"><table class=\\"cf-table cf-table--compact cf-chart-data-table__table\\"><caption class=\\"cf-visually-hidden-text\\">Open findings by severity</caption><thead class=\\"cf-table__head\\"><tr class=\\"cf-table__row\\"><th scope=\\"col\\" class=\\"cf-table__header-cell\\">Severity</th><th scope=\\"col\\" class=\\"cf-table__header-cell cf-chart-data-table__number\\">Open findings</th></tr></thead><tbody class=\\"cf-table__body\\"><tr class=\\"cf-table__row\\"><th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">Critical</th><td class=\\"cf-table__cell cf-chart-data-table__number\\">3</td></tr><tr class=\\"cf-table__row\\"><th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">High</th><td class=\\"cf-table__cell cf-chart-data-table__number\\">14</td></tr><tr class=\\"cf-table__row\\"><th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">Medium</th><td class=\\"cf-table__cell cf-chart-data-table__number\\">41</td></tr><tr class=\\"cf-table__row\\"><th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">Low</th><td class=\\"cf-table__cell cf-chart-data-table__number\\">67</td></tr></tbody></table></div></details>"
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
  "name": "Closed table of rates",
  "args": {
    "innerHTML": "<details class=\\"cf-chart-data-table\\"><summary class=\\"cf-chart-data-table__toggle\\">Show the data as a table</summary><div class=\\"cf-table__wrapper cf-chart-data-table__scroll\\"><table class=\\"cf-table cf-table--compact cf-chart-data-table__table\\"><caption class=\\"cf-visually-hidden-text\\">Backup success rate</caption><thead class=\\"cf-table__head\\"><tr class=\\"cf-table__row\\"><th scope=\\"col\\" class=\\"cf-table__header-cell\\">Team</th><th scope=\\"col\\" class=\\"cf-table__header-cell cf-chart-data-table__number\\">Backups that succeeded</th></tr></thead><tbody class=\\"cf-table__body\\"><tr class=\\"cf-table__row\\"><th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">Records team</th><td class=\\"cf-table__cell cf-chart-data-table__number\\">99.6%</td></tr><tr class=\\"cf-table__row\\"><th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">Billing</th><td class=\\"cf-table__cell cf-chart-data-table__number\\">98.9%</td></tr><tr class=\\"cf-table__row\\"><th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">Support</th><td class=\\"cf-table__cell cf-chart-data-table__number\\">97.2%</td></tr><tr class=\\"cf-table__row\\"><th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">Storefront</th><td class=\\"cf-table__cell cf-chart-data-table__number\\">94.8%</td></tr></tbody></table></div></details>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...M.parameters?.docs?.source}}}})))()}var on=t({Sample1:()=>N,Sample2:()=>P,Sample3:()=>F,__namedExportsOrder:()=>cn,default:()=>sn}),sn,N,P,F,cn;function ln(){return(ln=e((()=>{n(),sn={render:r,title:`Components/Data visualization/Chart empty state`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},heading:{control:`text`,name:`heading`,description:'The sentence that states the fact, shown as the heading. Without it, the text `noDataForPeriod` of the language of the page: "No data for this period" in English.',table:{category:`Settings`,type:{summary:`string`}}},icon:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`icon`,description:`The name of the icon in the circle.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "heading" | "key" | "document" | "external" | "history" | "sort" | "accessibility" | "activity" | "chart" | "columns" | "emergency" | "gauge" | "help" | "language" | "save" | "settings" | "share" | "target" | "repeat" | "bold" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "more-horizontal" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "bell" | "lock" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "undo" | "redo" | "refresh" | "sync" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "mute" | "headphones" | "book" | "tag" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "shuffle" | "italic" | "underline" | "strikethrough" | "list" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "hourglass"`},defaultValue:{summary:`"chart"`}}},level:{control:`number`,name:`level`,description:`The level of the heading, from 2 to 6.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`3`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The size of the message: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},text:{control:`text`,name:`text`,description:`The explanation of why the chart is empty.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-chart-empty-state slot actions":{name:`actions`,description:`One primary action that fills the chart, and optionally a tertiary link to help.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:`The message a chart shows in its own place when it has no data. It states the fact, says why the chart is empty, and may offer one action.

\`<cf-chart-empty-state>\``}},confection:{guidance:'## When to use\n\n- A chart whose data list is empty: no billing yet, no incidents recorded, no projects enrolled.\n- A chart whose filters match nothing.\n- Any chart that would otherwise show an empty frame with axes and no marks.\n\n## When not to use\n\n- A whole page or list with nothing in it: use [`empty-state`](?path=/docs/components-feedback-empty-state--docs).\n- A search that found nothing: use [`no-results-state`](?path=/docs/components-feedback-no-results-state--docs).\n- Data that failed to load: use [`error-state`](?path=/docs/components-feedback-error-state--docs).\n- Data that is still loading: use [`loading-state`](?path=/docs/components-feedback-loading-state--docs).\n- A chart with data where every value is zero: draw the chart. Zero is data.\n\n## Content rules\n\n1. The title states the fact: "No spend recorded for October 2026", "No status history yet". Never "Nothing here!" or "Oops".\n2. The text says why and what happens next, with real figures: "Billing data for a month appears on the 2nd of the next month."\n3. The action names what it does: "Clear filters", "Open the project list".\n4. Do not blame the user, and do not use humor or exclamation marks.\n5. When the empty period is good news, say so: "No incidents between August 3 and October 31, 2026".\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the empty state is a `section` labelled by its title. The title has `role="heading"` with the level set by `level`.\n- 1.1.1 Non-text content: the art is decoration (`aria-hidden="true"`). The title carries the meaning.\n- 1.4.3 Contrast (minimum): title and text use primary and secondary text colors on [`color.background.surface-subtle`](?path=/story/tokens-colors--all).\n- 4.1.3 Status messages: when a user action empties a chart, such as a filter change, announce the title once through the page\'s polite status region.\n- ARIA pattern: None.\n\n## Related items\n\n- [`empty-state`](?path=/docs/components-feedback-empty-state--docs): the empty state of a page or list. This component uses the markup of the empty-state component (the [`cf-empty-state`](?path=/docs/components-feedback-empty-state--docs) classes) and adds only chart sizes.\n- [`no-results-state`](?path=/docs/components-feedback-no-results-state--docs), [`error-state`](?path=/docs/components-feedback-error-state--docs), [`loading-state`](?path=/docs/components-feedback-loading-state--docs): the other reasons for no content.\n- [`chart-card`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds a chart and this message.\n- [`scatter-plot`](?path=/docs/components-data-visualization-scatter-plot--docs), [`bubble-chart`](?path=/docs/components-data-visualization-bubble-chart--docs), [`heatmap`](?path=/docs/components-data-visualization-heatmap--docs), [`matrix-grid`](?path=/docs/components-data-visualization-matrix-grid--docs), [`status-strip`](?path=/docs/components-data-visualization-status-strip--docs), [`gantt-chart`](?path=/docs/components-data-visualization-gantt-chart--docs), [`roadmap-chart`](?path=/docs/components-data-visualization-roadmap-chart--docs): charts that show it.\n- [`button`](?path=/docs/components-actions-button--docs): the action.',components:{"cf-chart-empty-state":{attributes:{heading:`heading`,icon:`icon`,level:`level`,size:`size`,text:`text`},defaults:{icon:`chart`,level:3,size:`md`,text:``}}},events:[]}}},N={name:`Data not available yet, with an action`,args:{icon:`calendar`,level:3,size:`md`,text:`Billing data for a month appears on the 2nd of the next month. The chart fills in then.`,heading:`No spend recorded for October 2026`,innerHTML:`<cf-button slot="actions" variant="secondary">Choose another month</cf-button>`},parameters:{confection:{tag:`cf-chart-empty-state`}}},P={name:`No results, small`,args:{icon:`chart`,level:3,size:`sm`,text:`Remove a filter to see more results.`,heading:`No findings match these filters`,innerHTML:``},parameters:{confection:{tag:`cf-chart-empty-state`}}},F={name:`Nothing registered, large`,args:{icon:`document`,level:2,size:`lg`,text:`Workloads appear here after they are registered in the inventory.`,heading:`No workloads to plot`,innerHTML:``},parameters:{confection:{tag:`cf-chart-empty-state`}}},cn=[`Sample1`,`Sample2`,`Sample3`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  "name": "Data not available yet, with an action",
  "args": {
    "icon": "calendar",
    "level": 3,
    "size": "md",
    "text": "Billing data for a month appears on the 2nd of the next month. The chart fills in then.",
    "heading": "No spend recorded for October 2026",
    "innerHTML": "<cf-button slot=\\"actions\\" variant=\\"secondary\\">Choose another month</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-chart-empty-state"
    }
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "No results, small",
  "args": {
    "icon": "chart",
    "level": 3,
    "size": "sm",
    "text": "Remove a filter to see more results.",
    "heading": "No findings match these filters",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-chart-empty-state"
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "Nothing registered, large",
  "args": {
    "icon": "document",
    "level": 2,
    "size": "lg",
    "text": "Workloads appear here after they are registered in the inventory.",
    "heading": "No workloads to plot",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-chart-empty-state"
    }
  }
}`,...F.parameters?.docs?.source}}}})))()}var un=t({Sample1:()=>I,Sample2:()=>L,Sample3:()=>R,__namedExportsOrder:()=>fn,default:()=>dn}),dn,I,L,R,fn;function pn(){return(pn=e((()=>{n(),dn={render:r,title:`Components/Data visualization/Chart tooltip`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A chart tooltip is a small panel next to a mark of a chart, with its value and its name. The charts of the library make it themselves, for the mark under the pointer or the mark that the arrow keys have reached, so with them there is nothing to add. Use these classes only for a chart that you draw yourself.

\`.cf-chart-tooltip\``}},confection:{guidance:'## When to use\n\n- A chart that you draw yourself, to show the exact value of a mark while the pointer is over it or the arrow keys have reached it.\n\n### With a chart of the library\n\nThere is nothing to do. The chart makes the tooltip, places it beside the mark and keeps it inside the chart.\n\n- With a pointer: move over the chart.\n- With a keyboard: press Tab to reach the chart, then the arrow keys. Home and End go to the first and the last mark. Escape hides the tooltip.\n- `format` sets how the value is written: `number`, `currency` or `percent`. `unit` adds a word after it, such as "ms". The axis, the tooltip and the table use the same format. A scatter plot has `xFormat` and `xUnit` for its horizontal axis.\n- The charts without a tooltip are [`mini-bars`](?path=/docs/components-data-visualization-mini-bars--docs), [`percent-sparkline`](?path=/docs/components-data-visualization-percent-sparkline--docs), [`ring-progress`](?path=/docs/components-data-visualization-ring-progress--docs) and [`sparkline`](?path=/docs/components-data-visualization-sparkline--docs). They stand beside the number that they show.\n- [`echart`](?path=/docs/components-data-visualization-echarts-chart--docs) takes the tooltip settings of ECharts in its `option`.\n\n### With a chart from elsewhere\n\n1. Put the chart in an element with `position: relative`.\n2. When the pointer or the arrow keys reach a mark, add a `cf-chart-tooltip` to that element, and set its `inset-inline-start` and `inset-block-start` to a place beside the mark.\n3. Put the value in `cf-chart-tooltip__value` and the name in `cf-chart-tooltip__label`.\n4. Write the same words to a hidden element with `aria-live="polite"`, and give the tooltip `aria-hidden="true"`.\n5. Take the tooltip away when the pointer or the focus leaves, and on Escape.\n\nAdd the table with [`chart-with-table-fallback`](?path=/docs/components-data-visualization-chart-with-table-fallback--docs).\n\n## When not to use\n\n- A control needs a hint: use [`tooltip`](?path=/docs/components-overlays-tooltip--docs).\n- A value must be seen without any action: print it on the chart as a label, or put it in [`chart-data-table`](?path=/docs/components-data-visualization-chart-data-table--docs).\n- A message must be read: use [`toast`](?path=/docs/components-feedback-toast--docs) or [`inline-validation-message`](?path=/docs/components-feedback-inline-validation-message--docs). A chart tooltip takes no pointer or focus.\n\n## Content rules\n\n1. The value comes first and uses the chart\'s number format: $73,910, 94.8%, 41.\n2. The label names the mark in plain words: "Ridgeline Outfitters", "Thu, Oct 1, 2026".\n3. For a part of a whole, add the share to the label: "Harbor Supply Company, 29.3% of 437".\n4. Do not repeat the chart title or add a sentence. Use sentence case and no final period.\n\n## Accessibility\n\n- 1.4.3 Contrast (minimum): [`color.text.inverse`](?path=/story/tokens-colors--all) on [`color.background.inverse`](?path=/story/tokens-colors--all) meets 4.5:1 in both modes.\n- 1.4.13 Content on hover or focus: Escape dismisses it, and it stays until the pointer leaves or focus moves. It does not take the pointer, because it repeats values that the live region and the data table also give.\n- 1.3.1 Info and relationships: the tooltip has no information that the reading and the data table lack.\n- 4.1.3 Status messages: the live region of the chart announces the active reading, and the tooltip is hidden from assistive technology.\n- ARIA pattern: none. The tooltip is a visual duplicate of the live region and has no role.\n\n## Related items\n\n- [`tooltip`](?path=/docs/components-overlays-tooltip--docs): the hint for a control.\n- [`line-chart`](?path=/docs/components-data-visualization-line-chart--docs), [`bar-chart`](?path=/docs/components-data-visualization-bar-chart--docs), [`scatter-plot`](?path=/docs/components-data-visualization-scatter-plot--docs): three of the charts that make it themselves.\n- [`chart-with-table-fallback`](?path=/docs/components-data-visualization-chart-with-table-fallback--docs): the sentence and the table for a chart from elsewhere.\n- [`chart-data-table`](?path=/docs/components-data-visualization-chart-data-table--docs): the same values without a pointer.',components:{},events:[]}}},I={name:`Line chart: point at a day, or press Tab and the arrow keys`,args:{innerHTML:`<cf-line-chart data-inner="spend" label="Daily spend, October 2026" format="currency" summary="Billing spends more than Support every day."></cf-line-chart>`,innerSettings:{spend:{series:[{key:`billing`,label:`Billing`},{key:`support`,label:`Support`}],data:[{date:`2026-10-12`,values:{billing:2310,support:1870}},{date:`2026-10-13`,values:{billing:2350,support:1820}},{date:`2026-10-14`,values:{billing:2290,support:1910}},{date:`2026-10-15`,values:{billing:2420,support:1890}},{date:`2026-10-16`,values:{billing:2460,support:1960}},{date:`2026-10-17`,values:{billing:2380,support:2010}},{date:`2026-10-18`,values:{billing:2510,support:1950}},{date:`2026-10-19`,values:{billing:2560,support:2040}},{date:`2026-10-20`,values:{billing:2490,support:2090}},{date:`2026-10-21`,values:{billing:2620,support:2056}}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},L={name:`Bar chart and scatter plot: point at a bar or a point, or press Tab and the arrow keys`,args:{innerHTML:`<div class="cf-stack cf-stack--loose"><cf-bar-chart data-inner="findings" label="Open findings by severity" size="sm" category-label="Severity" value-label="Open findings" summary="Most open findings are low severity."></cf-bar-chart><cf-scatter-plot data-inner="projects" label="Open findings and monthly spend by project" size="sm" x-label="Monthly spend" x-format="currency" y-label="Open findings" name-label="Project" summary="Projects with more spend tend to have more open findings."></cf-scatter-plot></div>`,innerSettings:{findings:{data:[{label:`Critical`,value:3},{label:`High`,value:14},{label:`Medium`,value:41},{label:`Low`,value:67}]},projects:{data:[{id:`Storefront`,label:`Storefront`,x:5200,y:14,group:`live`},{id:`Booking`,label:`Booking`,x:3100,y:9,group:`live`},{id:`Records`,label:`Records`,x:6400,y:21,group:`live`},{id:`Billing`,label:`Billing`,x:7100,y:17,group:`live`},{id:`Search`,label:`Search`,x:1900,y:4,group:`live`},{id:`Mobile`,label:`Mobile`,x:4300,y:15,group:`live`}],groups:[{key:`live`,label:`Live projects`}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},R={name:`The markup for a chart that you draw yourself`,args:{innerHTML:`<div style="position: relative; inline-size: 25rem; max-inline-size: 100%"><svg viewBox="0 0 400 130" style="display: block; inline-size: 100%" role="img" aria-label="Bar chart of visits in four weeks"><rect x="20" y="76" width="44" height="44" style="fill: var(--cf-color-dataviz-categorical-1)"></rect><rect x="90" y="62" width="44" height="58" style="fill: var(--cf-color-dataviz-categorical-1)"></rect><rect x="160" y="49" width="44" height="71" style="fill: var(--cf-color-dataviz-categorical-1)"></rect><rect x="230" y="12" width="44" height="108" style="fill: var(--cf-color-dataviz-categorical-1)"></rect></svg><div class="cf-chart-tooltip" aria-hidden="true" style="inset-inline-start: 71%; inset-block-start: 0.5rem"><span class="cf-chart-tooltip__value">1,080</span><span class="cf-chart-tooltip__label"><span class="cf-chart-tooltip__key" style="background: var(--cf-color-text-inverse)"></span>Week 4</span></div></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},fn=[`Sample1`,`Sample2`,`Sample3`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  "name": "Line chart: point at a day, or press Tab and the arrow keys",
  "args": {
    "innerHTML": "<cf-line-chart data-inner=\\"spend\\" label=\\"Daily spend, October 2026\\" format=\\"currency\\" summary=\\"Billing spends more than Support every day.\\"></cf-line-chart>",
    "innerSettings": {
      "spend": {
        "series": [
          {
            "key": "billing",
            "label": "Billing"
          },
          {
            "key": "support",
            "label": "Support"
          }
        ],
        "data": [
          {
            "date": "2026-10-12",
            "values": {
              "billing": 2310,
              "support": 1870
            }
          },
          {
            "date": "2026-10-13",
            "values": {
              "billing": 2350,
              "support": 1820
            }
          },
          {
            "date": "2026-10-14",
            "values": {
              "billing": 2290,
              "support": 1910
            }
          },
          {
            "date": "2026-10-15",
            "values": {
              "billing": 2420,
              "support": 1890
            }
          },
          {
            "date": "2026-10-16",
            "values": {
              "billing": 2460,
              "support": 1960
            }
          },
          {
            "date": "2026-10-17",
            "values": {
              "billing": 2380,
              "support": 2010
            }
          },
          {
            "date": "2026-10-18",
            "values": {
              "billing": 2510,
              "support": 1950
            }
          },
          {
            "date": "2026-10-19",
            "values": {
              "billing": 2560,
              "support": 2040
            }
          },
          {
            "date": "2026-10-20",
            "values": {
              "billing": 2490,
              "support": 2090
            }
          },
          {
            "date": "2026-10-21",
            "values": {
              "billing": 2620,
              "support": 2056
            }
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
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  "name": "Bar chart and scatter plot: point at a bar or a point, or press Tab and the arrow keys",
  "args": {
    "innerHTML": "<div class=\\"cf-stack cf-stack--loose\\"><cf-bar-chart data-inner=\\"findings\\" label=\\"Open findings by severity\\" size=\\"sm\\" category-label=\\"Severity\\" value-label=\\"Open findings\\" summary=\\"Most open findings are low severity.\\"></cf-bar-chart><cf-scatter-plot data-inner=\\"projects\\" label=\\"Open findings and monthly spend by project\\" size=\\"sm\\" x-label=\\"Monthly spend\\" x-format=\\"currency\\" y-label=\\"Open findings\\" name-label=\\"Project\\" summary=\\"Projects with more spend tend to have more open findings.\\"></cf-scatter-plot></div>",
    "innerSettings": {
      "findings": {
        "data": [
          {
            "label": "Critical",
            "value": 3
          },
          {
            "label": "High",
            "value": 14
          },
          {
            "label": "Medium",
            "value": 41
          },
          {
            "label": "Low",
            "value": 67
          }
        ]
      },
      "projects": {
        "data": [
          {
            "id": "Storefront",
            "label": "Storefront",
            "x": 5200,
            "y": 14,
            "group": "live"
          },
          {
            "id": "Booking",
            "label": "Booking",
            "x": 3100,
            "y": 9,
            "group": "live"
          },
          {
            "id": "Records",
            "label": "Records",
            "x": 6400,
            "y": 21,
            "group": "live"
          },
          {
            "id": "Billing",
            "label": "Billing",
            "x": 7100,
            "y": 17,
            "group": "live"
          },
          {
            "id": "Search",
            "label": "Search",
            "x": 1900,
            "y": 4,
            "group": "live"
          },
          {
            "id": "Mobile",
            "label": "Mobile",
            "x": 4300,
            "y": 15,
            "group": "live"
          }
        ],
        "groups": [
          {
            "key": "live",
            "label": "Live projects"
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
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  "name": "The markup for a chart that you draw yourself",
  "args": {
    "innerHTML": "<div style=\\"position: relative; inline-size: 25rem; max-inline-size: 100%\\"><svg viewBox=\\"0 0 400 130\\" style=\\"display: block; inline-size: 100%\\" role=\\"img\\" aria-label=\\"Bar chart of visits in four weeks\\"><rect x=\\"20\\" y=\\"76\\" width=\\"44\\" height=\\"44\\" style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"></rect><rect x=\\"90\\" y=\\"62\\" width=\\"44\\" height=\\"58\\" style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"></rect><rect x=\\"160\\" y=\\"49\\" width=\\"44\\" height=\\"71\\" style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"></rect><rect x=\\"230\\" y=\\"12\\" width=\\"44\\" height=\\"108\\" style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"></rect></svg><div class=\\"cf-chart-tooltip\\" aria-hidden=\\"true\\" style=\\"inset-inline-start: 71%; inset-block-start: 0.5rem\\"><span class=\\"cf-chart-tooltip__value\\">1,080</span><span class=\\"cf-chart-tooltip__label\\"><span class=\\"cf-chart-tooltip__key\\" style=\\"background: var(--cf-color-text-inverse)\\"></span>Week 4</span></div></div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...R.parameters?.docs?.source}}}})))()}var mn=t({Sample1:()=>z,Sample2:()=>B,Sample3:()=>V,__namedExportsOrder:()=>gn,default:()=>hn}),hn,z,B,V,gn;function _n(){return(_n=e((()=>{n(),hn={render:r,title:`Components/Data visualization/Chart with table fallback`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A chart with table fallback puts a sentence and a data table under a chart, so that a reader who cannot see the chart gets the same facts. The charts of the library have both built in, so with them there is nothing to add. Use these classes for a chart from elsewhere: a picture, or a drawing of another chart library.

\`.cf-chart-with-table-fallback\``}},confection:{guidance:`## When to use

- A chart that is a picture, such as an image from a report.
- A chart that another chart library draws.

### With a chart of the library

There is nothing to add. Set \`summary\` to the sentence. The chart makes the table and writes its values in the \`format\` of the chart.

### With a chart from elsewhere

1. Put the picture or the drawing in \`cf-chart-with-table-fallback__chart\`. Give it a text alternative that names the chart.
2. Write what the data shows in \`cf-chart-with-table-fallback__summary\`.
3. Put the numbers in a table inside \`cf-chart-with-table-fallback__table\`, in the \`details\` element of the sample.
4. When the chart can take the pointer, give it a tooltip with [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs).

## When not to use

- A chart of the library. It already has the sentence, as its \`summary\` setting, and the table, which it makes from its data.
- A sparkline that sits beside the number it shows. It is decorative, and the number is the text alternative.
- A chart that is only decoration and states no data. Remove it.

## Content rules

1. The summary states a finding: "Ridgeline Outfitters spent the most in October 2026, $73,910." It does not describe the chart type.
2. The toggle says "Show the data as a table". It does not change when the table is open.
3. The table caption is the name of the chart.
4. Column headers name the measure and the unit: "Spend, October 2026".
5. A value with no data shows "No data".
6. Dates in a table are written in full: "October 12, 2026".

## Accessibility

- 1.1.1 Non-text content: the summary and the table are the text alternative of the chart.
- 1.3.1 Info and relationships: the table uses \`th\` with \`scope\` for column and row headers, and a \`caption\`.
- 1.4.1 Use of color: each series has a name that is not its color.
- 2.1.1 Keyboard: the toggle works with the keyboard alone.
- 2.4.7 Focus visible: the toggle shows the focus ring.
- 1.4.10 Reflow: the table scrolls inside its own region at 320 CSS pixels.
- ARIA pattern: None. The toggle is a native \`details\` element.

## Related items

- [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs), [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs), [\`scatter-plot\`](?path=/docs/components-data-visualization-scatter-plot--docs): three of the charts that have both built in.
- [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs): the value of one mark, for a chart that you draw yourself.
- [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs): the table.
- [\`chart-card\`](?path=/docs/components-data-visualization-chart-card--docs): the card around a chart that applies the component.`,components:{},events:[]}}},z={name:`A chart of the library has the sentence and the table built in`,args:{innerHTML:`<cf-bar-chart data-inner="findings" label="Open findings by severity" size="sm" category-label="Severity" value-label="Open findings" summary="Most open findings are low severity."></cf-bar-chart>`,innerSettings:{findings:{data:[{label:`Critical`,value:3},{label:`High`,value:14},{label:`Medium`,value:41},{label:`Low`,value:67}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},B={name:`A chart from elsewhere, with the table closed`,args:{innerHTML:`<figure class="cf-chart-with-table-fallback"><div class="cf-chart-with-table-fallback__chart"><svg viewBox="0 0 480 160" style="inline-size: 100%; block-size: 100%" role="img" aria-label="Line chart of daily spend"><polyline points="30,60 210,48 390,22" style="fill: none; stroke: var(--cf-color-dataviz-categorical-1); stroke-width: 2"></polyline><text x="398" y="26" style="fill: var(--cf-color-text-secondary); font-size: 11px">Billing</text><polyline points="30,122 210,116 390,87" style="fill: none; stroke: var(--cf-color-dataviz-categorical-2); stroke-width: 2"></polyline><text x="398" y="91" style="fill: var(--cf-color-text-secondary); font-size: 11px">Support</text><line x1="20" y1="132" x2="460" y2="132" style="stroke: var(--cf-color-border-strong)"></line></svg></div><figcaption class="cf-chart-with-table-fallback__summary">Billing stayed the highest, at $2,480 on October 30.</figcaption><details><summary class="cf-chart-with-table-fallback__toggle">Show the data as a table</summary><div class="cf-chart-with-table-fallback__table"><table class="cf-table cf-table--compact"><thead class="cf-table__head"><tr class="cf-table__row"><th scope="col" class="cf-table__header-cell">Date</th><th scope="col" class="cf-table__header-cell">Billing</th><th scope="col" class="cf-table__header-cell">Support</th></tr></thead><tbody class="cf-table__body"><tr class="cf-table__row"><td class="cf-table__cell">Oct 1</td><td class="cf-table__cell">$2,230</td><td class="cf-table__cell">$1,830</td></tr><tr class="cf-table__row"><td class="cf-table__cell">Oct 15</td><td class="cf-table__cell">$2,310</td><td class="cf-table__cell">$1,870</td></tr><tr class="cf-table__row"><td class="cf-table__cell">Oct 30</td><td class="cf-table__cell">$2,480</td><td class="cf-table__cell">$2,056</td></tr></tbody></table></div></details></figure>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},V={name:`A chart from elsewhere, with the table open`,args:{innerHTML:`<figure class="cf-chart-with-table-fallback"><div class="cf-chart-with-table-fallback__chart"><svg viewBox="0 0 480 160" style="inline-size: 100%; block-size: 100%" role="img" aria-label="Bar chart of spend by team"><rect x="45" y="47" width="60" height="85" style="fill: var(--cf-color-dataviz-categorical-1)"></rect><text x="75" y="150" text-anchor="middle" style="fill: var(--cf-color-text-secondary); font-size: 11px">Records team</text><rect x="155" y="68" width="60" height="64" style="fill: var(--cf-color-dataviz-categorical-1)"></rect><text x="185" y="150" text-anchor="middle" style="fill: var(--cf-color-text-secondary); font-size: 11px">Storefront</text><rect x="265" y="24" width="60" height="108" style="fill: var(--cf-color-dataviz-categorical-1)"></rect><text x="295" y="150" text-anchor="middle" style="fill: var(--cf-color-text-secondary); font-size: 11px">Billing</text><rect x="375" y="88" width="60" height="44" style="fill: var(--cf-color-dataviz-categorical-1)"></rect><text x="405" y="150" text-anchor="middle" style="fill: var(--cf-color-text-secondary); font-size: 11px">Support</text><line x1="20" y1="132" x2="460" y2="132" style="stroke: var(--cf-color-border-strong)"></line></svg></div><figcaption class="cf-chart-with-table-fallback__summary">Billing spent the most in October 2026, $73,910.</figcaption><details open><summary class="cf-chart-with-table-fallback__toggle">Show the data as a table</summary><div class="cf-chart-with-table-fallback__table"><table class="cf-table cf-table--compact"><thead class="cf-table__head"><tr class="cf-table__row"><th scope="col" class="cf-table__header-cell">Team</th><th scope="col" class="cf-table__header-cell">Spend</th></tr></thead><tbody class="cf-table__body"><tr class="cf-table__row"><td class="cf-table__cell">Records team</td><td class="cf-table__cell">$58,280</td></tr><tr class="cf-table__row"><td class="cf-table__cell">Storefront</td><td class="cf-table__cell">$43,490</td></tr><tr class="cf-table__row"><td class="cf-table__cell">Billing</td><td class="cf-table__cell">$73,910</td></tr><tr class="cf-table__row"><td class="cf-table__cell">Support</td><td class="cf-table__cell">$29,890</td></tr></tbody></table></div></details></figure>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},gn=[`Sample1`,`Sample2`,`Sample3`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  "name": "A chart of the library has the sentence and the table built in",
  "args": {
    "innerHTML": "<cf-bar-chart data-inner=\\"findings\\" label=\\"Open findings by severity\\" size=\\"sm\\" category-label=\\"Severity\\" value-label=\\"Open findings\\" summary=\\"Most open findings are low severity.\\"></cf-bar-chart>",
    "innerSettings": {
      "findings": {
        "data": [
          {
            "label": "Critical",
            "value": 3
          },
          {
            "label": "High",
            "value": 14
          },
          {
            "label": "Medium",
            "value": 41
          },
          {
            "label": "Low",
            "value": 67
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
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  "name": "A chart from elsewhere, with the table closed",
  "args": {
    "innerHTML": "<figure class=\\"cf-chart-with-table-fallback\\"><div class=\\"cf-chart-with-table-fallback__chart\\"><svg viewBox=\\"0 0 480 160\\" style=\\"inline-size: 100%; block-size: 100%\\" role=\\"img\\" aria-label=\\"Line chart of daily spend\\"><polyline points=\\"30,60 210,48 390,22\\" style=\\"fill: none; stroke: var(--cf-color-dataviz-categorical-1); stroke-width: 2\\"></polyline><text x=\\"398\\" y=\\"26\\" style=\\"fill: var(--cf-color-text-secondary); font-size: 11px\\">Billing</text><polyline points=\\"30,122 210,116 390,87\\" style=\\"fill: none; stroke: var(--cf-color-dataviz-categorical-2); stroke-width: 2\\"></polyline><text x=\\"398\\" y=\\"91\\" style=\\"fill: var(--cf-color-text-secondary); font-size: 11px\\">Support</text><line x1=\\"20\\" y1=\\"132\\" x2=\\"460\\" y2=\\"132\\" style=\\"stroke: var(--cf-color-border-strong)\\"></line></svg></div><figcaption class=\\"cf-chart-with-table-fallback__summary\\">Billing stayed the highest, at $2,480 on October 30.</figcaption><details><summary class=\\"cf-chart-with-table-fallback__toggle\\">Show the data as a table</summary><div class=\\"cf-chart-with-table-fallback__table\\"><table class=\\"cf-table cf-table--compact\\"><thead class=\\"cf-table__head\\"><tr class=\\"cf-table__row\\"><th scope=\\"col\\" class=\\"cf-table__header-cell\\">Date</th><th scope=\\"col\\" class=\\"cf-table__header-cell\\">Billing</th><th scope=\\"col\\" class=\\"cf-table__header-cell\\">Support</th></tr></thead><tbody class=\\"cf-table__body\\"><tr class=\\"cf-table__row\\"><td class=\\"cf-table__cell\\">Oct 1</td><td class=\\"cf-table__cell\\">$2,230</td><td class=\\"cf-table__cell\\">$1,830</td></tr><tr class=\\"cf-table__row\\"><td class=\\"cf-table__cell\\">Oct 15</td><td class=\\"cf-table__cell\\">$2,310</td><td class=\\"cf-table__cell\\">$1,870</td></tr><tr class=\\"cf-table__row\\"><td class=\\"cf-table__cell\\">Oct 30</td><td class=\\"cf-table__cell\\">$2,480</td><td class=\\"cf-table__cell\\">$2,056</td></tr></tbody></table></div></details></figure>"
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
  "name": "A chart from elsewhere, with the table open",
  "args": {
    "innerHTML": "<figure class=\\"cf-chart-with-table-fallback\\"><div class=\\"cf-chart-with-table-fallback__chart\\"><svg viewBox=\\"0 0 480 160\\" style=\\"inline-size: 100%; block-size: 100%\\" role=\\"img\\" aria-label=\\"Bar chart of spend by team\\"><rect x=\\"45\\" y=\\"47\\" width=\\"60\\" height=\\"85\\" style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"></rect><text x=\\"75\\" y=\\"150\\" text-anchor=\\"middle\\" style=\\"fill: var(--cf-color-text-secondary); font-size: 11px\\">Records team</text><rect x=\\"155\\" y=\\"68\\" width=\\"60\\" height=\\"64\\" style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"></rect><text x=\\"185\\" y=\\"150\\" text-anchor=\\"middle\\" style=\\"fill: var(--cf-color-text-secondary); font-size: 11px\\">Storefront</text><rect x=\\"265\\" y=\\"24\\" width=\\"60\\" height=\\"108\\" style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"></rect><text x=\\"295\\" y=\\"150\\" text-anchor=\\"middle\\" style=\\"fill: var(--cf-color-text-secondary); font-size: 11px\\">Billing</text><rect x=\\"375\\" y=\\"88\\" width=\\"60\\" height=\\"44\\" style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"></rect><text x=\\"405\\" y=\\"150\\" text-anchor=\\"middle\\" style=\\"fill: var(--cf-color-text-secondary); font-size: 11px\\">Support</text><line x1=\\"20\\" y1=\\"132\\" x2=\\"460\\" y2=\\"132\\" style=\\"stroke: var(--cf-color-border-strong)\\"></line></svg></div><figcaption class=\\"cf-chart-with-table-fallback__summary\\">Billing spent the most in October 2026, $73,910.</figcaption><details open><summary class=\\"cf-chart-with-table-fallback__toggle\\">Show the data as a table</summary><div class=\\"cf-chart-with-table-fallback__table\\"><table class=\\"cf-table cf-table--compact\\"><thead class=\\"cf-table__head\\"><tr class=\\"cf-table__row\\"><th scope=\\"col\\" class=\\"cf-table__header-cell\\">Team</th><th scope=\\"col\\" class=\\"cf-table__header-cell\\">Spend</th></tr></thead><tbody class=\\"cf-table__body\\"><tr class=\\"cf-table__row\\"><td class=\\"cf-table__cell\\">Records team</td><td class=\\"cf-table__cell\\">$58,280</td></tr><tr class=\\"cf-table__row\\"><td class=\\"cf-table__cell\\">Storefront</td><td class=\\"cf-table__cell\\">$43,490</td></tr><tr class=\\"cf-table__row\\"><td class=\\"cf-table__cell\\">Billing</td><td class=\\"cf-table__cell\\">$73,910</td></tr><tr class=\\"cf-table__row\\"><td class=\\"cf-table__cell\\">Support</td><td class=\\"cf-table__cell\\">$29,890</td></tr></tbody></table></div></details></figure>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...V.parameters?.docs?.source}}}})))()}var er=t({Sample1:()=>H,Sample2:()=>U,Sample3:()=>W,__namedExportsOrder:()=>nr,default:()=>tr}),tr,H,U,W,nr;function rr(){return(rr=e((()=>{n(),tr={render:r,title:`Components/Data visualization/Choropleth map`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:'The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-choropleth-map event cf-point-focus":{name:`cf-point-focus`,description:`When a state becomes the active reading, by pointer or keyboard. detail: { index, state, value }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; state: string; value: number | null | undefined; }`}}},"cf-choropleth-map method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:'A tile map of the 50 US states: one equal square tile for each state, placed on a grid that approximates its position, and colored by value on a sequential scale. `data` is \\[{ state, value }] with the state\'s full name. A state with no entry or a `null` value shows as "No data". It is not a boundary map.\n\n`<cf-choropleth-map>`'}},confection:{guidance:`## When to use

- Show how one value varies across the US states, such as orders for each 1,000 shoppers.
- Find which parts of the country have high or low values. Every state has the same size, so a small state is as visible as a large one.
- Show data for some states only. States with no value show as "No data".

## When not to use

- Comparing exact values or ranking states: use [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs) or [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs). The map shows 2 to 6 classes.
- A map of the true shape or size of states. The tile map approximates position and does not show state size or shape.
- Places other than the 50 states, such as cities, countries, the District of Columbia, US territories, or accounts.
- Change over time: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs), or show 1 map for each period.
- A geographic outline (boundary) version. It needs authoritative state boundary data from a map data provider and is not part of this release.
- A value that has no meaning for a place, such as account spend.

## Content rules

1. The title of the chart or the \`label\` states what is mapped, the unit, and the period: "Orders for each 1,000 shoppers, 2026".
2. The \`summary\` is one sentence with a figure: "Orders per 1,000 shoppers were highest in New York, at 26.4."
3. Say in the title or the summary when states have no data, and why if it is known.
4. Use the same number format in the legend, the tile values, the tooltip, and the table.
5. The map is a grid of equal tiles. Do not describe a tile as the size or shape of a state.
6. Use the same class edges in maps that are compared, by setting the same data range.

## Accessibility

- 1.1.1 Non-text content: the plot is \`aria-hidden\`. The \`summary\` states the finding, and the data table holds every state and its value.
- 1.3.1 Info and relationships: the chart is a \`figure\`. The plot is a labelled group that is described by the summary.
- 1.4.1 Use of color: each tile has its abbreviation, the legend names each class range, and "No data" tiles have a dashed outline as well as a fill. The tooltip and the table state every value.
- 1.4.3 Contrast (minimum): the label on each tile has at least 4.5:1 contrast with its fill in both modes.
- 1.4.11 Non-text contrast: the darkest and lightest classes have at least 3:1 contrast with the surface or are separated from it by the tile outline.
- 2.1.1 Keyboard: every state can be read with the arrow keys.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): the table disclosure is at least 24 px tall.
- 4.1.3 Status messages: the live region announces each state reading.
- ARIA pattern: None. The plot is a \`group\` with a name, and the live region announces readings.

## Related items

- [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs): comparing exact values.
- [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs): ranking states.
- [\`heatmap\`](?path=/docs/components-data-visualization-heatmap--docs): a value for each pair of categories.
- [\`chart-card\`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds the chart, its title, takeaway, and freshness line.
- [\`chart-with-table-fallback\`](?path=/docs/components-data-visualization-chart-with-table-fallback--docs): the rules for the summary and the data table.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs), [\`legend\`](?path=/docs/components-data-display-legend--docs): the parts it reuses.`,components:{"cf-choropleth-map":{attributes:{format:`format`,hideTable:`hide-table`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`,valueLabel:`value-label`},defaults:{data:[],format:`number`,hideTable:!1,label:``,size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},H={name:`Cases per 1,000 residents`,args:{data:[{state:`Alabama`,value:24.8},{state:`Alaska`,value:16.7},{state:`Arizona`,value:18.6},{state:`Arkansas`,value:20.5},{state:`California`,value:9.2},{state:`Colorado`,value:14.2},{state:`Connecticut`,value:7.9},{state:`Delaware`,value:7.9},{state:`Florida`,value:17.9},{state:`Georgia`,value:14.8},{state:`Hawaii`,value:24.8},{state:`Idaho`,value:16.7},{state:`Illinois`,value:10.4},{state:`Indiana`,value:20.5},{state:`Iowa`,value:20.5},{state:`Kansas`,value:9.2},{state:`Kentucky`,value:16.1},{state:`Louisiana`,value:17.9},{state:`Maine`,value:12.9},{state:`Maryland`,value:24.8},{state:`Massachusetts`,value:10.4},{state:`Michigan`,value:18.6},{state:`Minnesota`,value:20.5},{state:`Mississippi`,value:9.2},{state:`Missouri`,value:9.2},{state:`Montana`,value:19.2},{state:`Nebraska`,value:21.1},{state:`Nevada`,value:7.9},{state:`New Hampshire`,value:21.7},{state:`New Jersey`,value:21.7},{state:`New Mexico`,value:18.6},{state:`New York`,value:23.6},{state:`North Carolina`,value:14.2},{state:`North Dakota`,value:19.2},{state:`Ohio`,value:12.3},{state:`Oklahoma`,value:11},{state:`Oregon`,value:16.1},{state:`Pennsylvania`,value:24.8},{state:`Rhode Island`,value:21.7},{state:`South Carolina`,value:10.4},{state:`South Dakota`,value:15.4},{state:`Tennessee`,value:15.4},{state:`Texas`,value:10.4},{state:`Utah`,value:20.5},{state:`Vermont`,value:14.2},{state:`Virginia`,value:16.1},{state:`Washington`,value:23},{state:`West Virginia`,value:16.7},{state:`Wisconsin`,value:11.7},{state:`Wyoming`,value:16.7}],format:`number`,hideTable:!1,label:`Cases per 1,000 residents by state, September 2026`,size:`md`,skeletonActive:!1,summary:`Case rates vary widely between states.`,unit:``,valueLabel:`Cases per 1,000 residents`,innerHTML:``},parameters:{confection:{tag:`cf-choropleth-map`}}},U={name:`Percent of cases open`,args:{data:[{state:`Alabama`,value:5.4},{state:`Alaska`,value:2.8},{state:`Arizona`,value:3.4},{state:`Arkansas`,value:4},{state:`California`,value:6.2},{state:`Colorado`,value:2},{state:`Connecticut`,value:5.8},{state:`Delaware`,value:5.8},{state:`Florida`,value:3.2},{state:`Georgia`,value:2.2},{state:`Hawaii`,value:5.4},{state:`Idaho`,value:2.8},{state:`Illinois`,value:6.6},{state:`Indiana`,value:4},{state:`Iowa`,value:4},{state:`Kansas`,value:6.2},{state:`Kentucky`,value:2.6},{state:`Louisiana`,value:3.2},{state:`Maine`,value:1.6},{state:`Maryland`,value:5.4},{state:`Massachusetts`,value:6.6},{state:`Michigan`,value:3.4},{state:`Minnesota`,value:4},{state:`Mississippi`,value:6.2},{state:`Missouri`,value:6.2},{state:`Montana`,value:3.6},{state:`Nebraska`,value:4.2},{state:`Nevada`,value:5.8},{state:`New Hampshire`,value:4.4},{state:`New Jersey`,value:4.4},{state:`New Mexico`,value:3.4},{state:`New York`,value:5},{state:`North Carolina`,value:2},{state:`North Dakota`,value:3.6},{state:`Ohio`,value:1.4},{state:`Oklahoma`,value:6.8},{state:`Oregon`,value:2.6},{state:`Pennsylvania`,value:5.4},{state:`Rhode Island`,value:4.4},{state:`South Carolina`,value:6.6},{state:`South Dakota`,value:2.4},{state:`Tennessee`,value:2.4},{state:`Texas`,value:6.6},{state:`Utah`,value:4},{state:`Vermont`,value:2},{state:`Virginia`,value:2.6},{state:`Washington`,value:4.8},{state:`West Virginia`,value:2.8},{state:`Wisconsin`,value:1.2},{state:`Wyoming`,value:2.8}],format:`percent`,hideTable:!1,label:`Share of cases open longer than 30 days by state, September 2026`,size:`md`,skeletonActive:!1,summary:`The share of older cases is below 8% in every state.`,unit:``,valueLabel:`Cases open longer than 30 days`,innerHTML:``},parameters:{confection:{tag:`cf-choropleth-map`}}},W={name:`States missing data`,args:{data:[{state:`Alabama`,value:24.8},{state:`Arizona`,value:18.6},{state:`Arkansas`,value:20.5},{state:`California`,value:9.2},{state:`Colorado`,value:14.2},{state:`Connecticut`,value:7.9},{state:`Delaware`,value:7.9},{state:`Florida`,value:17.9},{state:`Georgia`,value:14.8},{state:`Idaho`,value:16.7},{state:`Illinois`,value:10.4},{state:`Indiana`,value:20.5},{state:`Iowa`,value:20.5},{state:`Kansas`,value:9.2},{state:`Kentucky`,value:16.1},{state:`Louisiana`,value:17.9},{state:`Maryland`,value:24.8},{state:`Massachusetts`,value:10.4},{state:`Michigan`,value:18.6},{state:`Minnesota`,value:20.5},{state:`Mississippi`,value:9.2},{state:`Missouri`,value:9.2},{state:`Nebraska`,value:21.1},{state:`Nevada`,value:7.9},{state:`New Hampshire`,value:21.7},{state:`New Jersey`,value:21.7},{state:`New Mexico`,value:18.6},{state:`New York`,value:23.6},{state:`North Carolina`,value:14.2},{state:`North Dakota`,value:19.2},{state:`Ohio`,value:12.3},{state:`Oklahoma`,value:11},{state:`Oregon`,value:16.1},{state:`Pennsylvania`,value:24.8},{state:`Rhode Island`,value:21.7},{state:`South Carolina`,value:10.4},{state:`South Dakota`,value:15.4},{state:`Tennessee`,value:15.4},{state:`Texas`,value:10.4},{state:`Utah`,value:20.5},{state:`Virginia`,value:16.1},{state:`Washington`,value:23},{state:`West Virginia`,value:16.7},{state:`Wisconsin`,value:11.7}],format:`number`,hideTable:!1,label:`Cases per 1,000 residents by state, September 2026`,size:`md`,skeletonActive:!1,summary:`6 states reported no data for September 2026.`,unit:``,valueLabel:`Cases per 1,000 residents`,innerHTML:``},parameters:{confection:{tag:`cf-choropleth-map`}}},nr=[`Sample1`,`Sample2`,`Sample3`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "Cases per 1,000 residents",
  "args": {
    "data": [
      {
        "state": "Alabama",
        "value": 24.8
      },
      {
        "state": "Alaska",
        "value": 16.7
      },
      {
        "state": "Arizona",
        "value": 18.6
      },
      {
        "state": "Arkansas",
        "value": 20.5
      },
      {
        "state": "California",
        "value": 9.2
      },
      {
        "state": "Colorado",
        "value": 14.2
      },
      {
        "state": "Connecticut",
        "value": 7.9
      },
      {
        "state": "Delaware",
        "value": 7.9
      },
      {
        "state": "Florida",
        "value": 17.9
      },
      {
        "state": "Georgia",
        "value": 14.8
      },
      {
        "state": "Hawaii",
        "value": 24.8
      },
      {
        "state": "Idaho",
        "value": 16.7
      },
      {
        "state": "Illinois",
        "value": 10.4
      },
      {
        "state": "Indiana",
        "value": 20.5
      },
      {
        "state": "Iowa",
        "value": 20.5
      },
      {
        "state": "Kansas",
        "value": 9.2
      },
      {
        "state": "Kentucky",
        "value": 16.1
      },
      {
        "state": "Louisiana",
        "value": 17.9
      },
      {
        "state": "Maine",
        "value": 12.9
      },
      {
        "state": "Maryland",
        "value": 24.8
      },
      {
        "state": "Massachusetts",
        "value": 10.4
      },
      {
        "state": "Michigan",
        "value": 18.6
      },
      {
        "state": "Minnesota",
        "value": 20.5
      },
      {
        "state": "Mississippi",
        "value": 9.2
      },
      {
        "state": "Missouri",
        "value": 9.2
      },
      {
        "state": "Montana",
        "value": 19.2
      },
      {
        "state": "Nebraska",
        "value": 21.1
      },
      {
        "state": "Nevada",
        "value": 7.9
      },
      {
        "state": "New Hampshire",
        "value": 21.7
      },
      {
        "state": "New Jersey",
        "value": 21.7
      },
      {
        "state": "New Mexico",
        "value": 18.6
      },
      {
        "state": "New York",
        "value": 23.6
      },
      {
        "state": "North Carolina",
        "value": 14.2
      },
      {
        "state": "North Dakota",
        "value": 19.2
      },
      {
        "state": "Ohio",
        "value": 12.3
      },
      {
        "state": "Oklahoma",
        "value": 11
      },
      {
        "state": "Oregon",
        "value": 16.1
      },
      {
        "state": "Pennsylvania",
        "value": 24.8
      },
      {
        "state": "Rhode Island",
        "value": 21.7
      },
      {
        "state": "South Carolina",
        "value": 10.4
      },
      {
        "state": "South Dakota",
        "value": 15.4
      },
      {
        "state": "Tennessee",
        "value": 15.4
      },
      {
        "state": "Texas",
        "value": 10.4
      },
      {
        "state": "Utah",
        "value": 20.5
      },
      {
        "state": "Vermont",
        "value": 14.2
      },
      {
        "state": "Virginia",
        "value": 16.1
      },
      {
        "state": "Washington",
        "value": 23
      },
      {
        "state": "West Virginia",
        "value": 16.7
      },
      {
        "state": "Wisconsin",
        "value": 11.7
      },
      {
        "state": "Wyoming",
        "value": 16.7
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Cases per 1,000 residents by state, September 2026",
    "size": "md",
    "skeletonActive": false,
    "summary": "Case rates vary widely between states.",
    "unit": "",
    "valueLabel": "Cases per 1,000 residents",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-choropleth-map"
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "Percent of cases open",
  "args": {
    "data": [
      {
        "state": "Alabama",
        "value": 5.4
      },
      {
        "state": "Alaska",
        "value": 2.8
      },
      {
        "state": "Arizona",
        "value": 3.4
      },
      {
        "state": "Arkansas",
        "value": 4
      },
      {
        "state": "California",
        "value": 6.2
      },
      {
        "state": "Colorado",
        "value": 2
      },
      {
        "state": "Connecticut",
        "value": 5.8
      },
      {
        "state": "Delaware",
        "value": 5.8
      },
      {
        "state": "Florida",
        "value": 3.2
      },
      {
        "state": "Georgia",
        "value": 2.2
      },
      {
        "state": "Hawaii",
        "value": 5.4
      },
      {
        "state": "Idaho",
        "value": 2.8
      },
      {
        "state": "Illinois",
        "value": 6.6
      },
      {
        "state": "Indiana",
        "value": 4
      },
      {
        "state": "Iowa",
        "value": 4
      },
      {
        "state": "Kansas",
        "value": 6.2
      },
      {
        "state": "Kentucky",
        "value": 2.6
      },
      {
        "state": "Louisiana",
        "value": 3.2
      },
      {
        "state": "Maine",
        "value": 1.6
      },
      {
        "state": "Maryland",
        "value": 5.4
      },
      {
        "state": "Massachusetts",
        "value": 6.6
      },
      {
        "state": "Michigan",
        "value": 3.4
      },
      {
        "state": "Minnesota",
        "value": 4
      },
      {
        "state": "Mississippi",
        "value": 6.2
      },
      {
        "state": "Missouri",
        "value": 6.2
      },
      {
        "state": "Montana",
        "value": 3.6
      },
      {
        "state": "Nebraska",
        "value": 4.2
      },
      {
        "state": "Nevada",
        "value": 5.8
      },
      {
        "state": "New Hampshire",
        "value": 4.4
      },
      {
        "state": "New Jersey",
        "value": 4.4
      },
      {
        "state": "New Mexico",
        "value": 3.4
      },
      {
        "state": "New York",
        "value": 5
      },
      {
        "state": "North Carolina",
        "value": 2
      },
      {
        "state": "North Dakota",
        "value": 3.6
      },
      {
        "state": "Ohio",
        "value": 1.4
      },
      {
        "state": "Oklahoma",
        "value": 6.8
      },
      {
        "state": "Oregon",
        "value": 2.6
      },
      {
        "state": "Pennsylvania",
        "value": 5.4
      },
      {
        "state": "Rhode Island",
        "value": 4.4
      },
      {
        "state": "South Carolina",
        "value": 6.6
      },
      {
        "state": "South Dakota",
        "value": 2.4
      },
      {
        "state": "Tennessee",
        "value": 2.4
      },
      {
        "state": "Texas",
        "value": 6.6
      },
      {
        "state": "Utah",
        "value": 4
      },
      {
        "state": "Vermont",
        "value": 2
      },
      {
        "state": "Virginia",
        "value": 2.6
      },
      {
        "state": "Washington",
        "value": 4.8
      },
      {
        "state": "West Virginia",
        "value": 2.8
      },
      {
        "state": "Wisconsin",
        "value": 1.2
      },
      {
        "state": "Wyoming",
        "value": 2.8
      }
    ],
    "format": "percent",
    "hideTable": false,
    "label": "Share of cases open longer than 30 days by state, September 2026",
    "size": "md",
    "skeletonActive": false,
    "summary": "The share of older cases is below 8% in every state.",
    "unit": "",
    "valueLabel": "Cases open longer than 30 days",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-choropleth-map"
    }
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  "name": "States missing data",
  "args": {
    "data": [
      {
        "state": "Alabama",
        "value": 24.8
      },
      {
        "state": "Arizona",
        "value": 18.6
      },
      {
        "state": "Arkansas",
        "value": 20.5
      },
      {
        "state": "California",
        "value": 9.2
      },
      {
        "state": "Colorado",
        "value": 14.2
      },
      {
        "state": "Connecticut",
        "value": 7.9
      },
      {
        "state": "Delaware",
        "value": 7.9
      },
      {
        "state": "Florida",
        "value": 17.9
      },
      {
        "state": "Georgia",
        "value": 14.8
      },
      {
        "state": "Idaho",
        "value": 16.7
      },
      {
        "state": "Illinois",
        "value": 10.4
      },
      {
        "state": "Indiana",
        "value": 20.5
      },
      {
        "state": "Iowa",
        "value": 20.5
      },
      {
        "state": "Kansas",
        "value": 9.2
      },
      {
        "state": "Kentucky",
        "value": 16.1
      },
      {
        "state": "Louisiana",
        "value": 17.9
      },
      {
        "state": "Maryland",
        "value": 24.8
      },
      {
        "state": "Massachusetts",
        "value": 10.4
      },
      {
        "state": "Michigan",
        "value": 18.6
      },
      {
        "state": "Minnesota",
        "value": 20.5
      },
      {
        "state": "Mississippi",
        "value": 9.2
      },
      {
        "state": "Missouri",
        "value": 9.2
      },
      {
        "state": "Nebraska",
        "value": 21.1
      },
      {
        "state": "Nevada",
        "value": 7.9
      },
      {
        "state": "New Hampshire",
        "value": 21.7
      },
      {
        "state": "New Jersey",
        "value": 21.7
      },
      {
        "state": "New Mexico",
        "value": 18.6
      },
      {
        "state": "New York",
        "value": 23.6
      },
      {
        "state": "North Carolina",
        "value": 14.2
      },
      {
        "state": "North Dakota",
        "value": 19.2
      },
      {
        "state": "Ohio",
        "value": 12.3
      },
      {
        "state": "Oklahoma",
        "value": 11
      },
      {
        "state": "Oregon",
        "value": 16.1
      },
      {
        "state": "Pennsylvania",
        "value": 24.8
      },
      {
        "state": "Rhode Island",
        "value": 21.7
      },
      {
        "state": "South Carolina",
        "value": 10.4
      },
      {
        "state": "South Dakota",
        "value": 15.4
      },
      {
        "state": "Tennessee",
        "value": 15.4
      },
      {
        "state": "Texas",
        "value": 10.4
      },
      {
        "state": "Utah",
        "value": 20.5
      },
      {
        "state": "Virginia",
        "value": 16.1
      },
      {
        "state": "Washington",
        "value": 23
      },
      {
        "state": "West Virginia",
        "value": 16.7
      },
      {
        "state": "Wisconsin",
        "value": 11.7
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Cases per 1,000 residents by state, September 2026",
    "size": "md",
    "skeletonActive": false,
    "summary": "6 states reported no data for September 2026.",
    "unit": "",
    "valueLabel": "Cases per 1,000 residents",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-choropleth-map"
    }
  }
}`,...W.parameters?.docs?.source}}}})))()}var ir=t({Sample1:()=>G,Sample2:()=>K,Sample3:()=>q,__namedExportsOrder:()=>or,default:()=>ar}),ar,G,K,q,or;function sr(){return(sr=e((()=>{n(),ar={render:r,title:`Components/Data visualization/Column chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},annotations:{control:`object`,name:`annotations`,description:`Notes to place on the chart, each at a data point.`,table:{category:`Settings`,type:{summary:`CategoryNote[]`,detail:`export interface CategoryNote {
  label: string;
  series?: string;
  text: string;
}`},defaultValue:{summary:`[]`}}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the category column in the table of the data. Without it, the text `date` of the language of the page: "Date" in English.',table:{category:`Settings`,type:{summary:`string`}}},color:{control:`number`,name:`color`,description:`The categorical color of the columns, from 1 to 8.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},references:{control:`object`,name:`references`,description:`Reference lines to draw across the chart, each with a value and a label.`,table:{category:`Settings`,type:{summary:`ChartReference[]`,detail:`export interface ChartReference {
  value: number;
  label: string;
  variant?: 'target' | 'threshold' | 'today';
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:'The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-column-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a column becomes the active reading, by pointer or keyboard. detail: { index, label, value }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; label: string; value: number | null | undefined; }`}}},"cf-column-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A chart that shows one value for each date or period as vertical columns. It holds many columns, such as 30 days. `references` is \\[{ value, label, variant }] and draws a reference line for each. `annotations` is \\[{ label, text }] and labels the column whose data label equals `label`.\n\n`<cf-column-chart>`"}},confection:{guidance:`## When to use

- Show a value for each day of a month, such as daily service spend for October 2026.
- Show a count for each week or month, such as findings closed per week.
- Find the highest day, the pattern of weekends, or a spike. The highest column carries its value.

## When not to use

- The categories are accounts or other names with no order: use [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs) or [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs).
- The reader needs the trend and not each period: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs).
- Each column splits into parts: use [\`stacked-column-chart\`](?path=/docs/components-data-visualization-stacked-column-chart--docs).
- There are fewer than 5 periods: use [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs).
- The chart sits in a table row or a card header with no axis: use [\`sparkline\`](?path=/docs/components-data-visualization-sparkline--docs).

## Content rules

1. Name the chart for what it measures and for which period: "Daily service spend, October 2026".
2. Write the summary as one sentence that states the finding, such as the highest day and its cause.
3. Give dates as ISO dates (2026-10-01) so that the chart can write them in full in the tooltip and table. Give text labels only for periods that are not days, such as "Week of Oct 5".
4. Keep text labels under 12 characters so that the axis shows them often.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: the values are written as text (tooltip, reading, and table), and every series is named in text.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1. They use text tokens, never a series color.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and text keeps its size.
- 1.4.11 Non-text contrast: marks meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip, and it stays until the pointer leaves or focus moves. The tooltip repeats values that the arrow-key reading and the data table also give, and it does not take the pointer.
- 2.1.1 Keyboard: every value is reachable with the arrow keys, and the data table opens with Enter or Space.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs): values by named category.
- [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs): the trend over time.
- [\`sparkline\`](?path=/docs/components-data-visualization-sparkline--docs): a trend with no axis, in a small space.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs): the parts every chart shares.`,components:{"cf-column-chart":{attributes:{categoryLabel:`category-label`,color:`color`,format:`format`,hideTable:`hide-table`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`,valueLabel:`value-label`},defaults:{annotations:[],color:1,data:[],format:`number`,hideTable:!1,label:``,references:[],size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},G={name:`Daily spend with a note`,args:{annotations:[{label:`2026-10-14`,text:`Data backfill`}],color:1,data:[{label:`2026-10-01`,value:2840},{label:`2026-10-02`,value:2910},{label:`2026-10-03`,value:1620},{label:`2026-10-04`,value:1580},{label:`2026-10-05`,value:2980},{label:`2026-10-06`,value:3040},{label:`2026-10-07`,value:3010},{label:`2026-10-08`,value:3120},{label:`2026-10-09`,value:3090},{label:`2026-10-10`,value:1710},{label:`2026-10-11`,value:1650},{label:`2026-10-12`,value:3180},{label:`2026-10-13`,value:3260},{label:`2026-10-14`,value:4860}],format:`currency`,hideTable:!1,label:`Daily cloud spend, October 2026`,references:[],size:`md`,skeletonActive:!1,summary:`Spend dips on weekends and spiked to $4,860 on October 14.`,unit:``,categoryLabel:`Date`,valueLabel:`Spend`,innerHTML:``},parameters:{confection:{tag:`cf-column-chart`}}},K={name:`Weekly counts in another color`,args:{annotations:[],color:2,data:[{label:`Aug 3`,value:31},{label:`Aug 10`,value:27},{label:`Aug 17`,value:35},{label:`Aug 24`,value:29},{label:`Aug 31`,value:38},{label:`Sep 7`,value:33},{label:`Sep 14`,value:41},{label:`Sep 21`,value:36},{label:`Sep 28`,value:44},{label:`Oct 5`,value:39},{label:`Oct 12`,value:47},{label:`Oct 19`,value:52}],format:`number`,hideTable:!1,label:`Findings closed per week`,references:[],size:`lg`,skeletonActive:!1,summary:`Weekly closures rose from 31 to 52.`,unit:``,categoryLabel:`Week starting`,valueLabel:`Findings closed`,innerHTML:``},parameters:{confection:{tag:`cf-column-chart`}}},q={name:`With a target line, small`,args:{annotations:[],color:5,data:[{label:`Aug 31`,value:38},{label:`Sep 7`,value:33},{label:`Sep 14`,value:41},{label:`Sep 21`,value:36},{label:`Sep 28`,value:44},{label:`Oct 5`,value:39},{label:`Oct 12`,value:47},{label:`Oct 19`,value:52}],format:`number`,hideTable:!1,label:`Findings closed per week`,references:[{value:40,label:`Weekly target`}],size:`sm`,skeletonActive:!1,summary:`The team passed the target of 40 in 4 of the last 8 weeks.`,unit:``,categoryLabel:`Week starting`,valueLabel:`Findings closed`,innerHTML:``},parameters:{confection:{tag:`cf-column-chart`}}},or=[`Sample1`,`Sample2`,`Sample3`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  "name": "Daily spend with a note",
  "args": {
    "annotations": [
      {
        "label": "2026-10-14",
        "text": "Data backfill"
      }
    ],
    "color": 1,
    "data": [
      {
        "label": "2026-10-01",
        "value": 2840
      },
      {
        "label": "2026-10-02",
        "value": 2910
      },
      {
        "label": "2026-10-03",
        "value": 1620
      },
      {
        "label": "2026-10-04",
        "value": 1580
      },
      {
        "label": "2026-10-05",
        "value": 2980
      },
      {
        "label": "2026-10-06",
        "value": 3040
      },
      {
        "label": "2026-10-07",
        "value": 3010
      },
      {
        "label": "2026-10-08",
        "value": 3120
      },
      {
        "label": "2026-10-09",
        "value": 3090
      },
      {
        "label": "2026-10-10",
        "value": 1710
      },
      {
        "label": "2026-10-11",
        "value": 1650
      },
      {
        "label": "2026-10-12",
        "value": 3180
      },
      {
        "label": "2026-10-13",
        "value": 3260
      },
      {
        "label": "2026-10-14",
        "value": 4860
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Daily cloud spend, October 2026",
    "references": [],
    "size": "md",
    "skeletonActive": false,
    "summary": "Spend dips on weekends and spiked to $4,860 on October 14.",
    "unit": "",
    "categoryLabel": "Date",
    "valueLabel": "Spend",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-column-chart"
    }
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  "name": "Weekly counts in another color",
  "args": {
    "annotations": [],
    "color": 2,
    "data": [
      {
        "label": "Aug 3",
        "value": 31
      },
      {
        "label": "Aug 10",
        "value": 27
      },
      {
        "label": "Aug 17",
        "value": 35
      },
      {
        "label": "Aug 24",
        "value": 29
      },
      {
        "label": "Aug 31",
        "value": 38
      },
      {
        "label": "Sep 7",
        "value": 33
      },
      {
        "label": "Sep 14",
        "value": 41
      },
      {
        "label": "Sep 21",
        "value": 36
      },
      {
        "label": "Sep 28",
        "value": 44
      },
      {
        "label": "Oct 5",
        "value": 39
      },
      {
        "label": "Oct 12",
        "value": 47
      },
      {
        "label": "Oct 19",
        "value": 52
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Findings closed per week",
    "references": [],
    "size": "lg",
    "skeletonActive": false,
    "summary": "Weekly closures rose from 31 to 52.",
    "unit": "",
    "categoryLabel": "Week starting",
    "valueLabel": "Findings closed",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-column-chart"
    }
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  "name": "With a target line, small",
  "args": {
    "annotations": [],
    "color": 5,
    "data": [
      {
        "label": "Aug 31",
        "value": 38
      },
      {
        "label": "Sep 7",
        "value": 33
      },
      {
        "label": "Sep 14",
        "value": 41
      },
      {
        "label": "Sep 21",
        "value": 36
      },
      {
        "label": "Sep 28",
        "value": 44
      },
      {
        "label": "Oct 5",
        "value": 39
      },
      {
        "label": "Oct 12",
        "value": 47
      },
      {
        "label": "Oct 19",
        "value": 52
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Findings closed per week",
    "references": [
      {
        "value": 40,
        "label": "Weekly target"
      }
    ],
    "size": "sm",
    "skeletonActive": false,
    "summary": "The team passed the target of 40 in 4 of the last 8 weeks.",
    "unit": "",
    "categoryLabel": "Week starting",
    "valueLabel": "Findings closed",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-column-chart"
    }
  }
}`,...q.parameters?.docs?.source}}}})))()}var cr=t({Sample1:()=>J,Sample2:()=>Y,Sample3:()=>X,__namedExportsOrder:()=>ur,default:()=>lr}),lr,J,Y,X,ur;function dr(){return(dr=e((()=>{n(),lr={render:r,title:`Components/Data visualization/Combo chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},annotations:{control:`object`,name:`annotations`,description:`Notes to place on the chart, each at a data point.`,table:{category:`Settings`,type:{summary:`CategoryNote[]`,detail:`export interface CategoryNote {
  label: string;
  series?: string;
  text: string;
}`},defaultValue:{summary:`[]`}}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the category column in the table of the data. Without it, the text `period` of the language of the page: "Period" in English.',table:{category:`Settings`,type:{summary:`string`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},series:{control:`object`,name:`series`,description:`The series to draw, each with its name and values.`,table:{category:`Settings`,type:{summary:`BarLineSeries[]`,detail:`export interface BarLineSeries {
  key: string;
  label: string;
  type?: 'bar' | 'line';
  slot?: number;
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-combo-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a category becomes the active reading, by pointer or keyboard. detail: { index, label, values }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; label: string | undefined; values: Readonly<Record<string, number | null | undefined>> | undefined; }`}}},"cf-combo-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A chart that shows bars and lines on one value scale, such as monthly spend as bars and the budget as a line. It has one value axis and never a second one. `series` is \\[{ key, label, type: 'bar' | 'line', slot }]. `data` is \\[{ label, values: { \\[key]: number } }].\n\n`<cf-combo-chart>`"}},confection:{guidance:`## When to use

- Compare a value for each period with a limit or a target in the same unit, such as monthly spend as bars and the budget as a line.
- Show a count for each period with its average, such as findings closed per month and the 3-month average.
- Show 1 or 2 bar series with 1 to 3 line series for the same periods and the same unit.

## When not to use

- The values have different units, such as dollars and a count. A combo chart has 1 value axis, so show 2 charts.
- The reader needs only a trend: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs).
- The reader needs only bars: use [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs).
- Each bar splits into parts of a whole: use [\`stacked-column-chart\`](?path=/docs/components-data-visualization-stacked-column-chart--docs).
- The chart shows weekly counts with a rolling average: use [\`throughput-chart\`](?path=/docs/components-data-visualization-throughput-chart--docs).

## Content rules

1. The title of the chart or the \`label\` states what is plotted and the period: "Monthly spend and budget, 2026".
2. The \`summary\` is one sentence with a figure: "Spend passed the budget in July, by $320."
3. Series names are the names people use, such as "Spend" and "Budget". Spell them the same way in the legend, the tooltip, and the table.
4. Currency shows whole dollars. Use the same number format in the labels, the tooltip, and the table.
5. Text never takes a series color. The key and the end dot carry the identity.

## Accessibility

- 1.1.1 Non-text content: the plot is \`aria-hidden\`. The \`summary\` states the finding, and the data table holds every value.
- 1.3.1 Info and relationships: the chart is a \`figure\`. The plot is a labelled group that is described by the summary. The data table has a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: bars and lines differ by shape, every series is named in the legend, and every value is written as text in the tooltip, the reading, and the table.
- 1.4.11 Non-text contrast: each series color has at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every category and every series value can be read with the arrow keys.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): the table disclosure is at least 24 px tall.
- 4.1.3 Status messages: the live region announces each reading.
- ARIA pattern: None. The plot is a \`group\` with a name, and the live region announces readings.

## Related items

- [\`chart-card\`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds the chart, its title, takeaway, and freshness line.
- [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs): lines only.
- [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs): bars only.
- [\`stacked-column-chart\`](?path=/docs/components-data-visualization-stacked-column-chart--docs): parts of a whole.
- [\`throughput-chart\`](?path=/docs/components-data-visualization-throughput-chart--docs): weekly counts with a rolling average.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs), [\`legend\`](?path=/docs/components-data-display-legend--docs): the parts it reuses.`,components:{"cf-combo-chart":{attributes:{categoryLabel:`category-label`,format:`format`,hideTable:`hide-table`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`},defaults:{annotations:[],data:[],format:`number`,hideTable:!1,label:``,series:[],size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},J={name:`Spend bars with a budget line`,args:{annotations:[{label:`Jul`,series:`budget`,text:`New budget year`}],data:[{label:`Apr`,values:{spend:286e3,budget:33e4}},{label:`May`,values:{spend:301500,budget:33e4}},{label:`Jun`,values:{spend:324800,budget:33e4}},{label:`Jul`,values:{spend:318200,budget:36e4}},{label:`Aug`,values:{spend:352600,budget:36e4}},{label:`Sep`,values:{spend:371900,budget:36e4}},{label:`Oct`,values:{spend:389400,budget:36e4}}],format:`currency`,hideTable:!1,label:`Monthly cloud spend and budget, April to October 2026`,series:[{key:`spend`,label:`Spend`,type:`bar`},{key:`budget`,label:`Budget`,type:`line`}],size:`md`,skeletonActive:!1,summary:`Spend passed the monthly budget in September and again in October.`,unit:``,categoryLabel:`Month`,innerHTML:``},parameters:{confection:{tag:`cf-combo-chart`}}},Y={name:`Findings opened and closed, large`,args:{annotations:[],data:[{label:`May`,values:{opened:64,closed:41}},{label:`Jun`,values:{opened:58,closed:52}},{label:`Jul`,values:{opened:71,closed:66}},{label:`Aug`,values:{opened:49,closed:63}},{label:`Sep`,values:{opened:52,closed:74}},{label:`Oct`,values:{opened:47,closed:69}}],format:`number`,hideTable:!1,label:`Security findings opened and closed each month, 2026`,series:[{key:`opened`,label:`Opened`,type:`bar`,slot:3},{key:`closed`,label:`Closed`,type:`line`,slot:2}],size:`lg`,skeletonActive:!1,summary:`From August on, more findings were closed than opened each month.`,unit:``,categoryLabel:`Month`,innerHTML:``},parameters:{confection:{tag:`cf-combo-chart`}}},X={name:`Visits and sign-ups, small`,args:{annotations:[],data:[{label:`Q1`,values:{visits:120,signups:48}},{label:`Q2`,values:{visits:135,signups:61}},{label:`Q3`,values:{visits:150,signups:55}},{label:`Q4`,values:{visits:182,signups:92}}],format:`number`,hideTable:!0,label:`Visits and sign-ups by quarter, in thousands`,series:[{key:`visits`,label:`Visits (thousands)`,type:`bar`},{key:`signups`,label:`Sign-ups (thousands)`,type:`line`}],size:`sm`,skeletonActive:!1,summary:`Visits grew every quarter. Sign-ups fell in Q3 and were highest in Q4.`,unit:``,categoryLabel:`Quarter`,innerHTML:``},parameters:{confection:{tag:`cf-combo-chart`}}},ur=[`Sample1`,`Sample2`,`Sample3`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "Spend bars with a budget line",
  "args": {
    "annotations": [
      {
        "label": "Jul",
        "series": "budget",
        "text": "New budget year"
      }
    ],
    "data": [
      {
        "label": "Apr",
        "values": {
          "spend": 286000,
          "budget": 330000
        }
      },
      {
        "label": "May",
        "values": {
          "spend": 301500,
          "budget": 330000
        }
      },
      {
        "label": "Jun",
        "values": {
          "spend": 324800,
          "budget": 330000
        }
      },
      {
        "label": "Jul",
        "values": {
          "spend": 318200,
          "budget": 360000
        }
      },
      {
        "label": "Aug",
        "values": {
          "spend": 352600,
          "budget": 360000
        }
      },
      {
        "label": "Sep",
        "values": {
          "spend": 371900,
          "budget": 360000
        }
      },
      {
        "label": "Oct",
        "values": {
          "spend": 389400,
          "budget": 360000
        }
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Monthly cloud spend and budget, April to October 2026",
    "series": [
      {
        "key": "spend",
        "label": "Spend",
        "type": "bar"
      },
      {
        "key": "budget",
        "label": "Budget",
        "type": "line"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "summary": "Spend passed the monthly budget in September and again in October.",
    "unit": "",
    "categoryLabel": "Month",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-combo-chart"
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "Findings opened and closed, large",
  "args": {
    "annotations": [],
    "data": [
      {
        "label": "May",
        "values": {
          "opened": 64,
          "closed": 41
        }
      },
      {
        "label": "Jun",
        "values": {
          "opened": 58,
          "closed": 52
        }
      },
      {
        "label": "Jul",
        "values": {
          "opened": 71,
          "closed": 66
        }
      },
      {
        "label": "Aug",
        "values": {
          "opened": 49,
          "closed": 63
        }
      },
      {
        "label": "Sep",
        "values": {
          "opened": 52,
          "closed": 74
        }
      },
      {
        "label": "Oct",
        "values": {
          "opened": 47,
          "closed": 69
        }
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Security findings opened and closed each month, 2026",
    "series": [
      {
        "key": "opened",
        "label": "Opened",
        "type": "bar",
        "slot": 3
      },
      {
        "key": "closed",
        "label": "Closed",
        "type": "line",
        "slot": 2
      }
    ],
    "size": "lg",
    "skeletonActive": false,
    "summary": "From August on, more findings were closed than opened each month.",
    "unit": "",
    "categoryLabel": "Month",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-combo-chart"
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "Visits and sign-ups, small",
  "args": {
    "annotations": [],
    "data": [
      {
        "label": "Q1",
        "values": {
          "visits": 120,
          "signups": 48
        }
      },
      {
        "label": "Q2",
        "values": {
          "visits": 135,
          "signups": 61
        }
      },
      {
        "label": "Q3",
        "values": {
          "visits": 150,
          "signups": 55
        }
      },
      {
        "label": "Q4",
        "values": {
          "visits": 182,
          "signups": 92
        }
      }
    ],
    "format": "number",
    "hideTable": true,
    "label": "Visits and sign-ups by quarter, in thousands",
    "series": [
      {
        "key": "visits",
        "label": "Visits (thousands)",
        "type": "bar"
      },
      {
        "key": "signups",
        "label": "Sign-ups (thousands)",
        "type": "line"
      }
    ],
    "size": "sm",
    "skeletonActive": false,
    "summary": "Visits grew every quarter. Sign-ups fell in Q3 and were highest in Q4.",
    "unit": "",
    "categoryLabel": "Quarter",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-combo-chart"
    }
  }
}`,...X.parameters?.docs?.source}}}})))()}var fr=t({Sample1:()=>Z,Sample2:()=>Q,Sample3:()=>$,__namedExportsOrder:()=>mr,default:()=>pr}),pr,Z,Q,$,mr;function hr(){return(hr=e((()=>{n(),pr={render:r,title:`Components/Data visualization/Diverging bar chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the category column in the table of the data. Without it, the text `category` of the language of the page: "Category" in English.',table:{category:`Settings`,type:{summary:`string`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"percent"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},negativeLabel:{control:`text`,name:`negativeLabel`,description:'The name of the bars below zero. Without it, the text `decrease` of the language of the page: "Decrease" in English.',table:{category:`Settings`,type:{summary:`string`}}},positiveLabel:{control:`text`,name:`positiveLabel`,description:'The name of the bars above zero. Without it, the text `increase` of the language of the page: "Increase" in English.',table:{category:`Settings`,type:{summary:`string`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},sort:{control:`select`,options:[`value`,`none`],name:`sort`,description:`The order of the bars: value (largest increase first) or none (the order of the data).`,table:{category:`Settings`,type:{summary:`'value' | 'none'`},defaultValue:{summary:`"value"`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:'The name of the value column in the table of the data. Without it, the text `change` of the language of the page: "Change" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-diverging-bar-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; label: string; value: number | null | undefined; }`}}},"cf-diverging-bar-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A chart that compares a change across categories as horizontal bars that run right (increase) or left (decrease) from a zero line. `data` is \\[{ label, value }].\n\n`<cf-diverging-bar-chart>`"}},confection:{guidance:`## When to use

- Show the change from last year for each account, such as the change in service spend, with some accounts up and some down.
- Show the difference from a target or a prior period for each category, where both directions occur.
- Rank categories by change, so that the largest increase and the largest decrease are easy to find.

## When not to use

- The values are all positive: use [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs) or [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs).
- The values are a change over time: use [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs) or [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs).
- The values are parts of a whole: use [\`stacked-bar-chart\`](?path=/docs/components-data-visualization-stacked-bar-chart--docs) or [\`treemap\`](?path=/docs/components-data-visualization-treemap--docs).
- The changes add up from a start value to an end value: use [\`waterfall-chart\`](?path=/docs/components-data-visualization-waterfall-chart--docs).
- There are more than about 30 categories: group the smaller categories or split the chart by group.

## Content rules

1. Name the chart for what changed, the basis of comparison, and the period: "Change in service spend from last year, by account".
2. Write the summary as one sentence that states the largest increase and the largest decrease: "Ridgeline Outfitters rose 12.4%, and Juniper Freight fell 8.1%."
3. Use the names people use for categories, such as "Ridgeline Outfitters". Labels are cut after 2 lines.
4. Use the same number format in the value labels, the tooltip, and the table.
5. Use sentence case and no final period on titles. The summary ends in a period.
6. Do not describe a direction as good or bad with color. Say it in the summary.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds every value.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: bars to the right or to the left of the zero line show direction. The legend names both colors, each value carries a sign, and the reading and the table name the direction.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1 and use text tokens.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container.
- 1.4.11 Non-text contrast: bars meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats values that the reading and the table also give.
- 2.1.1 Keyboard: every bar is reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing animates on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- Forced colors: increases draw in \`Highlight\` and decreases in \`CanvasText\`, and the zero line and the sign keep the direction readable.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- [\`chart-card\`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds the chart, its title, takeaway, and freshness line.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs), [\`legend\`](?path=/docs/components-data-display-legend--docs): the parts it reuses.
- [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs): positive values by category.
- [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs): positive values by category with long names.
- [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs): a value for each period.
- [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs): a trend over time.
- [\`waterfall-chart\`](?path=/docs/components-data-visualization-waterfall-chart--docs): changes that add up to an end value.
- [\`stacked-bar-chart\`](?path=/docs/components-data-visualization-stacked-bar-chart--docs): parts of a whole.
- [\`treemap\`](?path=/docs/components-data-visualization-treemap--docs): parts of a whole with many parts.`,components:{"cf-diverging-bar-chart":{attributes:{categoryLabel:`category-label`,format:`format`,hideTable:`hide-table`,label:`label`,negativeLabel:`negative-label`,positiveLabel:`positive-label`,size:`size`,skeletonActive:`skeleton-active`,sort:`sort`,summary:`summary`,unit:`unit`,valueLabel:`value-label`},defaults:{data:[],format:`percent`,hideTable:!1,label:``,size:`md`,skeletonActive:!1,sort:`value`,summary:``,unit:``}}},events:[`cf-point-focus`]}}},Z={name:`Spend change by project, percent`,args:{data:[{label:`Storefront`,value:18.4},{label:`Records team`,value:12.1},{label:`Platform`,value:6.3},{label:`Orders`,value:2.2},{label:`Booking`,value:-3.8},{label:`Analytics`,value:-9.6},{label:`Archive`,value:-14.7}],format:`percent`,hideTable:!1,label:`Change in cloud spend from October 2025, by project`,size:`md`,skeletonActive:!1,sort:`value`,summary:`Storefront spend rose 18.4% from October 2025. Archive fell 14.7%, the largest decrease.`,unit:``,categoryLabel:`Project`,valueLabel:`Change from October 2025`,innerHTML:``},parameters:{confection:{tag:`cf-diverging-bar-chart`}}},Q={name:`Findings change, counts, large`,args:{data:[{label:`Records data lake`,value:24},{label:`Billing`,value:11},{label:`Storefront`,value:4},{label:`Identity`,value:-7},{label:`Inventory management`,value:-19},{label:`Document intake`,value:-31}],format:`number`,hideTable:!1,label:`Change in open findings since September, by project`,size:`lg`,skeletonActive:!1,sort:`value`,summary:`The records data lake gained 24 open findings. Document intake closed 31 more than it found.`,unit:``,categoryLabel:`Project`,valueLabel:`Change in open findings`,innerHTML:``},parameters:{confection:{tag:`cf-diverging-bar-chart`}}},$={name:`Eleven bars, small, in data order`,args:{data:[{label:`Storefront`,value:18.4},{label:`Records team`,value:12.1},{label:`Search`,value:9.8},{label:`Mobile`,value:5.6},{label:`Orders`,value:2.2},{label:`Support`,value:-1.2},{label:`Booking`,value:-3.8},{label:`Billing`,value:-5.1},{label:`Reports`,value:-6.4},{label:`Analytics`,value:-9.6},{label:`Archive`,value:-14.7}],format:`percent`,hideTable:!1,label:`Change in cloud spend from October 2025, by project`,size:`sm`,skeletonActive:!1,sort:`none`,summary:`Spend rose in 5 of 11 projects. Storefront rose most, 18.4%, and Archive fell most, 14.7%.`,unit:``,categoryLabel:`Project`,valueLabel:`Change from October 2025`,innerHTML:``},parameters:{confection:{tag:`cf-diverging-bar-chart`}}},mr=[`Sample1`,`Sample2`,`Sample3`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  "name": "Spend change by project, percent",
  "args": {
    "data": [
      {
        "label": "Storefront",
        "value": 18.4
      },
      {
        "label": "Records team",
        "value": 12.1
      },
      {
        "label": "Platform",
        "value": 6.3
      },
      {
        "label": "Orders",
        "value": 2.2
      },
      {
        "label": "Booking",
        "value": -3.8
      },
      {
        "label": "Analytics",
        "value": -9.6
      },
      {
        "label": "Archive",
        "value": -14.7
      }
    ],
    "format": "percent",
    "hideTable": false,
    "label": "Change in cloud spend from October 2025, by project",
    "size": "md",
    "skeletonActive": false,
    "sort": "value",
    "summary": "Storefront spend rose 18.4% from October 2025. Archive fell 14.7%, the largest decrease.",
    "unit": "",
    "categoryLabel": "Project",
    "valueLabel": "Change from October 2025",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-diverging-bar-chart"
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  "name": "Findings change, counts, large",
  "args": {
    "data": [
      {
        "label": "Records data lake",
        "value": 24
      },
      {
        "label": "Billing",
        "value": 11
      },
      {
        "label": "Storefront",
        "value": 4
      },
      {
        "label": "Identity",
        "value": -7
      },
      {
        "label": "Inventory management",
        "value": -19
      },
      {
        "label": "Document intake",
        "value": -31
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Change in open findings since September, by project",
    "size": "lg",
    "skeletonActive": false,
    "sort": "value",
    "summary": "The records data lake gained 24 open findings. Document intake closed 31 more than it found.",
    "unit": "",
    "categoryLabel": "Project",
    "valueLabel": "Change in open findings",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-diverging-bar-chart"
    }
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  "name": "Eleven bars, small, in data order",
  "args": {
    "data": [
      {
        "label": "Storefront",
        "value": 18.4
      },
      {
        "label": "Records team",
        "value": 12.1
      },
      {
        "label": "Search",
        "value": 9.8
      },
      {
        "label": "Mobile",
        "value": 5.6
      },
      {
        "label": "Orders",
        "value": 2.2
      },
      {
        "label": "Support",
        "value": -1.2
      },
      {
        "label": "Booking",
        "value": -3.8
      },
      {
        "label": "Billing",
        "value": -5.1
      },
      {
        "label": "Reports",
        "value": -6.4
      },
      {
        "label": "Analytics",
        "value": -9.6
      },
      {
        "label": "Archive",
        "value": -14.7
      }
    ],
    "format": "percent",
    "hideTable": false,
    "label": "Change in cloud spend from October 2025, by project",
    "size": "sm",
    "skeletonActive": false,
    "sort": "none",
    "summary": "Spend rose in 5 of 11 projects. Storefront rose most, 18.4%, and Archive fell most, 14.7%.",
    "unit": "",
    "categoryLabel": "Project",
    "valueLabel": "Change from October 2025",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-diverging-bar-chart"
    }
  }
}`,...$.parameters?.docs?.source}}}})))()}var gr=t({Sample1:()=>ei,Sample2:()=>ti,Sample3:()=>ni,__namedExportsOrder:()=>ri,default:()=>_r}),_r,ei,ti,ni,ri;function ii(){return(ii=e((()=>{n(),_r={render:r,title:`Components/Data visualization/Donut chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the category column in the table of the data. Without it, the text `category` of the language of the page: "Category" in English.',table:{category:`Settings`,type:{summary:`string`}}},centerLabel:{control:`text`,name:`centerLabel`,description:'The text in the middle, when the chart is drawn as a ring. Without it, the text `total` of the language of the page: "Total" in English.',table:{category:`Settings`,type:{summary:`string`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:'The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-donut-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a part becomes the active reading, by pointer or keyboard. detail: { index, label, value, share }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; label: string | undefined; value: number | undefined; share: number | undefined; }`}}},"cf-donut-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:`A chart that shows parts of a whole as a ring, with the total at the center and a legend that lists each part's name, value, and share. More than 6 parts fold the smallest into "Other".

\`<cf-donut-chart>\``}},confection:{guidance:`## When to use

- Show how one whole splits, such as the share of open findings held by each account.
- Show the total and its split together. The total sits at the center.
- Show up to 6 parts that differ clearly in size, plus an "Other" group.

## When not to use

- The reader must rank the parts or tell close values apart: use [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs), where bars share one baseline.
- There are more than 7 parts to show: use [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs) or [\`data-table\`](?path=/docs/components-data-display-data-table--docs).
- The split changes over time or across several wholes: use [\`stacked-bar-chart\`](?path=/docs/components-data-visualization-stacked-bar-chart--docs).
- One share of a limit is the story, such as budget used: use [\`meter-and-progress-chart\`](?path=/docs/components-data-visualization-meter-and-progress-chart--docs).
- One number is the story: use [\`metric-card\`](?path=/docs/components-cards-metric-card--docs).

## Content rules

1. Name the chart for what it divides: "Share of open findings by account".
2. Write the center label as what the total counts: "Open findings", not "Total" when a better name exists.
3. Write the summary as one sentence that states the finding: "Harbor Supply Company and Northgate Clinic hold 51% of the 437 open findings."
4. Name each part with a noun. Use full account names in the legend, which wraps.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: the values are written as text (tooltip, reading, and table), and every series is named in text.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1. They use text tokens, never a series color.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and text keeps its size.
- 1.4.11 Non-text contrast: marks meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip, and it stays until the pointer leaves or focus moves. The tooltip repeats values that the arrow-key reading and the data table also give, and it does not take the pointer.
- 2.1.1 Keyboard: every value is reachable with the arrow keys, and the data table opens with Enter or Space.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.
- 1.4.1 Use of color: each segment's name, value, and share are in the legend as text, in the same order as the ring.

## Related items

- [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs): rank parts and compare close values.
- [\`stacked-bar-chart\`](?path=/docs/components-data-visualization-stacked-bar-chart--docs): the split across several wholes.
- [\`legend\`](?path=/docs/components-data-display-legend--docs): lists the parts.
- [\`meter-and-progress-chart\`](?path=/docs/components-data-visualization-meter-and-progress-chart--docs): one share of a limit.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs): the tooltip and the data table are shared. The ring has no axis.`,components:{"cf-donut-chart":{attributes:{categoryLabel:`category-label`,centerLabel:`center-label`,format:`format`,hideTable:`hide-table`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`,valueLabel:`value-label`},defaults:{data:[],format:`number`,hideTable:!1,label:``,size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},ei={name:`Open findings by 8 projects, the 2 smallest drawn as Other`,args:{data:[{label:`Records team`,value:128},{label:`Orders`,value:96},{label:`Storefront`,value:74},{label:`Booking`,value:61},{label:`Platform`,value:33},{label:`Analytics`,value:22},{label:`Archive`,value:14},{label:`Search`,value:9}],format:`number`,hideTable:!1,label:`Open findings by project`,size:`md`,skeletonActive:!1,summary:`Records team and Orders hold 51% of the 437 open findings.`,unit:``,centerLabel:`Open findings`,categoryLabel:`Project`,valueLabel:`Findings`,innerHTML:``},parameters:{confection:{tag:`cf-donut-chart`}}},ti={name:`Findings by status, 4 parts`,args:{data:[{label:`Open`,value:197},{label:`In progress`,value:64},{label:`Waiting for the project`,value:41},{label:`Accepted risk`,value:18}],format:`number`,hideTable:!1,label:`Findings by status`,size:`md`,skeletonActive:!1,summary:`197 of the 320 findings are open. 18 are accepted risks.`,unit:``,centerLabel:`All findings`,categoryLabel:`Status`,valueLabel:`Findings`,innerHTML:``},parameters:{confection:{tag:`cf-donut-chart`}}},ni={name:`Small ring, 3 parts`,args:{data:[{label:`Hot`,value:84},{label:`Cool`,value:212},{label:`Archive`,value:509}],format:`number`,hideTable:!1,label:`Storage by tier`,size:`sm`,skeletonActive:!1,summary:`Archive holds 63% of the 805 TB stored.`,unit:`TB`,centerLabel:`Stored`,categoryLabel:`Tier`,valueLabel:`Terabytes`,innerHTML:``},parameters:{confection:{tag:`cf-donut-chart`}}},ri=[`Sample1`,`Sample2`,`Sample3`],ei.parameters={...ei.parameters,docs:{...ei.parameters?.docs,source:{originalSource:`{
  "name": "Open findings by 8 projects, the 2 smallest drawn as Other",
  "args": {
    "data": [
      {
        "label": "Records team",
        "value": 128
      },
      {
        "label": "Orders",
        "value": 96
      },
      {
        "label": "Storefront",
        "value": 74
      },
      {
        "label": "Booking",
        "value": 61
      },
      {
        "label": "Platform",
        "value": 33
      },
      {
        "label": "Analytics",
        "value": 22
      },
      {
        "label": "Archive",
        "value": 14
      },
      {
        "label": "Search",
        "value": 9
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Open findings by project",
    "size": "md",
    "skeletonActive": false,
    "summary": "Records team and Orders hold 51% of the 437 open findings.",
    "unit": "",
    "centerLabel": "Open findings",
    "categoryLabel": "Project",
    "valueLabel": "Findings",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-donut-chart"
    }
  }
}`,...ei.parameters?.docs?.source}}},ti.parameters={...ti.parameters,docs:{...ti.parameters?.docs,source:{originalSource:`{
  "name": "Findings by status, 4 parts",
  "args": {
    "data": [
      {
        "label": "Open",
        "value": 197
      },
      {
        "label": "In progress",
        "value": 64
      },
      {
        "label": "Waiting for the project",
        "value": 41
      },
      {
        "label": "Accepted risk",
        "value": 18
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Findings by status",
    "size": "md",
    "skeletonActive": false,
    "summary": "197 of the 320 findings are open. 18 are accepted risks.",
    "unit": "",
    "centerLabel": "All findings",
    "categoryLabel": "Status",
    "valueLabel": "Findings",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-donut-chart"
    }
  }
}`,...ti.parameters?.docs?.source}}},ni.parameters={...ni.parameters,docs:{...ni.parameters?.docs,source:{originalSource:`{
  "name": "Small ring, 3 parts",
  "args": {
    "data": [
      {
        "label": "Hot",
        "value": 84
      },
      {
        "label": "Cool",
        "value": 212
      },
      {
        "label": "Archive",
        "value": 509
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Storage by tier",
    "size": "sm",
    "skeletonActive": false,
    "summary": "Archive holds 63% of the 805 TB stored.",
    "unit": "TB",
    "centerLabel": "Stored",
    "categoryLabel": "Tier",
    "valueLabel": "Terabytes",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-donut-chart"
    }
  }
}`,...ni.parameters?.docs?.source}}}})))()}var ai=t({Sample1:()=>si,Sample2:()=>ci,Sample3:()=>li,__namedExportsOrder:()=>ui,default:()=>oi}),oi,si,ci,li,ui;function di(){return(di=e((()=>{n(),oi={render:r,title:`Components/Data visualization/ECharts chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},colorStart:{control:`number`,name:`colorStart`,description:`The categorical color the series start at, from 1 to 8.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},description:{control:`text`,name:`description`,description:`One sentence that says what the chart shows. It is part of the accessible name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The heading of the chart. It names the chart and the data table.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},height:{control:`select`,options:[`sm`,`md`,`lg`],name:`height`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},hideHeading:{control:`boolean`,name:`hideHeading`,description:`Leaves out the heading. It stays in the accessible name.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},option:{control:`object`,name:`option`,description:`The chart to draw, as an ECharts option. The element sets the colors and the fonts.`,table:{category:`Settings`,type:{summary:`OptionObject | null`,detail:`export type OptionObject = Record<string, OptionValue>;`}}},table:{control:`object`,name:`table`,description:`The table of the data under the chart: its columns and its rows.`,table:{category:`Settings`,type:{summary:`EchartTable | null`,detail:`export interface EchartTable {
  columns: string[];
  rows: Array<Array<string | number>>;
}`}}}},parameters:{docs:{description:{component:"A chart drawn with Apache ECharts for large zoomable data, flows (Sankey), calendar heatmaps, and graphs. The engineer sets `option`, the ECharts option object, and never sets color or font. Series take the 8 categorical chart colors in their fixed order, starting at `color-start`. Colors, fonts, and sizes come from the design tokens and are applied again, on the same chart, when the page theme changes. A new `option` or `color-start` is drawn on the same chart too. `table` is `{ columns: string[], rows: (string | number)[][] }` and fills the data table under the chart. To change the data, set a new `table`: the data table is built again only when `table` or `heading` is a new value, so a table that is edited in place is not drawn again.\n\n`<cf-echart>`"}},confection:{guidance:'## When to use\n\n- A series with thousands of points that the reader zooms and pans, such as a year of hourly request counts.\n- A flow from one set of things to another, drawn as a Sankey chart, such as spend flowing from accounts to services.\n- A calendar heatmap that shows one value for each day of a year, such as deployments per day.\n- A graph or network layout of things and their links, such as services and their dependencies.\n- A map, when the map support of this component is added.\n\n## When not to use\n\n- A trend of up to 5 series over dates with few points: use [`line-chart`](?path=/docs/components-data-visualization-line-chart--docs), [`area-chart`](?path=/docs/components-data-visualization-area-chart--docs), or [`stacked-area-chart`](?path=/docs/components-data-visualization-stacked-area-chart--docs).\n- Values for categories: use [`bar-chart`](?path=/docs/components-data-visualization-bar-chart--docs), [`column-chart`](?path=/docs/components-data-visualization-column-chart--docs), [`horizontal-bar-chart`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs), or [`grouped-bar-chart`](?path=/docs/components-data-visualization-grouped-bar-chart--docs).\n- Parts of a whole: use [`donut-chart`](?path=/docs/components-data-visualization-donut-chart--docs), [`pie-chart`](?path=/docs/components-data-visualization-pie-chart--docs), [`stacked-bar-chart`](?path=/docs/components-data-visualization-stacked-bar-chart--docs), or [`treemap`](?path=/docs/components-data-visualization-treemap--docs).\n- Values by weekday and hour or by two categories: use [`heatmap`](?path=/docs/components-data-visualization-heatmap--docs).\n- A relationship between two measures: use [`scatter-plot`](?path=/docs/components-data-visualization-scatter-plot--docs) or [`bubble-chart`](?path=/docs/components-data-visualization-bubble-chart--docs).\n- Regions shaded by value: use [`choropleth-map`](?path=/docs/components-data-visualization-choropleth-map--docs).\n\n## Content rules\n\n1. The `heading` states what is plotted and the period: "Hourly requests by service, 2026".\n2. The `description` is one sentence with a figure.\n3. Series and node names are the names people use. Do not shorten them in the chart and spell them differently in the table.\n4. Text never takes a series color.\n5. Currency shows whole dollars. Use the same number format in the tooltip and the table.\n\n## Accessibility\n\n- 1.1.1 Non-text content: the chart has `role="img"` and a name made from the heading and description. The data table holds every value.\n- 1.4.1 Use of color: decal patterns separate filled series, and the legend and tooltip name each series.\n- 1.4.11 Non-text contrast: each series color has at least 3:1 contrast with the surface in both modes.\n- 2.1.1 Keyboard: the data table disclosure is reachable and operable by keyboard.\n- 2.4.7 Focus visible: the disclosure shows the focus ring.\n- 2.5.8 Target size (minimum): the disclosure is at least 24 px tall.\n- ARIA pattern: None. The chart is an image with a text name, and the table carries the data.\n\n## Related items\n\n- [`chart-card`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds the chart, its title, takeaway, and freshness line.\n- [`chart-data-table`](?path=/docs/components-data-visualization-chart-data-table--docs): the data table markup it reuses.\n- [`line-chart`](?path=/docs/components-data-visualization-line-chart--docs), [`bar-chart`](?path=/docs/components-data-visualization-bar-chart--docs), [`heatmap`](?path=/docs/components-data-visualization-heatmap--docs), [`treemap`](?path=/docs/components-data-visualization-treemap--docs): the charts to use for the cases they cover.',components:{"cf-echart":{attributes:{colorStart:`color-start`,description:`description`,heading:`heading`,height:`height`,hideHeading:`hide-heading`},defaults:{colorStart:1,description:``,heading:``,height:`md`,hideHeading:!1}}},events:[]}}},si={name:`Line chart of tickets by project`,args:{colorStart:1,description:`Booking opened the most tickets in every month.`,heading:`Helpdesk tickets by project`,height:`md`,hideHeading:!1,table:{columns:[`Month`,`Records team`,`Orders`,`Storefront`,`Booking`],rows:[[`Nov`,40,61,70,91],[`Dec`,47,57,79,89],[`Jan`,54,65,76,99],[`Feb`,49,73,85,97],[`Mar`,56,69,94,107],[`Apr`,51,77,91,117],[`May`,58,73,100,115],[`Jun`,65,81,97,125],[`Jul`,60,89,106,123],[`Aug`,67,85,115,133],[`Sep`,62,93,112,143],[`Oct`,69,89,121,141]]},option:{legend:{data:[`Records team`,`Orders`,`Storefront`,`Booking`]},tooltip:{trigger:`axis`},xAxis:{type:`category`,data:[`Nov`,`Dec`,`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`]},yAxis:{type:`value`},series:[{name:`Records team`,type:`line`,data:[40,47,54,49,56,51,58,65,60,67,62,69]},{name:`Orders`,type:`line`,data:[61,57,65,73,69,77,73,81,89,85,93,89]},{name:`Storefront`,type:`line`,data:[70,79,76,85,94,91,100,97,106,115,112,121]},{name:`Booking`,type:`line`,data:[91,89,99,97,107,117,115,125,123,133,143,141]}]},innerHTML:``},parameters:{confection:{tag:`cf-echart`}}},ci={name:`Spend flow, large, color start 3`,args:{colorStart:3,description:`Virtual machines and Data warehouse took the largest shares of the October bill.`,heading:`Monthly cloud spend from 5 projects to 5 services, October 2026`,height:`lg`,hideHeading:!1,table:{columns:[`Project`,`Virtual machines`,`Containers`,`Data warehouse`,`Object storage`,`Networking`,`Total`],rows:[[`Records team`,`$41,200`,`$28,600`,`$36,400`,`$12,800`,`$9,700`,`$128,700`],[`Orders`,`$33,800`,`$19,400`,`$27,100`,`$9,900`,`$8,300`,`$98,500`],[`Storefront`,`$52,600`,`$24,300`,`$31,500`,`$21,800`,`$14,200`,`$144,400`],[`Booking`,`$47,300`,`$31,800`,`$38,900`,`$16,200`,`$12,600`,`$146,800`],[`Platform`,`$29,400`,`$22,100`,`$18,700`,`$14,300`,`$18,900`,`$103,400`]]},option:{tooltip:{trigger:`item`},series:[{type:`sankey`,left:120,right:110,top:8,bottom:8,emphasis:{focus:`adjacency`},data:[{name:`Records team`},{name:`Orders`},{name:`Storefront`},{name:`Booking`},{name:`Platform`},{name:`Virtual machines`},{name:`Containers`},{name:`Data warehouse`},{name:`Object storage`},{name:`Networking`}],links:[{source:`Records team`,target:`Virtual machines`,value:41200},{source:`Records team`,target:`Containers`,value:28600},{source:`Records team`,target:`Data warehouse`,value:36400},{source:`Records team`,target:`Object storage`,value:12800},{source:`Records team`,target:`Networking`,value:9700},{source:`Orders`,target:`Virtual machines`,value:33800},{source:`Orders`,target:`Containers`,value:19400},{source:`Orders`,target:`Data warehouse`,value:27100},{source:`Orders`,target:`Object storage`,value:9900},{source:`Orders`,target:`Networking`,value:8300},{source:`Storefront`,target:`Virtual machines`,value:52600},{source:`Storefront`,target:`Containers`,value:24300},{source:`Storefront`,target:`Data warehouse`,value:31500},{source:`Storefront`,target:`Object storage`,value:21800},{source:`Storefront`,target:`Networking`,value:14200},{source:`Booking`,target:`Virtual machines`,value:47300},{source:`Booking`,target:`Containers`,value:31800},{source:`Booking`,target:`Data warehouse`,value:38900},{source:`Booking`,target:`Object storage`,value:16200},{source:`Booking`,target:`Networking`,value:12600},{source:`Platform`,target:`Virtual machines`,value:29400},{source:`Platform`,target:`Containers`,value:22100},{source:`Platform`,target:`Data warehouse`,value:18700},{source:`Platform`,target:`Object storage`,value:14300},{source:`Platform`,target:`Networking`,value:18900}]}]},innerHTML:``},parameters:{confection:{tag:`cf-echart`}}},li={name:`Calendar heatmap, heading hidden, small`,args:{colorStart:1,description:`Deployments peak on Thursdays and drop on weekends.`,heading:`Daily deployments, July to October 2026`,height:`sm`,hideHeading:!0,table:{columns:[`Date`,`Deployments`],rows:[[`2026-07-01`,8],[`2026-07-02`,20],[`2026-07-03`,13],[`2026-07-04`,0],[`2026-07-05`,0],[`2026-07-06`,16],[`2026-07-07`,14],[`2026-07-08`,12],[`2026-07-09`,15],[`2026-07-10`,8],[`2026-07-11`,4],[`2026-07-12`,2],[`2026-07-13`,11],[`2026-07-14`,9],[`2026-07-15`,16],[`2026-07-16`,19],[`2026-07-17`,12],[`2026-07-18`,0],[`2026-07-19`,0],[`2026-07-20`,15],[`2026-07-21`,13],[`2026-07-22`,11],[`2026-07-23`,14],[`2026-07-24`,16],[`2026-07-25`,3],[`2026-07-26`,1],[`2026-07-27`,10],[`2026-07-28`,8],[`2026-07-29`,15],[`2026-07-30`,18],[`2026-07-31`,11],[`2026-08-01`,0],[`2026-08-02`,5],[`2026-08-03`,14],[`2026-08-04`,12],[`2026-08-05`,10],[`2026-08-06`,13],[`2026-08-07`,15],[`2026-08-08`,2],[`2026-08-09`,0],[`2026-08-10`,9],[`2026-08-11`,16],[`2026-08-12`,14],[`2026-08-13`,17],[`2026-08-14`,10],[`2026-08-15`,0],[`2026-08-16`,4],[`2026-08-17`,13],[`2026-08-18`,11],[`2026-08-19`,9],[`2026-08-20`,21],[`2026-08-21`,14],[`2026-08-22`,1],[`2026-08-23`,0],[`2026-08-24`,8],[`2026-08-25`,15],[`2026-08-26`,13],[`2026-08-27`,16],[`2026-08-28`,9],[`2026-08-29`,5],[`2026-08-30`,3],[`2026-08-31`,12],[`2026-09-01`,10],[`2026-09-02`,8],[`2026-09-03`,20],[`2026-09-04`,13],[`2026-09-05`,0],[`2026-09-06`,0],[`2026-09-07`,16],[`2026-09-08`,14],[`2026-09-09`,12],[`2026-09-10`,15],[`2026-09-11`,8],[`2026-09-12`,4],[`2026-09-13`,2],[`2026-09-14`,11],[`2026-09-15`,9],[`2026-09-16`,16],[`2026-09-17`,19],[`2026-09-18`,12],[`2026-09-19`,0],[`2026-09-20`,0],[`2026-09-21`,15],[`2026-09-22`,13],[`2026-09-23`,11],[`2026-09-24`,14],[`2026-09-25`,16],[`2026-09-26`,3],[`2026-09-27`,1],[`2026-09-28`,10],[`2026-09-29`,8],[`2026-09-30`,15],[`2026-10-01`,18],[`2026-10-02`,11],[`2026-10-03`,0],[`2026-10-04`,5],[`2026-10-05`,14],[`2026-10-06`,12],[`2026-10-07`,10],[`2026-10-08`,13],[`2026-10-09`,15],[`2026-10-10`,2],[`2026-10-11`,0],[`2026-10-12`,9],[`2026-10-13`,16],[`2026-10-14`,14],[`2026-10-15`,17],[`2026-10-16`,10],[`2026-10-17`,0],[`2026-10-18`,4],[`2026-10-19`,13],[`2026-10-20`,11],[`2026-10-21`,9],[`2026-10-22`,21],[`2026-10-23`,14],[`2026-10-24`,1],[`2026-10-25`,0],[`2026-10-26`,8],[`2026-10-27`,15],[`2026-10-28`,13],[`2026-10-29`,16],[`2026-10-30`,9],[`2026-10-31`,5]]},option:{tooltip:{},visualMap:{min:0,max:24,type:`continuous`,left:0,top:0,orient:`horizontal`,itemWidth:16,itemHeight:160,text:[`24 deployments`,`0`]},calendar:{range:[`2026-07-01`,`2026-10-31`],cellSize:[`auto`,19],top:56,left:48,right:16,yearLabel:{show:!1},dayLabel:{firstDay:0}},series:[{type:`heatmap`,coordinateSystem:`calendar`,data:[[`2026-07-01`,8],[`2026-07-02`,20],[`2026-07-03`,13],[`2026-07-04`,0],[`2026-07-05`,0],[`2026-07-06`,16],[`2026-07-07`,14],[`2026-07-08`,12],[`2026-07-09`,15],[`2026-07-10`,8],[`2026-07-11`,4],[`2026-07-12`,2],[`2026-07-13`,11],[`2026-07-14`,9],[`2026-07-15`,16],[`2026-07-16`,19],[`2026-07-17`,12],[`2026-07-18`,0],[`2026-07-19`,0],[`2026-07-20`,15],[`2026-07-21`,13],[`2026-07-22`,11],[`2026-07-23`,14],[`2026-07-24`,16],[`2026-07-25`,3],[`2026-07-26`,1],[`2026-07-27`,10],[`2026-07-28`,8],[`2026-07-29`,15],[`2026-07-30`,18],[`2026-07-31`,11],[`2026-08-01`,0],[`2026-08-02`,5],[`2026-08-03`,14],[`2026-08-04`,12],[`2026-08-05`,10],[`2026-08-06`,13],[`2026-08-07`,15],[`2026-08-08`,2],[`2026-08-09`,0],[`2026-08-10`,9],[`2026-08-11`,16],[`2026-08-12`,14],[`2026-08-13`,17],[`2026-08-14`,10],[`2026-08-15`,0],[`2026-08-16`,4],[`2026-08-17`,13],[`2026-08-18`,11],[`2026-08-19`,9],[`2026-08-20`,21],[`2026-08-21`,14],[`2026-08-22`,1],[`2026-08-23`,0],[`2026-08-24`,8],[`2026-08-25`,15],[`2026-08-26`,13],[`2026-08-27`,16],[`2026-08-28`,9],[`2026-08-29`,5],[`2026-08-30`,3],[`2026-08-31`,12],[`2026-09-01`,10],[`2026-09-02`,8],[`2026-09-03`,20],[`2026-09-04`,13],[`2026-09-05`,0],[`2026-09-06`,0],[`2026-09-07`,16],[`2026-09-08`,14],[`2026-09-09`,12],[`2026-09-10`,15],[`2026-09-11`,8],[`2026-09-12`,4],[`2026-09-13`,2],[`2026-09-14`,11],[`2026-09-15`,9],[`2026-09-16`,16],[`2026-09-17`,19],[`2026-09-18`,12],[`2026-09-19`,0],[`2026-09-20`,0],[`2026-09-21`,15],[`2026-09-22`,13],[`2026-09-23`,11],[`2026-09-24`,14],[`2026-09-25`,16],[`2026-09-26`,3],[`2026-09-27`,1],[`2026-09-28`,10],[`2026-09-29`,8],[`2026-09-30`,15],[`2026-10-01`,18],[`2026-10-02`,11],[`2026-10-03`,0],[`2026-10-04`,5],[`2026-10-05`,14],[`2026-10-06`,12],[`2026-10-07`,10],[`2026-10-08`,13],[`2026-10-09`,15],[`2026-10-10`,2],[`2026-10-11`,0],[`2026-10-12`,9],[`2026-10-13`,16],[`2026-10-14`,14],[`2026-10-15`,17],[`2026-10-16`,10],[`2026-10-17`,0],[`2026-10-18`,4],[`2026-10-19`,13],[`2026-10-20`,11],[`2026-10-21`,9],[`2026-10-22`,21],[`2026-10-23`,14],[`2026-10-24`,1],[`2026-10-25`,0],[`2026-10-26`,8],[`2026-10-27`,15],[`2026-10-28`,13],[`2026-10-29`,16],[`2026-10-30`,9],[`2026-10-31`,5]]}]},innerHTML:``},parameters:{confection:{tag:`cf-echart`}}},ui=[`Sample1`,`Sample2`,`Sample3`],si.parameters={...si.parameters,docs:{...si.parameters?.docs,source:{originalSource:`{
  "name": "Line chart of tickets by project",
  "args": {
    "colorStart": 1,
    "description": "Booking opened the most tickets in every month.",
    "heading": "Helpdesk tickets by project",
    "height": "md",
    "hideHeading": false,
    "table": {
      "columns": [
        "Month",
        "Records team",
        "Orders",
        "Storefront",
        "Booking"
      ],
      "rows": [
        [
          "Nov",
          40,
          61,
          70,
          91
        ],
        [
          "Dec",
          47,
          57,
          79,
          89
        ],
        [
          "Jan",
          54,
          65,
          76,
          99
        ],
        [
          "Feb",
          49,
          73,
          85,
          97
        ],
        [
          "Mar",
          56,
          69,
          94,
          107
        ],
        [
          "Apr",
          51,
          77,
          91,
          117
        ],
        [
          "May",
          58,
          73,
          100,
          115
        ],
        [
          "Jun",
          65,
          81,
          97,
          125
        ],
        [
          "Jul",
          60,
          89,
          106,
          123
        ],
        [
          "Aug",
          67,
          85,
          115,
          133
        ],
        [
          "Sep",
          62,
          93,
          112,
          143
        ],
        [
          "Oct",
          69,
          89,
          121,
          141
        ]
      ]
    },
    "option": {
      "legend": {
        "data": [
          "Records team",
          "Orders",
          "Storefront",
          "Booking"
        ]
      },
      "tooltip": {
        "trigger": "axis"
      },
      "xAxis": {
        "type": "category",
        "data": [
          "Nov",
          "Dec",
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct"
        ]
      },
      "yAxis": {
        "type": "value"
      },
      "series": [
        {
          "name": "Records team",
          "type": "line",
          "data": [
            40,
            47,
            54,
            49,
            56,
            51,
            58,
            65,
            60,
            67,
            62,
            69
          ]
        },
        {
          "name": "Orders",
          "type": "line",
          "data": [
            61,
            57,
            65,
            73,
            69,
            77,
            73,
            81,
            89,
            85,
            93,
            89
          ]
        },
        {
          "name": "Storefront",
          "type": "line",
          "data": [
            70,
            79,
            76,
            85,
            94,
            91,
            100,
            97,
            106,
            115,
            112,
            121
          ]
        },
        {
          "name": "Booking",
          "type": "line",
          "data": [
            91,
            89,
            99,
            97,
            107,
            117,
            115,
            125,
            123,
            133,
            143,
            141
          ]
        }
      ]
    },
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-echart"
    }
  }
}`,...si.parameters?.docs?.source}}},ci.parameters={...ci.parameters,docs:{...ci.parameters?.docs,source:{originalSource:`{
  "name": "Spend flow, large, color start 3",
  "args": {
    "colorStart": 3,
    "description": "Virtual machines and Data warehouse took the largest shares of the October bill.",
    "heading": "Monthly cloud spend from 5 projects to 5 services, October 2026",
    "height": "lg",
    "hideHeading": false,
    "table": {
      "columns": [
        "Project",
        "Virtual machines",
        "Containers",
        "Data warehouse",
        "Object storage",
        "Networking",
        "Total"
      ],
      "rows": [
        [
          "Records team",
          "$41,200",
          "$28,600",
          "$36,400",
          "$12,800",
          "$9,700",
          "$128,700"
        ],
        [
          "Orders",
          "$33,800",
          "$19,400",
          "$27,100",
          "$9,900",
          "$8,300",
          "$98,500"
        ],
        [
          "Storefront",
          "$52,600",
          "$24,300",
          "$31,500",
          "$21,800",
          "$14,200",
          "$144,400"
        ],
        [
          "Booking",
          "$47,300",
          "$31,800",
          "$38,900",
          "$16,200",
          "$12,600",
          "$146,800"
        ],
        [
          "Platform",
          "$29,400",
          "$22,100",
          "$18,700",
          "$14,300",
          "$18,900",
          "$103,400"
        ]
      ]
    },
    "option": {
      "tooltip": {
        "trigger": "item"
      },
      "series": [
        {
          "type": "sankey",
          "left": 120,
          "right": 110,
          "top": 8,
          "bottom": 8,
          "emphasis": {
            "focus": "adjacency"
          },
          "data": [
            {
              "name": "Records team"
            },
            {
              "name": "Orders"
            },
            {
              "name": "Storefront"
            },
            {
              "name": "Booking"
            },
            {
              "name": "Platform"
            },
            {
              "name": "Virtual machines"
            },
            {
              "name": "Containers"
            },
            {
              "name": "Data warehouse"
            },
            {
              "name": "Object storage"
            },
            {
              "name": "Networking"
            }
          ],
          "links": [
            {
              "source": "Records team",
              "target": "Virtual machines",
              "value": 41200
            },
            {
              "source": "Records team",
              "target": "Containers",
              "value": 28600
            },
            {
              "source": "Records team",
              "target": "Data warehouse",
              "value": 36400
            },
            {
              "source": "Records team",
              "target": "Object storage",
              "value": 12800
            },
            {
              "source": "Records team",
              "target": "Networking",
              "value": 9700
            },
            {
              "source": "Orders",
              "target": "Virtual machines",
              "value": 33800
            },
            {
              "source": "Orders",
              "target": "Containers",
              "value": 19400
            },
            {
              "source": "Orders",
              "target": "Data warehouse",
              "value": 27100
            },
            {
              "source": "Orders",
              "target": "Object storage",
              "value": 9900
            },
            {
              "source": "Orders",
              "target": "Networking",
              "value": 8300
            },
            {
              "source": "Storefront",
              "target": "Virtual machines",
              "value": 52600
            },
            {
              "source": "Storefront",
              "target": "Containers",
              "value": 24300
            },
            {
              "source": "Storefront",
              "target": "Data warehouse",
              "value": 31500
            },
            {
              "source": "Storefront",
              "target": "Object storage",
              "value": 21800
            },
            {
              "source": "Storefront",
              "target": "Networking",
              "value": 14200
            },
            {
              "source": "Booking",
              "target": "Virtual machines",
              "value": 47300
            },
            {
              "source": "Booking",
              "target": "Containers",
              "value": 31800
            },
            {
              "source": "Booking",
              "target": "Data warehouse",
              "value": 38900
            },
            {
              "source": "Booking",
              "target": "Object storage",
              "value": 16200
            },
            {
              "source": "Booking",
              "target": "Networking",
              "value": 12600
            },
            {
              "source": "Platform",
              "target": "Virtual machines",
              "value": 29400
            },
            {
              "source": "Platform",
              "target": "Containers",
              "value": 22100
            },
            {
              "source": "Platform",
              "target": "Data warehouse",
              "value": 18700
            },
            {
              "source": "Platform",
              "target": "Object storage",
              "value": 14300
            },
            {
              "source": "Platform",
              "target": "Networking",
              "value": 18900
            }
          ]
        }
      ]
    },
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-echart"
    }
  }
}`,...ci.parameters?.docs?.source}}},li.parameters={...li.parameters,docs:{...li.parameters?.docs,source:{originalSource:`{
  "name": "Calendar heatmap, heading hidden, small",
  "args": {
    "colorStart": 1,
    "description": "Deployments peak on Thursdays and drop on weekends.",
    "heading": "Daily deployments, July to October 2026",
    "height": "sm",
    "hideHeading": true,
    "table": {
      "columns": [
        "Date",
        "Deployments"
      ],
      "rows": [
        [
          "2026-07-01",
          8
        ],
        [
          "2026-07-02",
          20
        ],
        [
          "2026-07-03",
          13
        ],
        [
          "2026-07-04",
          0
        ],
        [
          "2026-07-05",
          0
        ],
        [
          "2026-07-06",
          16
        ],
        [
          "2026-07-07",
          14
        ],
        [
          "2026-07-08",
          12
        ],
        [
          "2026-07-09",
          15
        ],
        [
          "2026-07-10",
          8
        ],
        [
          "2026-07-11",
          4
        ],
        [
          "2026-07-12",
          2
        ],
        [
          "2026-07-13",
          11
        ],
        [
          "2026-07-14",
          9
        ],
        [
          "2026-07-15",
          16
        ],
        [
          "2026-07-16",
          19
        ],
        [
          "2026-07-17",
          12
        ],
        [
          "2026-07-18",
          0
        ],
        [
          "2026-07-19",
          0
        ],
        [
          "2026-07-20",
          15
        ],
        [
          "2026-07-21",
          13
        ],
        [
          "2026-07-22",
          11
        ],
        [
          "2026-07-23",
          14
        ],
        [
          "2026-07-24",
          16
        ],
        [
          "2026-07-25",
          3
        ],
        [
          "2026-07-26",
          1
        ],
        [
          "2026-07-27",
          10
        ],
        [
          "2026-07-28",
          8
        ],
        [
          "2026-07-29",
          15
        ],
        [
          "2026-07-30",
          18
        ],
        [
          "2026-07-31",
          11
        ],
        [
          "2026-08-01",
          0
        ],
        [
          "2026-08-02",
          5
        ],
        [
          "2026-08-03",
          14
        ],
        [
          "2026-08-04",
          12
        ],
        [
          "2026-08-05",
          10
        ],
        [
          "2026-08-06",
          13
        ],
        [
          "2026-08-07",
          15
        ],
        [
          "2026-08-08",
          2
        ],
        [
          "2026-08-09",
          0
        ],
        [
          "2026-08-10",
          9
        ],
        [
          "2026-08-11",
          16
        ],
        [
          "2026-08-12",
          14
        ],
        [
          "2026-08-13",
          17
        ],
        [
          "2026-08-14",
          10
        ],
        [
          "2026-08-15",
          0
        ],
        [
          "2026-08-16",
          4
        ],
        [
          "2026-08-17",
          13
        ],
        [
          "2026-08-18",
          11
        ],
        [
          "2026-08-19",
          9
        ],
        [
          "2026-08-20",
          21
        ],
        [
          "2026-08-21",
          14
        ],
        [
          "2026-08-22",
          1
        ],
        [
          "2026-08-23",
          0
        ],
        [
          "2026-08-24",
          8
        ],
        [
          "2026-08-25",
          15
        ],
        [
          "2026-08-26",
          13
        ],
        [
          "2026-08-27",
          16
        ],
        [
          "2026-08-28",
          9
        ],
        [
          "2026-08-29",
          5
        ],
        [
          "2026-08-30",
          3
        ],
        [
          "2026-08-31",
          12
        ],
        [
          "2026-09-01",
          10
        ],
        [
          "2026-09-02",
          8
        ],
        [
          "2026-09-03",
          20
        ],
        [
          "2026-09-04",
          13
        ],
        [
          "2026-09-05",
          0
        ],
        [
          "2026-09-06",
          0
        ],
        [
          "2026-09-07",
          16
        ],
        [
          "2026-09-08",
          14
        ],
        [
          "2026-09-09",
          12
        ],
        [
          "2026-09-10",
          15
        ],
        [
          "2026-09-11",
          8
        ],
        [
          "2026-09-12",
          4
        ],
        [
          "2026-09-13",
          2
        ],
        [
          "2026-09-14",
          11
        ],
        [
          "2026-09-15",
          9
        ],
        [
          "2026-09-16",
          16
        ],
        [
          "2026-09-17",
          19
        ],
        [
          "2026-09-18",
          12
        ],
        [
          "2026-09-19",
          0
        ],
        [
          "2026-09-20",
          0
        ],
        [
          "2026-09-21",
          15
        ],
        [
          "2026-09-22",
          13
        ],
        [
          "2026-09-23",
          11
        ],
        [
          "2026-09-24",
          14
        ],
        [
          "2026-09-25",
          16
        ],
        [
          "2026-09-26",
          3
        ],
        [
          "2026-09-27",
          1
        ],
        [
          "2026-09-28",
          10
        ],
        [
          "2026-09-29",
          8
        ],
        [
          "2026-09-30",
          15
        ],
        [
          "2026-10-01",
          18
        ],
        [
          "2026-10-02",
          11
        ],
        [
          "2026-10-03",
          0
        ],
        [
          "2026-10-04",
          5
        ],
        [
          "2026-10-05",
          14
        ],
        [
          "2026-10-06",
          12
        ],
        [
          "2026-10-07",
          10
        ],
        [
          "2026-10-08",
          13
        ],
        [
          "2026-10-09",
          15
        ],
        [
          "2026-10-10",
          2
        ],
        [
          "2026-10-11",
          0
        ],
        [
          "2026-10-12",
          9
        ],
        [
          "2026-10-13",
          16
        ],
        [
          "2026-10-14",
          14
        ],
        [
          "2026-10-15",
          17
        ],
        [
          "2026-10-16",
          10
        ],
        [
          "2026-10-17",
          0
        ],
        [
          "2026-10-18",
          4
        ],
        [
          "2026-10-19",
          13
        ],
        [
          "2026-10-20",
          11
        ],
        [
          "2026-10-21",
          9
        ],
        [
          "2026-10-22",
          21
        ],
        [
          "2026-10-23",
          14
        ],
        [
          "2026-10-24",
          1
        ],
        [
          "2026-10-25",
          0
        ],
        [
          "2026-10-26",
          8
        ],
        [
          "2026-10-27",
          15
        ],
        [
          "2026-10-28",
          13
        ],
        [
          "2026-10-29",
          16
        ],
        [
          "2026-10-30",
          9
        ],
        [
          "2026-10-31",
          5
        ]
      ]
    },
    "option": {
      "tooltip": {},
      "visualMap": {
        "min": 0,
        "max": 24,
        "type": "continuous",
        "left": 0,
        "top": 0,
        "orient": "horizontal",
        "itemWidth": 16,
        "itemHeight": 160,
        "text": [
          "24 deployments",
          "0"
        ]
      },
      "calendar": {
        "range": [
          "2026-07-01",
          "2026-10-31"
        ],
        "cellSize": [
          "auto",
          19
        ],
        "top": 56,
        "left": 48,
        "right": 16,
        "yearLabel": {
          "show": false
        },
        "dayLabel": {
          "firstDay": 0
        }
      },
      "series": [
        {
          "type": "heatmap",
          "coordinateSystem": "calendar",
          "data": [
            [
              "2026-07-01",
              8
            ],
            [
              "2026-07-02",
              20
            ],
            [
              "2026-07-03",
              13
            ],
            [
              "2026-07-04",
              0
            ],
            [
              "2026-07-05",
              0
            ],
            [
              "2026-07-06",
              16
            ],
            [
              "2026-07-07",
              14
            ],
            [
              "2026-07-08",
              12
            ],
            [
              "2026-07-09",
              15
            ],
            [
              "2026-07-10",
              8
            ],
            [
              "2026-07-11",
              4
            ],
            [
              "2026-07-12",
              2
            ],
            [
              "2026-07-13",
              11
            ],
            [
              "2026-07-14",
              9
            ],
            [
              "2026-07-15",
              16
            ],
            [
              "2026-07-16",
              19
            ],
            [
              "2026-07-17",
              12
            ],
            [
              "2026-07-18",
              0
            ],
            [
              "2026-07-19",
              0
            ],
            [
              "2026-07-20",
              15
            ],
            [
              "2026-07-21",
              13
            ],
            [
              "2026-07-22",
              11
            ],
            [
              "2026-07-23",
              14
            ],
            [
              "2026-07-24",
              16
            ],
            [
              "2026-07-25",
              3
            ],
            [
              "2026-07-26",
              1
            ],
            [
              "2026-07-27",
              10
            ],
            [
              "2026-07-28",
              8
            ],
            [
              "2026-07-29",
              15
            ],
            [
              "2026-07-30",
              18
            ],
            [
              "2026-07-31",
              11
            ],
            [
              "2026-08-01",
              0
            ],
            [
              "2026-08-02",
              5
            ],
            [
              "2026-08-03",
              14
            ],
            [
              "2026-08-04",
              12
            ],
            [
              "2026-08-05",
              10
            ],
            [
              "2026-08-06",
              13
            ],
            [
              "2026-08-07",
              15
            ],
            [
              "2026-08-08",
              2
            ],
            [
              "2026-08-09",
              0
            ],
            [
              "2026-08-10",
              9
            ],
            [
              "2026-08-11",
              16
            ],
            [
              "2026-08-12",
              14
            ],
            [
              "2026-08-13",
              17
            ],
            [
              "2026-08-14",
              10
            ],
            [
              "2026-08-15",
              0
            ],
            [
              "2026-08-16",
              4
            ],
            [
              "2026-08-17",
              13
            ],
            [
              "2026-08-18",
              11
            ],
            [
              "2026-08-19",
              9
            ],
            [
              "2026-08-20",
              21
            ],
            [
              "2026-08-21",
              14
            ],
            [
              "2026-08-22",
              1
            ],
            [
              "2026-08-23",
              0
            ],
            [
              "2026-08-24",
              8
            ],
            [
              "2026-08-25",
              15
            ],
            [
              "2026-08-26",
              13
            ],
            [
              "2026-08-27",
              16
            ],
            [
              "2026-08-28",
              9
            ],
            [
              "2026-08-29",
              5
            ],
            [
              "2026-08-30",
              3
            ],
            [
              "2026-08-31",
              12
            ],
            [
              "2026-09-01",
              10
            ],
            [
              "2026-09-02",
              8
            ],
            [
              "2026-09-03",
              20
            ],
            [
              "2026-09-04",
              13
            ],
            [
              "2026-09-05",
              0
            ],
            [
              "2026-09-06",
              0
            ],
            [
              "2026-09-07",
              16
            ],
            [
              "2026-09-08",
              14
            ],
            [
              "2026-09-09",
              12
            ],
            [
              "2026-09-10",
              15
            ],
            [
              "2026-09-11",
              8
            ],
            [
              "2026-09-12",
              4
            ],
            [
              "2026-09-13",
              2
            ],
            [
              "2026-09-14",
              11
            ],
            [
              "2026-09-15",
              9
            ],
            [
              "2026-09-16",
              16
            ],
            [
              "2026-09-17",
              19
            ],
            [
              "2026-09-18",
              12
            ],
            [
              "2026-09-19",
              0
            ],
            [
              "2026-09-20",
              0
            ],
            [
              "2026-09-21",
              15
            ],
            [
              "2026-09-22",
              13
            ],
            [
              "2026-09-23",
              11
            ],
            [
              "2026-09-24",
              14
            ],
            [
              "2026-09-25",
              16
            ],
            [
              "2026-09-26",
              3
            ],
            [
              "2026-09-27",
              1
            ],
            [
              "2026-09-28",
              10
            ],
            [
              "2026-09-29",
              8
            ],
            [
              "2026-09-30",
              15
            ],
            [
              "2026-10-01",
              18
            ],
            [
              "2026-10-02",
              11
            ],
            [
              "2026-10-03",
              0
            ],
            [
              "2026-10-04",
              5
            ],
            [
              "2026-10-05",
              14
            ],
            [
              "2026-10-06",
              12
            ],
            [
              "2026-10-07",
              10
            ],
            [
              "2026-10-08",
              13
            ],
            [
              "2026-10-09",
              15
            ],
            [
              "2026-10-10",
              2
            ],
            [
              "2026-10-11",
              0
            ],
            [
              "2026-10-12",
              9
            ],
            [
              "2026-10-13",
              16
            ],
            [
              "2026-10-14",
              14
            ],
            [
              "2026-10-15",
              17
            ],
            [
              "2026-10-16",
              10
            ],
            [
              "2026-10-17",
              0
            ],
            [
              "2026-10-18",
              4
            ],
            [
              "2026-10-19",
              13
            ],
            [
              "2026-10-20",
              11
            ],
            [
              "2026-10-21",
              9
            ],
            [
              "2026-10-22",
              21
            ],
            [
              "2026-10-23",
              14
            ],
            [
              "2026-10-24",
              1
            ],
            [
              "2026-10-25",
              0
            ],
            [
              "2026-10-26",
              8
            ],
            [
              "2026-10-27",
              15
            ],
            [
              "2026-10-28",
              13
            ],
            [
              "2026-10-29",
              16
            ],
            [
              "2026-10-30",
              9
            ],
            [
              "2026-10-31",
              5
            ]
          ]
        }
      ]
    },
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-echart"
    }
  }
}`,...li.parameters?.docs?.source}}}})))()}var fi=t({Sample1:()=>mi,Sample2:()=>hi,Sample3:()=>gi,__namedExportsOrder:()=>_i,default:()=>pi}),pi,mi,hi,gi,_i;function ea(){return(ea=e((()=>{n(),pi={render:r,title:`Components/Data visualization/Funnel chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the column of stages in the table of the data. Without it, the text `stage` of the language of the page: "Stage" in English.',table:{category:`Settings`,type:{summary:`string`}}},color:{control:`number`,name:`color`,description:`The categorical color of the bars, from 1 to 8.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:'The name of the column of values in the table of the data. Without it, the text `value` of the language of the page: "Value" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-funnel-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a stage becomes the active reading, by pointer or keyboard. detail: { index, label, value }.`,control:!1,table:{category:`Events`,type:{summary:`FunnelPointFocus`}}},"cf-funnel-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:'A chart that shows how many remain at each stage of a process, as centered bars whose widths follow the values. `data` is \\[{ label, value }], first stage first. Each stage also shows its share of the first stage. A stage without a value has no bar and reads "No data".\n\n`<cf-funnel-chart>`'}},confection:{guidance:`## When to use

- Show how many people or items remain at each step of a process that they go through in order, such as a purchase, an application, or a permit request.
- Show which step loses the most, so the team knows where to look first.
- The process has 3 to 8 steps, and every item starts at the first one.

## When not to use

- The categories are not steps of one process: use [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs).
- The parts add up to a whole: use [\`pyramid-chart\`](?path=/docs/components-data-visualization-pyramid-chart--docs), [\`donut-chart\`](?path=/docs/components-data-visualization-donut-chart--docs), or [\`proportion-bar\`](?path=/docs/components-data-visualization-proportion-bar--docs).
- The chart shows gains and losses that lead to a total: use [\`waterfall-chart\`](?path=/docs/components-data-visualization-waterfall-chart--docs).
- Items can skip a step or go back, so a later step can be larger than an earlier one: use [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs).
- The chart compares two funnels: use [\`grouped-bar-chart\`](?path=/docs/components-data-visualization-grouped-bar-chart--docs) with one series for each.

## Content rules

1. Name the chart for the process: "Online orders, from visit to purchase".
2. Write the summary as one sentence that names the result or the largest loss: "One visitor in ten bought something."
3. Give the steps in the order they happen. Never sort them by size.
4. Name each step for what happened in it, with a verb in the past: "Added to cart", "Started checkout".
5. Count the same thing at every step. Do not count visits in one step and people in the next.
6. Keep a step that has no value in its place. The chart shows "No data" there.
7. Say in the page what period the numbers cover.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds every value and share.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each stage.
- 1.4.1 Use of color: the chart has one color. The width of a bar and the text beside it show the value.
- 1.4.3 Contrast (minimum): names, values, shares, and the summary meet 4.5:1 and use text tokens.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and long names wrap.
- 1.4.11 Non-text contrast: bars meet 3:1 against the surface in both modes. The faint slopes between the bars repeat what the bars show.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats what the reading and the table also give.
- 2.1.1 Keyboard: every stage is reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing in the chart is animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- Forced colors: bars draw in \`CanvasText\`, and the slopes become outlines.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its stages.

## Related items

- [\`chart-card\`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds the chart, its title, takeaway, and freshness line.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs): the parts it reuses.
- [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs): one value for each category, in any order.
- [\`waterfall-chart\`](?path=/docs/components-data-visualization-waterfall-chart--docs): how gains and losses lead from one total to another.
- [\`stepper\`](?path=/docs/components-navigation-stepper--docs): the steps of a process that the reader is in.`,components:{"cf-funnel-chart":{attributes:{categoryLabel:`category-label`,color:`color`,format:`format`,hideTable:`hide-table`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`,valueLabel:`value-label`},defaults:{color:1,data:[],format:`number`,hideTable:!1,label:``,size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},mi={name:`Online orders, from visit to purchase`,args:{color:1,data:[{label:`Visited the store`,value:12400},{label:`Viewed a product`,value:7900},{label:`Added to cart`,value:3100},{label:`Started checkout`,value:1850},{label:`Bought`,value:1240}],format:`number`,hideTable:!1,label:`Online orders, from visit to purchase`,size:`md`,skeletonActive:!1,summary:`One visitor in ten bought something. The largest loss is between viewing a product and adding it to the cart.`,unit:``,valueLabel:`Visitors`,innerHTML:``},parameters:{confection:{tag:`cf-funnel-chart`}}},hi={name:`Job applications by step, one with no data, large`,args:{color:4,data:[{label:`Applied`,value:320},{label:`Phone call`,value:96},{label:`Work sample`,value:null},{label:`Interview`,value:24},{label:`Offer`,value:3}],format:`number`,hideTable:!1,label:`Job applications by step`,size:`lg`,skeletonActive:!1,summary:`Three of 320 applicants received an offer. The work sample step has no data.`,unit:``,categoryLabel:`Step`,valueLabel:`Applicants`,innerHTML:``},parameters:{confection:{tag:`cf-funnel-chart`}}},gi={name:`Permit requests by step, small`,args:{color:2,data:[{label:`Received`,value:840},{label:`Complete`,value:655},{label:`Approved`,value:610}],format:`number`,hideTable:!1,label:`Permit requests by step`,size:`sm`,skeletonActive:!1,summary:`Most requests that were complete were also approved.`,unit:``,categoryLabel:`Step`,valueLabel:`Requests`,innerHTML:``},parameters:{confection:{tag:`cf-funnel-chart`}}},_i=[`Sample1`,`Sample2`,`Sample3`],mi.parameters={...mi.parameters,docs:{...mi.parameters?.docs,source:{originalSource:`{
  "name": "Online orders, from visit to purchase",
  "args": {
    "color": 1,
    "data": [
      {
        "label": "Visited the store",
        "value": 12400
      },
      {
        "label": "Viewed a product",
        "value": 7900
      },
      {
        "label": "Added to cart",
        "value": 3100
      },
      {
        "label": "Started checkout",
        "value": 1850
      },
      {
        "label": "Bought",
        "value": 1240
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Online orders, from visit to purchase",
    "size": "md",
    "skeletonActive": false,
    "summary": "One visitor in ten bought something. The largest loss is between viewing a product and adding it to the cart.",
    "unit": "",
    "valueLabel": "Visitors",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-funnel-chart"
    }
  }
}`,...mi.parameters?.docs?.source}}},hi.parameters={...hi.parameters,docs:{...hi.parameters?.docs,source:{originalSource:`{
  "name": "Job applications by step, one with no data, large",
  "args": {
    "color": 4,
    "data": [
      {
        "label": "Applied",
        "value": 320
      },
      {
        "label": "Phone call",
        "value": 96
      },
      {
        "label": "Work sample",
        "value": null
      },
      {
        "label": "Interview",
        "value": 24
      },
      {
        "label": "Offer",
        "value": 3
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Job applications by step",
    "size": "lg",
    "skeletonActive": false,
    "summary": "Three of 320 applicants received an offer. The work sample step has no data.",
    "unit": "",
    "categoryLabel": "Step",
    "valueLabel": "Applicants",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-funnel-chart"
    }
  }
}`,...hi.parameters?.docs?.source}}},gi.parameters={...gi.parameters,docs:{...gi.parameters?.docs,source:{originalSource:`{
  "name": "Permit requests by step, small",
  "args": {
    "color": 2,
    "data": [
      {
        "label": "Received",
        "value": 840
      },
      {
        "label": "Complete",
        "value": 655
      },
      {
        "label": "Approved",
        "value": 610
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Permit requests by step",
    "size": "sm",
    "skeletonActive": false,
    "summary": "Most requests that were complete were also approved.",
    "unit": "",
    "categoryLabel": "Step",
    "valueLabel": "Requests",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-funnel-chart"
    }
  }
}`,...gi.parameters?.docs?.source}}}})))()}var ta=t({Sample1:()=>ra,Sample2:()=>ia,Sample3:()=>aa,__namedExportsOrder:()=>oa,default:()=>na}),na,ra,ia,aa,oa;function sa(){return(sa=e((()=>{n(),na={render:r,title:`Components/Data visualization/Gantt chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},dependencies:{control:`boolean`,name:`dependencies`,description:`Draws the connectors between a task and the tasks it depends on.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`true`}}},emptyHeading:{control:`text`,name:`emptyHeading`,description:'The heading shown when there is nothing to show. Without it, the text `noTasks` of the language of the page: "No tasks in this plan" in English.',table:{category:`Settings`,type:{summary:`string`}}},emptyText:{control:`text`,name:`emptyText`,description:`The text shown when there is nothing to show.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},phases:{control:`object`,name:`phases`,description:`The groups of tasks, each with a key, a label, and a categorical color.`,table:{category:`Settings`,type:{summary:`GanttPhase[]`,detail:`export interface GanttPhase {
  key?: string;
  label: string;
  slot?: number;
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},tasks:{control:`object`,name:`tasks`,description:`The tasks to show, as a list.`,table:{category:`Settings`,type:{summary:`GanttTask[]`,detail:`export interface GanttTask {
  id: string;
  label: string;
  phase?: string;
  start: string;
  end?: string;
  progress?: number | null;
  dependsOn?: string[];
  milestone?: boolean;
}`},defaultValue:{summary:`[]`}}},today:{control:`text`,name:`today`,description:`The date that Today marks, as YYYY-MM-DD. The default is the current date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-gantt-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a task becomes the active reading, by pointer or keyboard. detail: { index, ...task }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; } & Partial<GanttTask>`}}},"cf-gantt-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A chart that shows tasks as horizontal bars on a date axis, grouped by phase, with today marked. `tasks` is \\[{ id, label, phase, start, end, progress, dependsOn, milestone }], with dates as `YYYY-MM-DD`; a milestone has only a start. `phases` is \\[{ key, label, slot }], and each phase takes the categorical color of its position or its `slot`. A wide container shows a task list column beside the bars; a narrow one shows each task name above its bar.\n\n`<cf-gantt-chart>`"}},confection:{guidance:`## When to use

- A project plan of 5 to 40 tasks with start and end dates, such as the migration of an account workload to service in phases.
- A schedule where the order of tasks matters, with optional dependencies between them.
- A status report that shows progress for each task.

## When not to use

- A plan of initiatives by quarter with no task detail: use [\`roadmap-chart\`](?path=/docs/components-data-visualization-roadmap-chart--docs).
- A short list of dated events: use [\`timeline-slide\`](?path=/docs/components-slides-timeline-slide--docs) or an ordered list.
- Work remaining over time: use [\`burn-down-chart\`](?path=/docs/components-data-visualization-burn-down-chart--docs).
- More than 40 tasks: show one gantt chart for each phase.

## Content rules

1. The \`label\` states the plan and the period: "Workload migration plan, 2026 to 2027".
2. Task names start with a verb: "Move the storefront portal". A name wraps to 2 lines in the list column, which is at most a third of the width, and is cut with an ellipsis only when 2 lines are not enough; the full name is in the tooltip and the table.
3. Phase names say what the phase is: "Landing zone", "Wave 1: storefront and invoices".
4. The \`summary\` is one sentence with a figure and a date: "Wave 1 is on schedule, and its go-live is December 7, 2026."
5. Dates are written "Mar 2 to Apr 24" in narrow rows and "March 2, 2026 to April 24, 2026" in the tooltip and the table.

## Accessibility

- 1.1.1 Non-text content: the plot is \`aria-hidden\`. The \`summary\` states the finding, and the data table holds every task with its dates, progress, and dependencies as text.
- 1.3.1 Info and relationships: the chart is a \`figure\`. The plot is a labelled group that is described by the summary.
- 1.4.1 Use of color: phase names are in the legend and the table. Progress is a share of the bar and a number in the table. Milestones are diamonds.
- 1.4.11 Non-text contrast: each phase color has at least 3:1 contrast with the surface in both modes, and the bar outline carries the bar edge.
- 2.1.1 Keyboard: every task can be read with the arrow keys.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): the table disclosure is at least 24 px tall. Rows are read by hover and focus only.
- 4.1.3 Status messages: the live region announces each task reading.
- ARIA pattern: None. The plot is a \`group\` with a name, and the live region announces readings.

## Related items

- [\`roadmap-chart\`](?path=/docs/components-data-visualization-roadmap-chart--docs): initiatives by quarter, without task detail.
- [\`reference-line\`](?path=/docs/components-data-visualization-reference-line--docs): the today line.
- [\`chart-empty-state\`](?path=/docs/components-data-visualization-chart-empty-state--docs): the display when there are no tasks.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs), [\`legend\`](?path=/docs/components-data-display-legend--docs): the parts it reuses.
- [\`phased-plan-sequence\`](?path=/docs/components-slides-phased-plan-sequence--docs): the layout that places a plan next to its phases.
- [\`chart-with-table-fallback\`](?path=/docs/components-data-visualization-chart-with-table-fallback--docs): the rules for the summary and the data table.`,components:{"cf-gantt-chart":{attributes:{dependencies:`dependencies`,emptyHeading:`empty-heading`,emptyText:`empty-text`,format:`format`,hideTable:`hide-table`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,today:`today`,unit:`unit`},defaults:{data:[],dependencies:!0,emptyText:``,format:`number`,hideTable:!1,label:``,phases:[],size:`md`,skeletonActive:!1,summary:``,tasks:[],today:``,unit:``}}},events:[`cf-point-focus`]}}},ra={name:`Migration plan with 5 phases`,args:{data:[],dependencies:!0,emptyText:``,format:`number`,hideTable:!1,label:`Workload migration plan, 2026 to 2027`,phases:[{key:`assess`,label:`Assess`},{key:`landing`,label:`Landing zone`},{key:`wave1`,label:`Wave 1: storefront and invoices`},{key:`wave2`,label:`Wave 2: orders and bookings`},{key:`retire`,label:`Retire on-premises`}],size:`md`,skeletonActive:!1,summary:`Wave 1 is on schedule: the storefront portal is 85% complete and the Wave 1 go-live is December 7, 2026. Wave 2 starts January 11, 2027.`,tasks:[{id:`a1`,phase:`assess`,label:`Inventory on-premises workloads`,start:`2026-01-12`,end:`2026-02-20`,progress:100},{id:`a2`,phase:`assess`,label:`Classify data and set targets`,start:`2026-02-09`,end:`2026-03-27`,progress:100,dependsOn:[`a1`]},{id:`a3`,phase:`assess`,label:`Approve the migration plan`,start:`2026-03-31`,milestone:!0,dependsOn:[`a2`]},{id:`l1`,phase:`landing`,label:`Create the project folder and projects`,start:`2026-04-06`,end:`2026-04-30`,progress:100,dependsOn:[`a3`]},{id:`l2`,phase:`landing`,label:`Connect the network to the hub`,start:`2026-05-04`,end:`2026-06-12`,progress:100,dependsOn:[`l1`]},{id:`l3`,phase:`landing`,label:`Set up identity and access`,start:`2026-05-04`,end:`2026-06-26`,progress:100,dependsOn:[`l1`]},{id:`l4`,phase:`landing`,label:`Security review of the landing zone`,start:`2026-06-29`,end:`2026-07-24`,progress:100,dependsOn:[`l2`,`l3`]},{id:`w1a`,phase:`wave1`,label:`Move the invoices database`,start:`2026-08-03`,end:`2026-09-18`,progress:100,dependsOn:[`l4`]},{id:`w1b`,phase:`wave1`,label:`Move the storefront portal`,start:`2026-08-24`,end:`2026-11-13`,progress:85,dependsOn:[`l4`]},{id:`w1c`,phase:`wave1`,label:`Rehearse the cutover`,start:`2026-11-16`,end:`2026-11-25`,progress:0,dependsOn:[`w1b`]},{id:`w1d`,phase:`wave1`,label:`Wave 1 go-live`,start:`2026-12-07`,milestone:!0,dependsOn:[`w1c`]},{id:`w2a`,phase:`wave2`,label:`Move the order application`,start:`2027-01-11`,end:`2027-04-02`,progress:0,dependsOn:[`w1d`]},{id:`w2b`,phase:`wave2`,label:`Move the booking system`,start:`2027-02-01`,end:`2027-05-14`,progress:0,dependsOn:[`w1d`]},{id:`w2c`,phase:`wave2`,label:`Wave 2 go-live`,start:`2027-06-07`,milestone:!0,dependsOn:[`w2a`,`w2b`]},{id:`d1`,phase:`retire`,label:`Retire on-premises hosting`,start:`2027-07-05`,end:`2027-09-24`,progress:0,dependsOn:[`w2c`]},{id:`d2`,phase:`retire`,label:`Close the migration program`,start:`2027-09-30`,milestone:!0,dependsOn:[`d1`]}],today:`2026-10-31`,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-gantt-chart`}}},ia={name:`Without dependency connectors`,args:{data:[],dependencies:!1,emptyText:``,format:`number`,hideTable:!1,label:`Workload migration plan, 2026 to 2027`,phases:[{key:`assess`,label:`Assess`},{key:`landing`,label:`Landing zone`},{key:`wave1`,label:`Wave 1: storefront and invoices`},{key:`wave2`,label:`Wave 2: orders and bookings`},{key:`retire`,label:`Retire on-premises`}],size:`md`,skeletonActive:!1,summary:`The plan finishes on September 30, 2027. The landing zone is complete.`,tasks:[{id:`a1`,phase:`assess`,label:`Inventory on-premises workloads`,start:`2026-01-12`,end:`2026-02-20`,progress:100},{id:`a2`,phase:`assess`,label:`Classify data and set targets`,start:`2026-02-09`,end:`2026-03-27`,progress:100,dependsOn:[`a1`]},{id:`a3`,phase:`assess`,label:`Approve the migration plan`,start:`2026-03-31`,milestone:!0,dependsOn:[`a2`]},{id:`l1`,phase:`landing`,label:`Create the project folder and projects`,start:`2026-04-06`,end:`2026-04-30`,progress:100,dependsOn:[`a3`]},{id:`l2`,phase:`landing`,label:`Connect the network to the hub`,start:`2026-05-04`,end:`2026-06-12`,progress:100,dependsOn:[`l1`]},{id:`l3`,phase:`landing`,label:`Set up identity and access`,start:`2026-05-04`,end:`2026-06-26`,progress:100,dependsOn:[`l1`]},{id:`l4`,phase:`landing`,label:`Security review of the landing zone`,start:`2026-06-29`,end:`2026-07-24`,progress:100,dependsOn:[`l2`,`l3`]},{id:`w1a`,phase:`wave1`,label:`Move the invoices database`,start:`2026-08-03`,end:`2026-09-18`,progress:100,dependsOn:[`l4`]},{id:`w1b`,phase:`wave1`,label:`Move the storefront portal`,start:`2026-08-24`,end:`2026-11-13`,progress:85,dependsOn:[`l4`]},{id:`w1c`,phase:`wave1`,label:`Rehearse the cutover`,start:`2026-11-16`,end:`2026-11-25`,progress:0,dependsOn:[`w1b`]},{id:`w1d`,phase:`wave1`,label:`Wave 1 go-live`,start:`2026-12-07`,milestone:!0,dependsOn:[`w1c`]},{id:`w2a`,phase:`wave2`,label:`Move the order application`,start:`2027-01-11`,end:`2027-04-02`,progress:0,dependsOn:[`w1d`]},{id:`w2b`,phase:`wave2`,label:`Move the booking system`,start:`2027-02-01`,end:`2027-05-14`,progress:0,dependsOn:[`w1d`]},{id:`w2c`,phase:`wave2`,label:`Wave 2 go-live`,start:`2027-06-07`,milestone:!0,dependsOn:[`w2a`,`w2b`]},{id:`d1`,phase:`retire`,label:`Retire on-premises hosting`,start:`2027-07-05`,end:`2027-09-24`,progress:0,dependsOn:[`w2c`]},{id:`d2`,phase:`retire`,label:`Close the migration program`,start:`2027-09-30`,milestone:!0,dependsOn:[`d1`]}],today:`2026-10-31`,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-gantt-chart`}}},aa={name:`One phase, no groups`,args:{data:[],dependencies:!0,emptyText:``,format:`number`,hideTable:!1,label:`Wave 1 tasks`,phases:[],size:`md`,skeletonActive:!1,summary:`The invoices database move is done. The storefront portal is 85% complete.`,tasks:[{id:`w1a`,label:`Move the invoices database`,start:`2026-08-03`,end:`2026-09-18`,progress:100,dependsOn:[`l4`]},{id:`w1b`,label:`Move the storefront portal`,start:`2026-08-24`,end:`2026-11-13`,progress:85,dependsOn:[`l4`]},{id:`w1c`,label:`Rehearse the cutover`,start:`2026-11-16`,end:`2026-11-25`,progress:0,dependsOn:[`w1b`]},{id:`w1d`,label:`Wave 1 go-live`,start:`2026-12-07`,milestone:!0,dependsOn:[`w1c`]}],today:`2026-10-31`,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-gantt-chart`}}},oa=[`Sample1`,`Sample2`,`Sample3`],ra.parameters={...ra.parameters,docs:{...ra.parameters?.docs,source:{originalSource:`{
  "name": "Migration plan with 5 phases",
  "args": {
    "data": [],
    "dependencies": true,
    "emptyText": "",
    "format": "number",
    "hideTable": false,
    "label": "Workload migration plan, 2026 to 2027",
    "phases": [
      {
        "key": "assess",
        "label": "Assess"
      },
      {
        "key": "landing",
        "label": "Landing zone"
      },
      {
        "key": "wave1",
        "label": "Wave 1: storefront and invoices"
      },
      {
        "key": "wave2",
        "label": "Wave 2: orders and bookings"
      },
      {
        "key": "retire",
        "label": "Retire on-premises"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "summary": "Wave 1 is on schedule: the storefront portal is 85% complete and the Wave 1 go-live is December 7, 2026. Wave 2 starts January 11, 2027.",
    "tasks": [
      {
        "id": "a1",
        "phase": "assess",
        "label": "Inventory on-premises workloads",
        "start": "2026-01-12",
        "end": "2026-02-20",
        "progress": 100
      },
      {
        "id": "a2",
        "phase": "assess",
        "label": "Classify data and set targets",
        "start": "2026-02-09",
        "end": "2026-03-27",
        "progress": 100,
        "dependsOn": [
          "a1"
        ]
      },
      {
        "id": "a3",
        "phase": "assess",
        "label": "Approve the migration plan",
        "start": "2026-03-31",
        "milestone": true,
        "dependsOn": [
          "a2"
        ]
      },
      {
        "id": "l1",
        "phase": "landing",
        "label": "Create the project folder and projects",
        "start": "2026-04-06",
        "end": "2026-04-30",
        "progress": 100,
        "dependsOn": [
          "a3"
        ]
      },
      {
        "id": "l2",
        "phase": "landing",
        "label": "Connect the network to the hub",
        "start": "2026-05-04",
        "end": "2026-06-12",
        "progress": 100,
        "dependsOn": [
          "l1"
        ]
      },
      {
        "id": "l3",
        "phase": "landing",
        "label": "Set up identity and access",
        "start": "2026-05-04",
        "end": "2026-06-26",
        "progress": 100,
        "dependsOn": [
          "l1"
        ]
      },
      {
        "id": "l4",
        "phase": "landing",
        "label": "Security review of the landing zone",
        "start": "2026-06-29",
        "end": "2026-07-24",
        "progress": 100,
        "dependsOn": [
          "l2",
          "l3"
        ]
      },
      {
        "id": "w1a",
        "phase": "wave1",
        "label": "Move the invoices database",
        "start": "2026-08-03",
        "end": "2026-09-18",
        "progress": 100,
        "dependsOn": [
          "l4"
        ]
      },
      {
        "id": "w1b",
        "phase": "wave1",
        "label": "Move the storefront portal",
        "start": "2026-08-24",
        "end": "2026-11-13",
        "progress": 85,
        "dependsOn": [
          "l4"
        ]
      },
      {
        "id": "w1c",
        "phase": "wave1",
        "label": "Rehearse the cutover",
        "start": "2026-11-16",
        "end": "2026-11-25",
        "progress": 0,
        "dependsOn": [
          "w1b"
        ]
      },
      {
        "id": "w1d",
        "phase": "wave1",
        "label": "Wave 1 go-live",
        "start": "2026-12-07",
        "milestone": true,
        "dependsOn": [
          "w1c"
        ]
      },
      {
        "id": "w2a",
        "phase": "wave2",
        "label": "Move the order application",
        "start": "2027-01-11",
        "end": "2027-04-02",
        "progress": 0,
        "dependsOn": [
          "w1d"
        ]
      },
      {
        "id": "w2b",
        "phase": "wave2",
        "label": "Move the booking system",
        "start": "2027-02-01",
        "end": "2027-05-14",
        "progress": 0,
        "dependsOn": [
          "w1d"
        ]
      },
      {
        "id": "w2c",
        "phase": "wave2",
        "label": "Wave 2 go-live",
        "start": "2027-06-07",
        "milestone": true,
        "dependsOn": [
          "w2a",
          "w2b"
        ]
      },
      {
        "id": "d1",
        "phase": "retire",
        "label": "Retire on-premises hosting",
        "start": "2027-07-05",
        "end": "2027-09-24",
        "progress": 0,
        "dependsOn": [
          "w2c"
        ]
      },
      {
        "id": "d2",
        "phase": "retire",
        "label": "Close the migration program",
        "start": "2027-09-30",
        "milestone": true,
        "dependsOn": [
          "d1"
        ]
      }
    ],
    "today": "2026-10-31",
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-gantt-chart"
    }
  }
}`,...ra.parameters?.docs?.source}}},ia.parameters={...ia.parameters,docs:{...ia.parameters?.docs,source:{originalSource:`{
  "name": "Without dependency connectors",
  "args": {
    "data": [],
    "dependencies": false,
    "emptyText": "",
    "format": "number",
    "hideTable": false,
    "label": "Workload migration plan, 2026 to 2027",
    "phases": [
      {
        "key": "assess",
        "label": "Assess"
      },
      {
        "key": "landing",
        "label": "Landing zone"
      },
      {
        "key": "wave1",
        "label": "Wave 1: storefront and invoices"
      },
      {
        "key": "wave2",
        "label": "Wave 2: orders and bookings"
      },
      {
        "key": "retire",
        "label": "Retire on-premises"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "summary": "The plan finishes on September 30, 2027. The landing zone is complete.",
    "tasks": [
      {
        "id": "a1",
        "phase": "assess",
        "label": "Inventory on-premises workloads",
        "start": "2026-01-12",
        "end": "2026-02-20",
        "progress": 100
      },
      {
        "id": "a2",
        "phase": "assess",
        "label": "Classify data and set targets",
        "start": "2026-02-09",
        "end": "2026-03-27",
        "progress": 100,
        "dependsOn": [
          "a1"
        ]
      },
      {
        "id": "a3",
        "phase": "assess",
        "label": "Approve the migration plan",
        "start": "2026-03-31",
        "milestone": true,
        "dependsOn": [
          "a2"
        ]
      },
      {
        "id": "l1",
        "phase": "landing",
        "label": "Create the project folder and projects",
        "start": "2026-04-06",
        "end": "2026-04-30",
        "progress": 100,
        "dependsOn": [
          "a3"
        ]
      },
      {
        "id": "l2",
        "phase": "landing",
        "label": "Connect the network to the hub",
        "start": "2026-05-04",
        "end": "2026-06-12",
        "progress": 100,
        "dependsOn": [
          "l1"
        ]
      },
      {
        "id": "l3",
        "phase": "landing",
        "label": "Set up identity and access",
        "start": "2026-05-04",
        "end": "2026-06-26",
        "progress": 100,
        "dependsOn": [
          "l1"
        ]
      },
      {
        "id": "l4",
        "phase": "landing",
        "label": "Security review of the landing zone",
        "start": "2026-06-29",
        "end": "2026-07-24",
        "progress": 100,
        "dependsOn": [
          "l2",
          "l3"
        ]
      },
      {
        "id": "w1a",
        "phase": "wave1",
        "label": "Move the invoices database",
        "start": "2026-08-03",
        "end": "2026-09-18",
        "progress": 100,
        "dependsOn": [
          "l4"
        ]
      },
      {
        "id": "w1b",
        "phase": "wave1",
        "label": "Move the storefront portal",
        "start": "2026-08-24",
        "end": "2026-11-13",
        "progress": 85,
        "dependsOn": [
          "l4"
        ]
      },
      {
        "id": "w1c",
        "phase": "wave1",
        "label": "Rehearse the cutover",
        "start": "2026-11-16",
        "end": "2026-11-25",
        "progress": 0,
        "dependsOn": [
          "w1b"
        ]
      },
      {
        "id": "w1d",
        "phase": "wave1",
        "label": "Wave 1 go-live",
        "start": "2026-12-07",
        "milestone": true,
        "dependsOn": [
          "w1c"
        ]
      },
      {
        "id": "w2a",
        "phase": "wave2",
        "label": "Move the order application",
        "start": "2027-01-11",
        "end": "2027-04-02",
        "progress": 0,
        "dependsOn": [
          "w1d"
        ]
      },
      {
        "id": "w2b",
        "phase": "wave2",
        "label": "Move the booking system",
        "start": "2027-02-01",
        "end": "2027-05-14",
        "progress": 0,
        "dependsOn": [
          "w1d"
        ]
      },
      {
        "id": "w2c",
        "phase": "wave2",
        "label": "Wave 2 go-live",
        "start": "2027-06-07",
        "milestone": true,
        "dependsOn": [
          "w2a",
          "w2b"
        ]
      },
      {
        "id": "d1",
        "phase": "retire",
        "label": "Retire on-premises hosting",
        "start": "2027-07-05",
        "end": "2027-09-24",
        "progress": 0,
        "dependsOn": [
          "w2c"
        ]
      },
      {
        "id": "d2",
        "phase": "retire",
        "label": "Close the migration program",
        "start": "2027-09-30",
        "milestone": true,
        "dependsOn": [
          "d1"
        ]
      }
    ],
    "today": "2026-10-31",
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-gantt-chart"
    }
  }
}`,...ia.parameters?.docs?.source}}},aa.parameters={...aa.parameters,docs:{...aa.parameters?.docs,source:{originalSource:`{
  "name": "One phase, no groups",
  "args": {
    "data": [],
    "dependencies": true,
    "emptyText": "",
    "format": "number",
    "hideTable": false,
    "label": "Wave 1 tasks",
    "phases": [],
    "size": "md",
    "skeletonActive": false,
    "summary": "The invoices database move is done. The storefront portal is 85% complete.",
    "tasks": [
      {
        "id": "w1a",
        "label": "Move the invoices database",
        "start": "2026-08-03",
        "end": "2026-09-18",
        "progress": 100,
        "dependsOn": [
          "l4"
        ]
      },
      {
        "id": "w1b",
        "label": "Move the storefront portal",
        "start": "2026-08-24",
        "end": "2026-11-13",
        "progress": 85,
        "dependsOn": [
          "l4"
        ]
      },
      {
        "id": "w1c",
        "label": "Rehearse the cutover",
        "start": "2026-11-16",
        "end": "2026-11-25",
        "progress": 0,
        "dependsOn": [
          "w1b"
        ]
      },
      {
        "id": "w1d",
        "label": "Wave 1 go-live",
        "start": "2026-12-07",
        "milestone": true,
        "dependsOn": [
          "w1c"
        ]
      }
    ],
    "today": "2026-10-31",
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-gantt-chart"
    }
  }
}`,...aa.parameters?.docs?.source}}}})))()}var ca=t({Sample1:()=>ua,Sample2:()=>da,Sample3:()=>fa,__namedExportsOrder:()=>pa,default:()=>la}),la,ua,da,fa,pa;function ma(){return(ma=e((()=>{n(),la={render:r,title:`Components/Data visualization/Gauge`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},bands:{control:`object`,name:`bands`,description:`The named ranges of the dial, each with a start, an end, a label, and a tone.`,table:{category:`Settings`,type:{summary:`GaugeBand[]`,detail:`export interface GaugeBand {
  from: number;
  to: number;
  label: string;
  tone?: ChartTone;
}`},defaultValue:{summary:`[]`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The highest value, the end of the dial.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`100`}}},min:{control:`number`,name:`min`,description:`The lowest value, the start of the dial.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},value:{control:`number`,name:`value`,description:`The number the dial shows, between the lowest and the highest value.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},"cf-gauge event cf-point-focus":{name:`cf-point-focus`,description:`When the value or a band becomes the active reading, by pointer or keyboard. detail: { index, label, value }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; label: string | undefined; value: number | undefined; }`}}},"cf-gauge method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A semicircular dial that shows one value against ranges. `value` is the number, `min` and `max` set the ends of the dial, and `bands` is \\[{ from, to, label, tone }] where `tone` is good, caution, bad, or neutral. The bands should cover the whole range from `min` to `max`.\n\n`<cf-gauge>`"}},confection:{guidance:`## When to use

The gauge is a restrained component. It uses a large area to show 1 number, and readers judge an angle less accurately than a length. Use it only when all of these are true.

- There is 1 value.
- There are 3 or 4 named bands that matter, such as On track, Watch, and Over.
- The reader needs to know which band the value is in.

Examples: the share of the budget used, against On track, Watch, and Over; patch compliance against a target band.

## When not to use

- Progress toward a target: use [\`meter-and-progress-chart\`](?path=/docs/components-data-visualization-meter-and-progress-chart--docs), which shows the same fact in a bar that is easier to read.
- A single headline number, with or without a change: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs), with a [\`delta-indicator\`](?path=/docs/components-data-display-delta-indicator--docs) for the change.
- Several values: use [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs) or [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs). A gauge never has more than 1 value or needle.
- A value with no bands that matter: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs).
- A value over time: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs) or [\`sparkline\`](?path=/docs/components-data-visualization-sparkline--docs).
- A value in a table row or a small space: use [\`meter-bar\`](?path=/docs/components-data-display-meter-bar--docs) or [\`percent-sparkline\`](?path=/docs/components-data-visualization-percent-sparkline--docs).

## Content rules

1. Name the gauge for what it measures: "Share of FY2026 budget used".
2. Name each band for the action it asks for or the state it means: "On track", "Watch", "Over". Do not name a band with a color.
3. Write the summary as one sentence that states the value and its band: "62% of the budget is used, which is On track."
4. Write boundary values and the reading in the same format, such as percent.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the value and its band in text. The data table holds the value and every band.
- 1.3.1 Info and relationships: the data table uses a caption and column headers.
- 1.4.1 Use of color: each band is named in the legend with its range, and the center of the gauge names the band that holds the value.
- 1.4.3 Contrast (minimum): the reading, the band name, the boundary labels, and the summary meet 4.5:1 and use text tokens.
- 1.4.4 Resize text and 1.4.10 Reflow: the gauge redraws to the width of its container.
- 1.4.11 Non-text contrast: bands and the marker meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats values that the reading and the table also give.
- 2.1.1 Keyboard: the value and every band are reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing animates on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through the value and the bands.

## Related items

- [\`meter-and-progress-chart\`](?path=/docs/components-data-visualization-meter-and-progress-chart--docs): progress toward a target.
- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs): a single headline number.
- [\`delta-indicator\`](?path=/docs/components-data-display-delta-indicator--docs): the change shown beside a headline number.
- [\`chart-card\`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds the chart, its title, takeaway, and freshness line.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs), [\`legend\`](?path=/docs/components-data-display-legend--docs): the parts it reuses.
- [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs): several values.
- [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs): a value over time.`,components:{"cf-gauge":{attributes:{format:`format`,hideTable:`hide-table`,label:`label`,max:`max`,min:`min`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`,value:`value`},defaults:{bands:[],data:[],format:`number`,hideTable:!1,label:``,max:100,min:0,size:`md`,skeletonActive:!1,summary:``,unit:``,value:0}}},events:[`cf-point-focus`]}}},ua={name:`Budget used, watch band`,args:{bands:[{from:0,to:70,label:`On track`,tone:`good`},{from:70,to:90,label:`Watch`,tone:`caution`},{from:90,to:100,label:`Over`,tone:`bad`}],data:[],format:`percent`,hideTable:!1,label:`Share of the FY2026 cloud budget used`,max:100,min:0,size:`md`,skeletonActive:!1,summary:`82% of the budget is used, in the Watch band, with 2 months left in the fiscal year.`,unit:``,value:82,innerHTML:``},parameters:{confection:{tag:`cf-gauge`}}},da={name:`Patch compliance, target met, large`,args:{bands:[{from:0,to:80,label:`Below target`,tone:`bad`},{from:80,to:95,label:`Near target`,tone:`caution`},{from:95,to:100,label:`Target met`,tone:`good`}],data:[],format:`percent`,hideTable:!1,label:`Servers patched within 30 days`,max:100,min:0,size:`lg`,skeletonActive:!1,summary:`96.4% of servers were patched within 30 days, above the 95% target.`,unit:``,value:96.4,innerHTML:``},parameters:{confection:{tag:`cf-gauge`}}},fa={name:`Error rate, small, over budget`,args:{bands:[{from:0,to:1,label:`Healthy`,tone:`good`},{from:1,to:3,label:`Elevated`,tone:`caution`},{from:3,to:5,label:`Critical`,tone:`bad`}],data:[],format:`percent`,hideTable:!1,label:`Requests that failed, last hour`,max:5,min:0,size:`sm`,skeletonActive:!1,summary:`3.4% of requests failed in the last hour, in the Critical band.`,unit:``,value:3.4,innerHTML:``},parameters:{confection:{tag:`cf-gauge`}}},pa=[`Sample1`,`Sample2`,`Sample3`],ua.parameters={...ua.parameters,docs:{...ua.parameters?.docs,source:{originalSource:`{
  "name": "Budget used, watch band",
  "args": {
    "bands": [
      {
        "from": 0,
        "to": 70,
        "label": "On track",
        "tone": "good"
      },
      {
        "from": 70,
        "to": 90,
        "label": "Watch",
        "tone": "caution"
      },
      {
        "from": 90,
        "to": 100,
        "label": "Over",
        "tone": "bad"
      }
    ],
    "data": [],
    "format": "percent",
    "hideTable": false,
    "label": "Share of the FY2026 cloud budget used",
    "max": 100,
    "min": 0,
    "size": "md",
    "skeletonActive": false,
    "summary": "82% of the budget is used, in the Watch band, with 2 months left in the fiscal year.",
    "unit": "",
    "value": 82,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-gauge"
    }
  }
}`,...ua.parameters?.docs?.source}}},da.parameters={...da.parameters,docs:{...da.parameters?.docs,source:{originalSource:`{
  "name": "Patch compliance, target met, large",
  "args": {
    "bands": [
      {
        "from": 0,
        "to": 80,
        "label": "Below target",
        "tone": "bad"
      },
      {
        "from": 80,
        "to": 95,
        "label": "Near target",
        "tone": "caution"
      },
      {
        "from": 95,
        "to": 100,
        "label": "Target met",
        "tone": "good"
      }
    ],
    "data": [],
    "format": "percent",
    "hideTable": false,
    "label": "Servers patched within 30 days",
    "max": 100,
    "min": 0,
    "size": "lg",
    "skeletonActive": false,
    "summary": "96.4% of servers were patched within 30 days, above the 95% target.",
    "unit": "",
    "value": 96.4,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-gauge"
    }
  }
}`,...da.parameters?.docs?.source}}},fa.parameters={...fa.parameters,docs:{...fa.parameters?.docs,source:{originalSource:`{
  "name": "Error rate, small, over budget",
  "args": {
    "bands": [
      {
        "from": 0,
        "to": 1,
        "label": "Healthy",
        "tone": "good"
      },
      {
        "from": 1,
        "to": 3,
        "label": "Elevated",
        "tone": "caution"
      },
      {
        "from": 3,
        "to": 5,
        "label": "Critical",
        "tone": "bad"
      }
    ],
    "data": [],
    "format": "percent",
    "hideTable": false,
    "label": "Requests that failed, last hour",
    "max": 5,
    "min": 0,
    "size": "sm",
    "skeletonActive": false,
    "summary": "3.4% of requests failed in the last hour, in the Critical band.",
    "unit": "",
    "value": 3.4,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-gauge"
    }
  }
}`,...fa.parameters?.docs?.source}}}})))()}var ha=t({Sample1:()=>_a,Sample2:()=>eo,Sample3:()=>to,__namedExportsOrder:()=>no,default:()=>ga}),ga,_a,eo,to,no;function ro(){return(ro=e((()=>{n(),ga={render:r,title:`Components/Data visualization/Grouped bar chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},annotations:{control:`object`,name:`annotations`,description:`Notes to place on the chart, each at a data point.`,table:{category:`Settings`,type:{summary:`CategoryNote[]`,detail:`export interface CategoryNote {
  label: string;
  series?: string;
  text: string;
}`},defaultValue:{summary:`[]`}}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the category column in the table of the data. Without it, the text `category` of the language of the page: "Category" in English.',table:{category:`Settings`,type:{summary:`string`}}},color:{control:`number`,name:`color`,description:`The categorical color of the bars, from 1 to 8.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},labels:{control:`select`,options:[`auto`,`all`,`none`],name:`labels`,description:`Which value labels show over the bars: auto, all, or none.`,table:{category:`Settings`,type:{summary:`'auto' | 'all' | 'none'`},defaultValue:{summary:`"auto"`}}},references:{control:`object`,name:`references`,description:`Reference lines to draw across the chart, each with a value and a label.`,table:{category:`Settings`,type:{summary:`ChartReference[]`,detail:`export interface ChartReference {
  value: number;
  label: string;
  variant?: 'target' | 'threshold' | 'today';
}`},defaultValue:{summary:`[]`}}},series:{control:`object`,name:`series`,description:`The series to draw, each with its name and values.`,table:{category:`Settings`,type:{summary:`BarSeries[]`,detail:`export interface BarSeries {
  key: string;
  label: string;
  color?: number;
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:'The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-grouped-bar-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value }.`,control:!1,table:{category:`Events`,type:{summary:`BarFocus`}}},"cf-grouped-bar-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A chart that compares several series across categories as vertical bars side by side. `series` is \\[{ key, label, color? }]. `data` is \\[{ label, values: { \\[key]: number } }].\n\n`<cf-grouped-bar-chart>`"}},confection:{guidance:`## When to use

- Compare 2 to 4 measures for each account, such as budget and actual spend.
- Compare the same category across periods, such as open findings by severity in Q1, Q2, and Q3.
- Show a series next to its target or its prior period, so the reader compares the 2 bars of each category.

## When not to use

- There is 1 series: use [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs).
- The reader needs the total of each category and its make-up: use [\`stacked-column-chart\`](?path=/docs/components-data-visualization-stacked-column-chart--docs) or [\`stacked-bar-chart\`](?path=/docs/components-data-visualization-stacked-bar-chart--docs).
- There are more than 4 series: use [\`data-table\`](?path=/docs/components-data-display-data-table--docs), or one [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs) for each series.
- The categories are dates and there are many of them: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs) or [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs).
- The category names are long: use [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs), which reads names in full at the left.

## Content rules

1. Name the chart for what it measures and for which period: "Budget and actual spend by account, October 2026".
2. Name each series with a noun: "Budget", "Actual". Keep series names under 16 characters.
3. Limit a group to 4 series.
4. Write category names in full, such as "Ridgeline Outfitters". A name longer than 24 characters wraps to 2 lines and is then cut with an ellipsis, and the full name stays in the data table.
5. Write the summary as one sentence that states the finding.
6. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each row.
- 1.4.1 Use of color: the values are written as text (tooltip, reading, and table), and every series is named in text in the legend.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1. They use text tokens, never a series color.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and text keeps its size.
- 1.4.11 Non-text contrast: marks meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip, and it stays until the pointer leaves or focus moves. The tooltip repeats values that the arrow-key reading and the data table also give, and it does not take the pointer.
- 2.1.1 Keyboard: every value is reachable with the arrow keys, and the data table opens with Enter or Space.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs): the same chart with 1 series.
- [\`stacked-column-chart\`](?path=/docs/components-data-visualization-stacked-column-chart--docs): the series stacked into a total.
- [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs): the same comparison with long category names.
- [\`legend\`](?path=/docs/components-data-display-legend--docs): names the series.
- \`chart-axis, chart-tooltip, chart-data-table\`: the parts every chart shares.`,components:{"cf-grouped-bar-chart":{attributes:{categoryLabel:`category-label`,color:`color`,format:`format`,hideTable:`hide-table`,label:`label`,labels:`labels`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`,valueLabel:`value-label`},defaults:{annotations:[],color:1,data:[],format:`number`,hideTable:!1,label:``,labels:`auto`,references:[],series:[],size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},_a={name:`Budget and actual spend`,args:{annotations:[{label:`Storefront`,series:`actual`,text:`Extra machines for the sale`}],color:1,data:[{label:`Records team`,values:{budget:62e3,actual:58280}},{label:`Orders`,values:{budget:48e3,actual:43490}},{label:`Storefront`,values:{budget:7e4,actual:73910}},{label:`Booking`,values:{budget:34e3,actual:29890}},{label:`Platform`,values:{budget:26e3,actual:24010}}],format:`currency`,hideTable:!1,label:`Budget and actual spend`,labels:`auto`,references:[],series:[{key:`budget`,label:`Budget`},{key:`actual`,label:`Actual`}],size:`md`,skeletonActive:!1,summary:`Storefront spent $3,910 over budget. The other 4 projects stayed under budget.`,unit:``,categoryLabel:`Project`,innerHTML:``},parameters:{confection:{tag:`cf-grouped-bar-chart`}}},eo={name:`Spend by service, 4 series, large`,args:{annotations:[],color:1,data:[{label:`Records team`,values:{compute:31200,storage:9800,network:5100,warehouse:12180}},{label:`Orders`,values:{compute:22400,storage:8300,network:4200,warehouse:8590}},{label:`Storefront`,values:{compute:38600,storage:14700,network:6900,warehouse:13710}},{label:`Booking`,values:{compute:14100,storage:6200,network:3300,warehouse:6290}},{label:`Platform`,values:{compute:11800,storage:4400,network:2800,warehouse:5010}}],format:`currency`,hideTable:!1,label:`Spend by service`,labels:`auto`,references:[],series:[{key:`compute`,label:`Compute`},{key:`storage`,label:`Storage`},{key:`network`,label:`Networking`},{key:`warehouse`,label:`Analytics`}],size:`lg`,skeletonActive:!1,summary:`Compute is the largest cost in every project.`,unit:``,categoryLabel:`Project`,innerHTML:``},parameters:{confection:{tag:`cf-grouped-bar-chart`}}},to={name:`Open findings by quarter, small`,args:{annotations:[],color:1,data:[{label:`Critical`,values:{q1:9,q2:6,q3:3}},{label:`High`,values:{q1:31,q2:22,q3:14}},{label:`Medium`,values:{q1:58,q2:49,q3:41}},{label:`Low`,values:{q1:72,q2:70,q3:67}}],format:`number`,hideTable:!1,label:`Open findings by quarter`,labels:`auto`,references:[],series:[{key:`q1`,label:`Q1 2026`},{key:`q2`,label:`Q2 2026`},{key:`q3`,label:`Q3 2026`}],size:`sm`,skeletonActive:!1,summary:`Critical and high findings fell every quarter.`,unit:``,categoryLabel:`Severity`,innerHTML:``},parameters:{confection:{tag:`cf-grouped-bar-chart`}}},no=[`Sample1`,`Sample2`,`Sample3`],_a.parameters={..._a.parameters,docs:{..._a.parameters?.docs,source:{originalSource:`{
  "name": "Budget and actual spend",
  "args": {
    "annotations": [
      {
        "label": "Storefront",
        "series": "actual",
        "text": "Extra machines for the sale"
      }
    ],
    "color": 1,
    "data": [
      {
        "label": "Records team",
        "values": {
          "budget": 62000,
          "actual": 58280
        }
      },
      {
        "label": "Orders",
        "values": {
          "budget": 48000,
          "actual": 43490
        }
      },
      {
        "label": "Storefront",
        "values": {
          "budget": 70000,
          "actual": 73910
        }
      },
      {
        "label": "Booking",
        "values": {
          "budget": 34000,
          "actual": 29890
        }
      },
      {
        "label": "Platform",
        "values": {
          "budget": 26000,
          "actual": 24010
        }
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Budget and actual spend",
    "labels": "auto",
    "references": [],
    "series": [
      {
        "key": "budget",
        "label": "Budget"
      },
      {
        "key": "actual",
        "label": "Actual"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "summary": "Storefront spent $3,910 over budget. The other 4 projects stayed under budget.",
    "unit": "",
    "categoryLabel": "Project",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-grouped-bar-chart"
    }
  }
}`,..._a.parameters?.docs?.source}}},eo.parameters={...eo.parameters,docs:{...eo.parameters?.docs,source:{originalSource:`{
  "name": "Spend by service, 4 series, large",
  "args": {
    "annotations": [],
    "color": 1,
    "data": [
      {
        "label": "Records team",
        "values": {
          "compute": 31200,
          "storage": 9800,
          "network": 5100,
          "warehouse": 12180
        }
      },
      {
        "label": "Orders",
        "values": {
          "compute": 22400,
          "storage": 8300,
          "network": 4200,
          "warehouse": 8590
        }
      },
      {
        "label": "Storefront",
        "values": {
          "compute": 38600,
          "storage": 14700,
          "network": 6900,
          "warehouse": 13710
        }
      },
      {
        "label": "Booking",
        "values": {
          "compute": 14100,
          "storage": 6200,
          "network": 3300,
          "warehouse": 6290
        }
      },
      {
        "label": "Platform",
        "values": {
          "compute": 11800,
          "storage": 4400,
          "network": 2800,
          "warehouse": 5010
        }
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Spend by service",
    "labels": "auto",
    "references": [],
    "series": [
      {
        "key": "compute",
        "label": "Compute"
      },
      {
        "key": "storage",
        "label": "Storage"
      },
      {
        "key": "network",
        "label": "Networking"
      },
      {
        "key": "warehouse",
        "label": "Analytics"
      }
    ],
    "size": "lg",
    "skeletonActive": false,
    "summary": "Compute is the largest cost in every project.",
    "unit": "",
    "categoryLabel": "Project",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-grouped-bar-chart"
    }
  }
}`,...eo.parameters?.docs?.source}}},to.parameters={...to.parameters,docs:{...to.parameters?.docs,source:{originalSource:`{
  "name": "Open findings by quarter, small",
  "args": {
    "annotations": [],
    "color": 1,
    "data": [
      {
        "label": "Critical",
        "values": {
          "q1": 9,
          "q2": 6,
          "q3": 3
        }
      },
      {
        "label": "High",
        "values": {
          "q1": 31,
          "q2": 22,
          "q3": 14
        }
      },
      {
        "label": "Medium",
        "values": {
          "q1": 58,
          "q2": 49,
          "q3": 41
        }
      },
      {
        "label": "Low",
        "values": {
          "q1": 72,
          "q2": 70,
          "q3": 67
        }
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Open findings by quarter",
    "labels": "auto",
    "references": [],
    "series": [
      {
        "key": "q1",
        "label": "Q1 2026"
      },
      {
        "key": "q2",
        "label": "Q2 2026"
      },
      {
        "key": "q3",
        "label": "Q3 2026"
      }
    ],
    "size": "sm",
    "skeletonActive": false,
    "summary": "Critical and high findings fell every quarter.",
    "unit": "",
    "categoryLabel": "Severity",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-grouped-bar-chart"
    }
  }
}`,...to.parameters?.docs?.source}}}})))()}var io=t({Sample1:()=>oo,Sample2:()=>so,Sample3:()=>co,__namedExportsOrder:()=>lo,default:()=>ao}),ao,oo,so,co,lo;function uo(){return(uo=e((()=>{n(),ao={render:r,title:`Components/Data visualization/Heatmap`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},columns:{control:`object`,name:`columns`,description:`The columns to show, as a list of { key, label, short }.`,table:{category:`Settings`,type:{summary:`HeatLine[]`,detail:`export interface HeatLine {
  key: string;
  label: string;
  short?: string;
}`},defaultValue:{summary:`[]`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},emptyHeading:{control:`text`,name:`emptyHeading`,description:'The heading shown when there is nothing to show. Without it, the text `noDataForPeriod` of the language of the page: "No data for this period" in English.',table:{category:`Settings`,type:{summary:`string`}}},emptyText:{control:`text`,name:`emptyText`,description:`The text shown when there is nothing to show.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The highest value.`,table:{category:`Settings`,type:{summary:`number`}}},min:{control:`number`,name:`min`,description:`The lowest value.`,table:{category:`Settings`,type:{summary:`number`}}},rowLabel:{control:`text`,name:`rowLabel`,description:'The name of the row column in the table of the data. Without it, the text `row` of the language of the page: "Row" in English.',table:{category:`Settings`,type:{summary:`string`}}},rows:{control:`object`,name:`rows`,description:`The rows to show, as a list of { key, label, short }.`,table:{category:`Settings`,type:{summary:`HeatLine[]`,detail:`export interface HeatLine {
  key: string;
  label: string;
  short?: string;
}`},defaultValue:{summary:`[]`}}},scale:{control:`select`,options:[`cyan`,`blue`,`red`],name:`scale`,description:`The color scale: blue, the scale of the info color, or red.`,table:{category:`Settings`,type:{summary:`'blue' | InfoScale | 'red'`,detail:`"cyan"`},defaultValue:{summary:`"blue"`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:'The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-heatmap event cf-point-focus":{name:`cf-point-focus`,description:`When a cell becomes the active reading, by pointer or keyboard. detail: { index, row, column, value }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; row: string; column: string; value: number | null | undefined; }`}}},"cf-heatmap method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A grid whose cells are tinted by value, such as spend for each account in each month. `rows` and `columns` are \\[{ key, label, short }]. `data` is \\[{ row, column, value }] by key; a pair with no item is an empty cell. The color comes from a 9-step sequential scale (`scale`: blue, the scale of the info color, or red). The value shows in a cell when it fits, in the tooltip, in the keyboard reading, and in the data table.\n\n`<cf-heatmap>`"}},confection:{guidance:`## When to use

- One measure for every pair of 2 categories, such as service spend for each account in each month.
- 4 to 12 rows and 4 to 24 columns, where the pattern matters more than the exact value.
- Time on one axis, such as months, to show how a pattern changes.

## When not to use

- Status or compliance for each pair, with named states: use [\`matrix-grid\`](?path=/docs/components-data-visualization-matrix-grid--docs).
- A few values that must be compared exactly: use [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs) or a table.
- More than 12 rows or 24 columns on a narrow screen: use [\`data-table\`](?path=/docs/components-data-display-data-table--docs).
- A measure that runs away from a middle, such as a change above or below a target: use a diverging scale chart.

## Content rules

1. The \`label\` states the measure, the rows, the columns, and the period: "Service spend by account and month, 2026".
2. \`value-label\` names the measure in the scale: "Spend". The scale shows the lowest and highest value.
3. The \`summary\` is one sentence with a finding and a figure.
4. Row names are the names people use. Keep them short enough for 2 lines.
5. Column names for months are "Jan 2026" in the table and "Jan" when short.

## Accessibility

- 1.1.1 Non-text content: the grid is \`aria-hidden\`. The \`summary\` states the finding, and the data table holds every value.
- 1.3.1 Info and relationships: the chart is a \`figure\`. The grid is a labelled group that is described by the summary. The scale is an image with a text alternative that gives the lowest and highest value.
- 1.4.1 Use of color: the value is printed in each cell that can hold it, and every value is in the table.
- 1.4.3 Contrast (minimum): the value text has at least 4.5:1 contrast with every one of the 9 steps in both modes.
- 1.4.11 Non-text contrast: the lightest steps do not carry the data alone; the value and the scale do.
- 2.1.1 Keyboard: every cell can be read with the arrow keys.
- 2.4.7 Focus visible: the grid shows the focus ring.
- 2.5.8 Target size (minimum): the table disclosure is at least 24 px tall. Cells are read by hover and focus only.
- 4.1.3 Status messages: the live region announces each reading, such as "Harbor Supply Company, Jul 2026: $62,480".
- ARIA pattern: None. The grid is a \`group\` with a name, and the live region announces readings.

## Related items

- [\`matrix-grid\`](?path=/docs/components-data-visualization-matrix-grid--docs): a grid with a named status in each cell.
- [\`chart-empty-state\`](?path=/docs/components-data-visualization-chart-empty-state--docs): the display when there is no data.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs): the parts it reuses.
- [\`chart-with-table-fallback\`](?path=/docs/components-data-visualization-chart-with-table-fallback--docs): the rules for the summary and the data table.`,components:{"cf-heatmap":{attributes:{emptyHeading:`empty-heading`,emptyText:`empty-text`,format:`format`,hideTable:`hide-table`,label:`label`,max:`max`,min:`min`,rowLabel:`row-label`,scale:`scale`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`,valueLabel:`value-label`},defaults:{columns:[],data:[],emptyText:``,format:`number`,hideTable:!1,label:``,rows:[],scale:`blue`,size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},oo={name:`Spend by project and month`,args:{columns:[{key:`2026-01`,label:`Jan 2026`,short:`Jan`},{key:`2026-02`,label:`Feb 2026`,short:`Feb`},{key:`2026-03`,label:`Mar 2026`,short:`Mar`},{key:`2026-04`,label:`Apr 2026`,short:`Apr`},{key:`2026-05`,label:`May 2026`,short:`May`},{key:`2026-06`,label:`Jun 2026`,short:`Jun`},{key:`2026-07`,label:`Jul 2026`,short:`Jul`},{key:`2026-08`,label:`Aug 2026`,short:`Aug`},{key:`2026-09`,label:`Sep 2026`,short:`Sep`},{key:`2026-10`,label:`Oct 2026`,short:`Oct`}],data:[{row:`storefront`,column:`2026-01`,value:62e3},{row:`storefront`,column:`2026-02`,value:65900},{row:`storefront`,column:`2026-03`,value:64650},{row:`storefront`,column:`2026-04`,value:71350},{row:`storefront`,column:`2026-05`,value:70640},{row:`storefront`,column:`2026-06`,value:69040},{row:`storefront`,column:`2026-07`,value:75380},{row:`storefront`,column:`2026-08`,value:75130},{row:`storefront`,column:`2026-09`,value:80990},{row:`storefront`,column:`2026-10`,value:77460},{row:`records`,column:`2026-01`,value:56700},{row:`records`,column:`2026-02`,value:56780},{row:`records`,column:`2026-03`,value:56090},{row:`records`,column:`2026-04`,value:61850},{row:`records`,column:`2026-05`,value:62230},{row:`records`,column:`2026-06`,value:67670},{row:`records`,column:`2026-07`,value:65270},{row:`records`,column:`2026-08`,value:69500},{row:`records`,column:`2026-09`,value:73860},{row:`records`,column:`2026-10`,value:72450},{row:`booking`,column:`2026-01`,value:41820},{row:`booking`,column:`2026-02`,value:41730},{row:`booking`,column:`2026-03`,value:45030},{row:`booking`,column:`2026-04`,value:43110},{row:`booking`,column:`2026-05`,value:45590},{row:`booking`,column:`2026-06`,value:48140},{row:`booking`,column:`2026-07`,value:46930},{row:`booking`,column:`2026-08`,value:51490},{row:`booking`,column:`2026-09`,value:50690},{row:`booking`,column:`2026-10`,value:49280},{row:`orders`,column:`2026-01`,value:34920},{row:`orders`,column:`2026-02`,value:37800},{row:`orders`,column:`2026-03`,value:40790},{row:`orders`,column:`2026-04`,value:40570},{row:`orders`,column:`2026-05`,value:45360},{row:`orders`,column:`2026-06`,value:45450},{row:`orders`,column:`2026-07`,value:44930},{row:`orders`,column:`2026-08`,value:49570},{row:`orders`,column:`2026-09`,value:49900},{row:`orders`,column:`2026-10`,value:54290},{row:`search`,column:`2026-01`,value:28420},{row:`search`,column:`2026-02`,value:31120},{row:`search`,column:`2026-03`,value:30580},{row:`search`,column:`2026-04`,value:29680},{row:`search`,column:`2026-05`,value:32180},{row:`search`,column:`2026-06`,value:31870},{row:`search`,column:`2026-07`,value:34140},{row:`search`,column:`2026-08`,value:32460},{row:`search`,column:`2026-09`,value:34100},{row:`search`,column:`2026-10`,value:35780},{row:`platform`,column:`2026-01`,value:21120},{row:`platform`,column:`2026-02`,value:22840},{row:`platform`,column:`2026-03`,value:22560},{row:`platform`,column:`2026-04`,value:24120},{row:`platform`,column:`2026-05`,value:22880},{row:`platform`,column:`2026-06`,value:23980},{row:`platform`,column:`2026-07`,value:25110},{row:`platform`,column:`2026-08`,value:24280},{row:`platform`,column:`2026-09`,value:26430},{row:`platform`,column:`2026-10`,value:25820},{row:`archive`,column:`2026-01`,value:18720},{row:`archive`,column:`2026-02`,value:18090},{row:`archive`,column:`2026-03`,value:19300},{row:`archive`,column:`2026-04`,value:20540},{row:`archive`,column:`2026-05`,value:20180},{row:`archive`,column:`2026-06`,value:22300},{row:`archive`,column:`2026-07`,value:22110},{row:`archive`,column:`2026-08`,value:21630},{row:`archive`,column:`2026-09`,value:23650},{row:`archive`,column:`2026-10`,value:23590}],emptyText:``,format:`currency`,hideTable:!1,label:`Cloud spend by project and month, 2026`,rows:[{key:`storefront`,label:`Storefront`},{key:`records`,label:`Records team`},{key:`booking`,label:`Booking`},{key:`orders`,label:`Orders`},{key:`search`,label:`Search`},{key:`platform`,label:`Platform`},{key:`archive`,label:`Archive`}],scale:`blue`,size:`md`,skeletonActive:!1,summary:`Spend grows in every project through the year. Storefront and Records team spend the most.`,unit:``,valueLabel:`Spend`,rowLabel:`Project`,innerHTML:``},parameters:{confection:{tag:`cf-heatmap`}}},so={name:`Open findings, red scale, small`,args:{columns:[{key:`2026-05`,label:`May 2026`,short:`May`},{key:`2026-06`,label:`Jun 2026`,short:`Jun`},{key:`2026-07`,label:`Jul 2026`,short:`Jul`},{key:`2026-08`,label:`Aug 2026`,short:`Aug`},{key:`2026-09`,label:`Sep 2026`,short:`Sep`},{key:`2026-10`,label:`Oct 2026`,short:`Oct`}],data:[{row:`storefront`,column:`2026-05`,value:40},{row:`storefront`,column:`2026-06`,value:44},{row:`storefront`,column:`2026-07`,value:32},{row:`storefront`,column:`2026-08`,value:44},{row:`storefront`,column:`2026-09`,value:34},{row:`storefront`,column:`2026-10`,value:22},{row:`records`,column:`2026-05`,value:45},{row:`records`,column:`2026-06`,value:34},{row:`records`,column:`2026-07`,value:21},{row:`records`,column:`2026-08`,value:30},{row:`records`,column:`2026-09`,value:21},{row:`records`,column:`2026-10`,value:28},{row:`booking`,column:`2026-05`,value:34},{row:`booking`,column:`2026-06`,value:24},{row:`booking`,column:`2026-07`,value:30},{row:`booking`,column:`2026-08`,value:12},{row:`booking`,column:`2026-09`,value:14},{row:`booking`,column:`2026-10`,value:16},{row:`orders`,column:`2026-05`,value:19},{row:`orders`,column:`2026-06`,value:23},{row:`orders`,column:`2026-07`,value:27},{row:`orders`,column:`2026-08`,value:15},{row:`orders`,column:`2026-09`,value:27},{row:`orders`,column:`2026-10`,value:17},{row:`search`,column:`2026-05`,value:16},{row:`search`,column:`2026-06`,value:27},{row:`search`,column:`2026-07`,value:16},{row:`search`,column:`2026-08`,value:3},{row:`search`,column:`2026-09`,value:12},{row:`search`,column:`2026-10`,value:3}],emptyText:``,format:`number`,hideTable:!1,label:`Open findings by project and month, 2026`,rows:[{key:`storefront`,label:`Storefront`},{key:`records`,label:`Records team`},{key:`booking`,label:`Booking`},{key:`orders`,label:`Orders`},{key:`search`,label:`Search`}],scale:`red`,size:`sm`,skeletonActive:!1,summary:`Open findings fall from May to October in every project.`,unit:``,valueLabel:`Open findings`,rowLabel:`Project`,innerHTML:``},parameters:{confection:{tag:`cf-heatmap`}}},co={name:`Months not yet billed`,args:{columns:[{key:`2026-01`,label:`Jan 2026`,short:`Jan`},{key:`2026-02`,label:`Feb 2026`,short:`Feb`},{key:`2026-03`,label:`Mar 2026`,short:`Mar`},{key:`2026-04`,label:`Apr 2026`,short:`Apr`},{key:`2026-05`,label:`May 2026`,short:`May`},{key:`2026-06`,label:`Jun 2026`,short:`Jun`},{key:`2026-07`,label:`Jul 2026`,short:`Jul`},{key:`2026-08`,label:`Aug 2026`,short:`Aug`},{key:`2026-09`,label:`Sep 2026`,short:`Sep`},{key:`2026-10`,label:`Oct 2026`,short:`Oct`}],data:[{row:`storefront`,column:`2026-01`,value:62e3},{row:`storefront`,column:`2026-02`,value:65900},{row:`storefront`,column:`2026-03`,value:64650},{row:`storefront`,column:`2026-04`,value:71350},{row:`storefront`,column:`2026-05`,value:70640},{row:`storefront`,column:`2026-06`,value:69040},{row:`storefront`,column:`2026-07`,value:75380},{row:`storefront`,column:`2026-08`,value:75130},{row:`storefront`,column:`2026-09`,value:80990},{row:`records`,column:`2026-01`,value:56700},{row:`records`,column:`2026-02`,value:56780},{row:`records`,column:`2026-03`,value:56090},{row:`records`,column:`2026-04`,value:61850},{row:`records`,column:`2026-05`,value:62230},{row:`records`,column:`2026-06`,value:67670},{row:`records`,column:`2026-07`,value:65270},{row:`records`,column:`2026-08`,value:69500},{row:`records`,column:`2026-09`,value:73860},{row:`booking`,column:`2026-01`,value:41820},{row:`booking`,column:`2026-02`,value:41730},{row:`booking`,column:`2026-03`,value:45030},{row:`booking`,column:`2026-04`,value:43110},{row:`booking`,column:`2026-05`,value:45590},{row:`booking`,column:`2026-06`,value:48140},{row:`booking`,column:`2026-07`,value:46930},{row:`booking`,column:`2026-08`,value:51490},{row:`booking`,column:`2026-09`,value:50690},{row:`orders`,column:`2026-04`,value:40570},{row:`orders`,column:`2026-05`,value:45360},{row:`orders`,column:`2026-06`,value:45450},{row:`orders`,column:`2026-07`,value:44930},{row:`orders`,column:`2026-08`,value:49570},{row:`orders`,column:`2026-09`,value:49900}],emptyText:``,format:`currency`,hideTable:!1,label:`Cloud spend by project and month, 2026`,rows:[{key:`storefront`,label:`Storefront`},{key:`records`,label:`Records team`},{key:`booking`,label:`Booking`},{key:`orders`,label:`Orders`}],scale:`cyan`,size:`md`,skeletonActive:!1,summary:`Orders has no spend before April. October is not billed yet.`,unit:``,valueLabel:`Spend`,rowLabel:`Project`,innerHTML:``},parameters:{confection:{tag:`cf-heatmap`}}},lo=[`Sample1`,`Sample2`,`Sample3`],oo.parameters={...oo.parameters,docs:{...oo.parameters?.docs,source:{originalSource:`{
  "name": "Spend by project and month",
  "args": {
    "columns": [
      {
        "key": "2026-01",
        "label": "Jan 2026",
        "short": "Jan"
      },
      {
        "key": "2026-02",
        "label": "Feb 2026",
        "short": "Feb"
      },
      {
        "key": "2026-03",
        "label": "Mar 2026",
        "short": "Mar"
      },
      {
        "key": "2026-04",
        "label": "Apr 2026",
        "short": "Apr"
      },
      {
        "key": "2026-05",
        "label": "May 2026",
        "short": "May"
      },
      {
        "key": "2026-06",
        "label": "Jun 2026",
        "short": "Jun"
      },
      {
        "key": "2026-07",
        "label": "Jul 2026",
        "short": "Jul"
      },
      {
        "key": "2026-08",
        "label": "Aug 2026",
        "short": "Aug"
      },
      {
        "key": "2026-09",
        "label": "Sep 2026",
        "short": "Sep"
      },
      {
        "key": "2026-10",
        "label": "Oct 2026",
        "short": "Oct"
      }
    ],
    "data": [
      {
        "row": "storefront",
        "column": "2026-01",
        "value": 62000
      },
      {
        "row": "storefront",
        "column": "2026-02",
        "value": 65900
      },
      {
        "row": "storefront",
        "column": "2026-03",
        "value": 64650
      },
      {
        "row": "storefront",
        "column": "2026-04",
        "value": 71350
      },
      {
        "row": "storefront",
        "column": "2026-05",
        "value": 70640
      },
      {
        "row": "storefront",
        "column": "2026-06",
        "value": 69040
      },
      {
        "row": "storefront",
        "column": "2026-07",
        "value": 75380
      },
      {
        "row": "storefront",
        "column": "2026-08",
        "value": 75130
      },
      {
        "row": "storefront",
        "column": "2026-09",
        "value": 80990
      },
      {
        "row": "storefront",
        "column": "2026-10",
        "value": 77460
      },
      {
        "row": "records",
        "column": "2026-01",
        "value": 56700
      },
      {
        "row": "records",
        "column": "2026-02",
        "value": 56780
      },
      {
        "row": "records",
        "column": "2026-03",
        "value": 56090
      },
      {
        "row": "records",
        "column": "2026-04",
        "value": 61850
      },
      {
        "row": "records",
        "column": "2026-05",
        "value": 62230
      },
      {
        "row": "records",
        "column": "2026-06",
        "value": 67670
      },
      {
        "row": "records",
        "column": "2026-07",
        "value": 65270
      },
      {
        "row": "records",
        "column": "2026-08",
        "value": 69500
      },
      {
        "row": "records",
        "column": "2026-09",
        "value": 73860
      },
      {
        "row": "records",
        "column": "2026-10",
        "value": 72450
      },
      {
        "row": "booking",
        "column": "2026-01",
        "value": 41820
      },
      {
        "row": "booking",
        "column": "2026-02",
        "value": 41730
      },
      {
        "row": "booking",
        "column": "2026-03",
        "value": 45030
      },
      {
        "row": "booking",
        "column": "2026-04",
        "value": 43110
      },
      {
        "row": "booking",
        "column": "2026-05",
        "value": 45590
      },
      {
        "row": "booking",
        "column": "2026-06",
        "value": 48140
      },
      {
        "row": "booking",
        "column": "2026-07",
        "value": 46930
      },
      {
        "row": "booking",
        "column": "2026-08",
        "value": 51490
      },
      {
        "row": "booking",
        "column": "2026-09",
        "value": 50690
      },
      {
        "row": "booking",
        "column": "2026-10",
        "value": 49280
      },
      {
        "row": "orders",
        "column": "2026-01",
        "value": 34920
      },
      {
        "row": "orders",
        "column": "2026-02",
        "value": 37800
      },
      {
        "row": "orders",
        "column": "2026-03",
        "value": 40790
      },
      {
        "row": "orders",
        "column": "2026-04",
        "value": 40570
      },
      {
        "row": "orders",
        "column": "2026-05",
        "value": 45360
      },
      {
        "row": "orders",
        "column": "2026-06",
        "value": 45450
      },
      {
        "row": "orders",
        "column": "2026-07",
        "value": 44930
      },
      {
        "row": "orders",
        "column": "2026-08",
        "value": 49570
      },
      {
        "row": "orders",
        "column": "2026-09",
        "value": 49900
      },
      {
        "row": "orders",
        "column": "2026-10",
        "value": 54290
      },
      {
        "row": "search",
        "column": "2026-01",
        "value": 28420
      },
      {
        "row": "search",
        "column": "2026-02",
        "value": 31120
      },
      {
        "row": "search",
        "column": "2026-03",
        "value": 30580
      },
      {
        "row": "search",
        "column": "2026-04",
        "value": 29680
      },
      {
        "row": "search",
        "column": "2026-05",
        "value": 32180
      },
      {
        "row": "search",
        "column": "2026-06",
        "value": 31870
      },
      {
        "row": "search",
        "column": "2026-07",
        "value": 34140
      },
      {
        "row": "search",
        "column": "2026-08",
        "value": 32460
      },
      {
        "row": "search",
        "column": "2026-09",
        "value": 34100
      },
      {
        "row": "search",
        "column": "2026-10",
        "value": 35780
      },
      {
        "row": "platform",
        "column": "2026-01",
        "value": 21120
      },
      {
        "row": "platform",
        "column": "2026-02",
        "value": 22840
      },
      {
        "row": "platform",
        "column": "2026-03",
        "value": 22560
      },
      {
        "row": "platform",
        "column": "2026-04",
        "value": 24120
      },
      {
        "row": "platform",
        "column": "2026-05",
        "value": 22880
      },
      {
        "row": "platform",
        "column": "2026-06",
        "value": 23980
      },
      {
        "row": "platform",
        "column": "2026-07",
        "value": 25110
      },
      {
        "row": "platform",
        "column": "2026-08",
        "value": 24280
      },
      {
        "row": "platform",
        "column": "2026-09",
        "value": 26430
      },
      {
        "row": "platform",
        "column": "2026-10",
        "value": 25820
      },
      {
        "row": "archive",
        "column": "2026-01",
        "value": 18720
      },
      {
        "row": "archive",
        "column": "2026-02",
        "value": 18090
      },
      {
        "row": "archive",
        "column": "2026-03",
        "value": 19300
      },
      {
        "row": "archive",
        "column": "2026-04",
        "value": 20540
      },
      {
        "row": "archive",
        "column": "2026-05",
        "value": 20180
      },
      {
        "row": "archive",
        "column": "2026-06",
        "value": 22300
      },
      {
        "row": "archive",
        "column": "2026-07",
        "value": 22110
      },
      {
        "row": "archive",
        "column": "2026-08",
        "value": 21630
      },
      {
        "row": "archive",
        "column": "2026-09",
        "value": 23650
      },
      {
        "row": "archive",
        "column": "2026-10",
        "value": 23590
      }
    ],
    "emptyText": "",
    "format": "currency",
    "hideTable": false,
    "label": "Cloud spend by project and month, 2026",
    "rows": [
      {
        "key": "storefront",
        "label": "Storefront"
      },
      {
        "key": "records",
        "label": "Records team"
      },
      {
        "key": "booking",
        "label": "Booking"
      },
      {
        "key": "orders",
        "label": "Orders"
      },
      {
        "key": "search",
        "label": "Search"
      },
      {
        "key": "platform",
        "label": "Platform"
      },
      {
        "key": "archive",
        "label": "Archive"
      }
    ],
    "scale": "blue",
    "size": "md",
    "skeletonActive": false,
    "summary": "Spend grows in every project through the year. Storefront and Records team spend the most.",
    "unit": "",
    "valueLabel": "Spend",
    "rowLabel": "Project",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-heatmap"
    }
  }
}`,...oo.parameters?.docs?.source}}},so.parameters={...so.parameters,docs:{...so.parameters?.docs,source:{originalSource:`{
  "name": "Open findings, red scale, small",
  "args": {
    "columns": [
      {
        "key": "2026-05",
        "label": "May 2026",
        "short": "May"
      },
      {
        "key": "2026-06",
        "label": "Jun 2026",
        "short": "Jun"
      },
      {
        "key": "2026-07",
        "label": "Jul 2026",
        "short": "Jul"
      },
      {
        "key": "2026-08",
        "label": "Aug 2026",
        "short": "Aug"
      },
      {
        "key": "2026-09",
        "label": "Sep 2026",
        "short": "Sep"
      },
      {
        "key": "2026-10",
        "label": "Oct 2026",
        "short": "Oct"
      }
    ],
    "data": [
      {
        "row": "storefront",
        "column": "2026-05",
        "value": 40
      },
      {
        "row": "storefront",
        "column": "2026-06",
        "value": 44
      },
      {
        "row": "storefront",
        "column": "2026-07",
        "value": 32
      },
      {
        "row": "storefront",
        "column": "2026-08",
        "value": 44
      },
      {
        "row": "storefront",
        "column": "2026-09",
        "value": 34
      },
      {
        "row": "storefront",
        "column": "2026-10",
        "value": 22
      },
      {
        "row": "records",
        "column": "2026-05",
        "value": 45
      },
      {
        "row": "records",
        "column": "2026-06",
        "value": 34
      },
      {
        "row": "records",
        "column": "2026-07",
        "value": 21
      },
      {
        "row": "records",
        "column": "2026-08",
        "value": 30
      },
      {
        "row": "records",
        "column": "2026-09",
        "value": 21
      },
      {
        "row": "records",
        "column": "2026-10",
        "value": 28
      },
      {
        "row": "booking",
        "column": "2026-05",
        "value": 34
      },
      {
        "row": "booking",
        "column": "2026-06",
        "value": 24
      },
      {
        "row": "booking",
        "column": "2026-07",
        "value": 30
      },
      {
        "row": "booking",
        "column": "2026-08",
        "value": 12
      },
      {
        "row": "booking",
        "column": "2026-09",
        "value": 14
      },
      {
        "row": "booking",
        "column": "2026-10",
        "value": 16
      },
      {
        "row": "orders",
        "column": "2026-05",
        "value": 19
      },
      {
        "row": "orders",
        "column": "2026-06",
        "value": 23
      },
      {
        "row": "orders",
        "column": "2026-07",
        "value": 27
      },
      {
        "row": "orders",
        "column": "2026-08",
        "value": 15
      },
      {
        "row": "orders",
        "column": "2026-09",
        "value": 27
      },
      {
        "row": "orders",
        "column": "2026-10",
        "value": 17
      },
      {
        "row": "search",
        "column": "2026-05",
        "value": 16
      },
      {
        "row": "search",
        "column": "2026-06",
        "value": 27
      },
      {
        "row": "search",
        "column": "2026-07",
        "value": 16
      },
      {
        "row": "search",
        "column": "2026-08",
        "value": 3
      },
      {
        "row": "search",
        "column": "2026-09",
        "value": 12
      },
      {
        "row": "search",
        "column": "2026-10",
        "value": 3
      }
    ],
    "emptyText": "",
    "format": "number",
    "hideTable": false,
    "label": "Open findings by project and month, 2026",
    "rows": [
      {
        "key": "storefront",
        "label": "Storefront"
      },
      {
        "key": "records",
        "label": "Records team"
      },
      {
        "key": "booking",
        "label": "Booking"
      },
      {
        "key": "orders",
        "label": "Orders"
      },
      {
        "key": "search",
        "label": "Search"
      }
    ],
    "scale": "red",
    "size": "sm",
    "skeletonActive": false,
    "summary": "Open findings fall from May to October in every project.",
    "unit": "",
    "valueLabel": "Open findings",
    "rowLabel": "Project",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-heatmap"
    }
  }
}`,...so.parameters?.docs?.source}}},co.parameters={...co.parameters,docs:{...co.parameters?.docs,source:{originalSource:`{
  "name": "Months not yet billed",
  "args": {
    "columns": [
      {
        "key": "2026-01",
        "label": "Jan 2026",
        "short": "Jan"
      },
      {
        "key": "2026-02",
        "label": "Feb 2026",
        "short": "Feb"
      },
      {
        "key": "2026-03",
        "label": "Mar 2026",
        "short": "Mar"
      },
      {
        "key": "2026-04",
        "label": "Apr 2026",
        "short": "Apr"
      },
      {
        "key": "2026-05",
        "label": "May 2026",
        "short": "May"
      },
      {
        "key": "2026-06",
        "label": "Jun 2026",
        "short": "Jun"
      },
      {
        "key": "2026-07",
        "label": "Jul 2026",
        "short": "Jul"
      },
      {
        "key": "2026-08",
        "label": "Aug 2026",
        "short": "Aug"
      },
      {
        "key": "2026-09",
        "label": "Sep 2026",
        "short": "Sep"
      },
      {
        "key": "2026-10",
        "label": "Oct 2026",
        "short": "Oct"
      }
    ],
    "data": [
      {
        "row": "storefront",
        "column": "2026-01",
        "value": 62000
      },
      {
        "row": "storefront",
        "column": "2026-02",
        "value": 65900
      },
      {
        "row": "storefront",
        "column": "2026-03",
        "value": 64650
      },
      {
        "row": "storefront",
        "column": "2026-04",
        "value": 71350
      },
      {
        "row": "storefront",
        "column": "2026-05",
        "value": 70640
      },
      {
        "row": "storefront",
        "column": "2026-06",
        "value": 69040
      },
      {
        "row": "storefront",
        "column": "2026-07",
        "value": 75380
      },
      {
        "row": "storefront",
        "column": "2026-08",
        "value": 75130
      },
      {
        "row": "storefront",
        "column": "2026-09",
        "value": 80990
      },
      {
        "row": "records",
        "column": "2026-01",
        "value": 56700
      },
      {
        "row": "records",
        "column": "2026-02",
        "value": 56780
      },
      {
        "row": "records",
        "column": "2026-03",
        "value": 56090
      },
      {
        "row": "records",
        "column": "2026-04",
        "value": 61850
      },
      {
        "row": "records",
        "column": "2026-05",
        "value": 62230
      },
      {
        "row": "records",
        "column": "2026-06",
        "value": 67670
      },
      {
        "row": "records",
        "column": "2026-07",
        "value": 65270
      },
      {
        "row": "records",
        "column": "2026-08",
        "value": 69500
      },
      {
        "row": "records",
        "column": "2026-09",
        "value": 73860
      },
      {
        "row": "booking",
        "column": "2026-01",
        "value": 41820
      },
      {
        "row": "booking",
        "column": "2026-02",
        "value": 41730
      },
      {
        "row": "booking",
        "column": "2026-03",
        "value": 45030
      },
      {
        "row": "booking",
        "column": "2026-04",
        "value": 43110
      },
      {
        "row": "booking",
        "column": "2026-05",
        "value": 45590
      },
      {
        "row": "booking",
        "column": "2026-06",
        "value": 48140
      },
      {
        "row": "booking",
        "column": "2026-07",
        "value": 46930
      },
      {
        "row": "booking",
        "column": "2026-08",
        "value": 51490
      },
      {
        "row": "booking",
        "column": "2026-09",
        "value": 50690
      },
      {
        "row": "orders",
        "column": "2026-04",
        "value": 40570
      },
      {
        "row": "orders",
        "column": "2026-05",
        "value": 45360
      },
      {
        "row": "orders",
        "column": "2026-06",
        "value": 45450
      },
      {
        "row": "orders",
        "column": "2026-07",
        "value": 44930
      },
      {
        "row": "orders",
        "column": "2026-08",
        "value": 49570
      },
      {
        "row": "orders",
        "column": "2026-09",
        "value": 49900
      }
    ],
    "emptyText": "",
    "format": "currency",
    "hideTable": false,
    "label": "Cloud spend by project and month, 2026",
    "rows": [
      {
        "key": "storefront",
        "label": "Storefront"
      },
      {
        "key": "records",
        "label": "Records team"
      },
      {
        "key": "booking",
        "label": "Booking"
      },
      {
        "key": "orders",
        "label": "Orders"
      }
    ],
    "scale": "cyan",
    "size": "md",
    "skeletonActive": false,
    "summary": "Orders has no spend before April. October is not billed yet.",
    "unit": "",
    "valueLabel": "Spend",
    "rowLabel": "Project",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-heatmap"
    }
  }
}`,...co.parameters?.docs?.source}}}})))()}var fo=t({Sample1:()=>mo,Sample2:()=>ho,Sample3:()=>go,__namedExportsOrder:()=>_o,default:()=>po}),po,mo,ho,go,_o;function es(){return(es=e((()=>{n(),po={render:r,title:`Components/Data visualization/Histogram`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},binCount:{control:`number`,name:`binCount`,description:`The number of bins. 0 lets the chart choose.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},binWidth:{control:`number`,name:`binWidth`,description:`The width of a bin, in the unit of the data. 0 lets the chart choose.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},color:{control:`number`,name:`color`,description:`The categorical color of the bars, from 1 to 8.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},countLabel:{control:`text`,name:`countLabel`,description:'The name of the count column in the table of the data. Without it, the text `count` of the language of the page: "Count" in English.',table:{category:`Settings`,type:{summary:`string`}}},data:{control:`object`,name:`data`,description:`The numbers to count, in any order.`,table:{category:`Settings`,type:{summary:`number[]`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The highest value, the end of the last bin. Left out, the highest value of the data.`,table:{category:`Settings`,type:{summary:`number`}}},min:{control:`number`,name:`min`,description:`The lowest value, the start of the first bin. Left out, the lowest value of the data.`,table:{category:`Settings`,type:{summary:`number`}}},rangeLabel:{control:`text`,name:`rangeLabel`,description:'The name of the range column in the table of the data. Without it, the text `range` of the language of the page: "Range" in English.',table:{category:`Settings`,type:{summary:`string`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-histogram event cf-point-focus":{name:`cf-point-focus`,description:`When a bin becomes the active reading, by pointer or keyboard. detail: { index, from, to, count }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; from: number; to: number; count: number; }`}}},"cf-histogram method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A chart that shows how many values fall into each range. `data` is an array of numbers. The chart picks clean bin edges, or uses `bin-width` or `bin-count`. `format` and `unit` describe the measured values, and the vertical axis counts them.\n\n`<cf-histogram>`"}},confection:{guidance:`## When to use

- Show the spread of response times, so the reader sees the typical value and the slow tail.
- Show how long findings take to close, or how much of its budget each project has used.
- Show the shape of a distribution before choosing one number to summarize it.

## When not to use

- The categories are names and not ranges of a number: use [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs).
- The values are already counts per date: use [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs).
- There are fewer than about 20 values: use [\`data-table\`](?path=/docs/components-data-display-data-table--docs), or [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs) of the values.
- The reader compares 2 groups: use [\`grouped-bar-chart\`](?path=/docs/components-data-visualization-grouped-bar-chart--docs) with the same bins.

## Content rules

1. Name the chart for what it measures and for which period: "Storefront lookup response time, October 2026".
2. Name the measured value with its unit, such as "Response time (ms)", in the range column of the table.
3. Name the count with a plural noun: "Requests", "Findings".
4. Write the summary as one sentence that states the finding, such as where most values fall and how long the tail is.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each row.
- 1.4.1 Use of color: the counts are written as text (tooltip, reading, and table), and the chart uses one series color.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1. They use text tokens, never a series color.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and text keeps its size.
- 1.4.11 Non-text contrast: marks meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip, and it stays until the pointer leaves or focus moves. The tooltip repeats values that the arrow-key reading and the data table also give, and it does not take the pointer.
- 2.1.1 Keyboard: every value is reachable with the arrow keys, and the data table opens with Enter or Space.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs): a count for each named category.
- [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs): a value for each date.
- [\`grouped-bar-chart\`](?path=/docs/components-data-visualization-grouped-bar-chart--docs): the counts of 2 groups in the same bins.
- \`chart-axis, chart-tooltip, chart-data-table\`: the parts every chart shares.`,components:{"cf-histogram":{attributes:{binCount:`bin-count`,binWidth:`bin-width`,color:`color`,countLabel:`count-label`,format:`format`,hideTable:`hide-table`,label:`label`,max:`max`,min:`min`,rangeLabel:`range-label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`},defaults:{binCount:0,binWidth:0,color:1,data:[],format:`number`,hideTable:!1,label:``,size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},mo={name:`Response time in milliseconds`,args:{binCount:0,binWidth:0,color:1,data:[579,596,246,767,537,634,559,464,477,525,296,505,587,447,519,551,604,472,446,280,535,684,488,592,658,476,607,425,505,511,491,532,441,334,660,560,485,702,442,667,625,631,667,640,531,178,377,601,445,381,472,556,500,334,603,399,380,627,532,627,347,508,472,553,463,487,316,651,480,452,446,759,202,726,532,364,596,708,444,636,628,545,584,534,389,631,448,546,669,341,376,536,566,549,509,464,337,547,469,449,531,535,410,762,586,454,598,415,282,452,546,528,607,404,452,628,267,516,387,661,389,577,365,661,523,526,498,590,450,550,371,462,630,396,574,302,596,396,479,423,500,391,261,408,531,464,342,531,700,586,670,758,268,629,669,403,470,816,609,473,583,565,392,739,484,353,283,430,399,512,514,730,452,686,480,399,463,481,337,779,410,492,644,457,560,474,628,392,505,458,503,433,430,686,718,610,303,558,322,246,466,662,470,567,486,425,545,624,380,502,598,407,442,497,322,285,522,243,568,412,320,276,374,781,382,518,575,508,536,476,579,534,531,602,583,397,543,477,590,419,436,337,322,591,519,438,637,374,496,748,501,435,234,535,427,530,485,733,562,663,310,706,824,643,634,768,514,614,673,376,502,677,697,350,345,230,605,505,326,462,611,358,389,626,416,686,620,504,437,470,579,330,555,380,449,570,601,455,393,501,514,397,441,207,366,410,538,363,382,462,607,413,518,463,399,559,626,402,664,225,634,461,602,642,617,543,548,437,299,674,295,576,596,521,317,413,639,674,590,528,554,425,240,477,434,529,646,521,472,620,280,511,344,421,423,455,605,515,538,491,424,257,504,244,517,432,313,616,549,551,529,586,501,607,468,510,360,440,411,469,192,421,503,615,311,617,692,504,345,747,497,587,674,532,470,663,506,557,626,654],format:`number`,hideTable:!1,label:`Response time`,size:`md`,skeletonActive:!1,summary:`Most of the 400 requests took between 400 and 650 ms.`,unit:`ms`,countLabel:`Requests`,rangeLabel:`Response time`,innerHTML:``},parameters:{confection:{tag:`cf-histogram`}}},ho={name:`Days to close, color 3, large`,args:{binCount:10,binWidth:0,color:3,data:[13,24,30,25,36,38,20,32,32,26,32,10,38,41,33,13,34,41,33,17,30,23,33,38,21,36,25,18,16,36,42,35,23,40,25,26,30,28,14,24,32,24,27,17,35,20,15,33,55,32,27,36,16,14,32,22,34,37,40,36,21,13,24,31,44,31,13,19,44,25,10,23,45,34,30,32,37,20,32,27,27,46,32,33,37,31,18,41,46,36,30,36,23,28,20,35,40,22,30,36,34,20,27,23,31,26,38,37,37,22,39,53,48,29,29,28,6,37,59,31,40,24,41,31,38,40,37,30,19,25,31,37,24,37,33,32,27,22,36,26,28,29,42,11,28,28,18,27,29,25,27,19,55,44,30,30,27,24,36,23,36,14,32,26,29,47,17,26,25,39,41,35,5,20,23,24,37,33,37,26],format:`number`,hideTable:!1,label:`Days to close a finding`,size:`lg`,skeletonActive:!1,summary:`Most findings close in 20 to 40 days.`,unit:`days`,countLabel:`Findings`,rangeLabel:`Days to close`,innerHTML:``},parameters:{confection:{tag:`cf-histogram`}}},go={name:`Budget used in percent, small`,args:{binCount:0,binWidth:10,color:5,data:[75,88,55,77,86,68,59,57,78,113,48,46,70,59,75,57,69,73,73,72,46,74,70,66,51,81,69,81,57,101,42,67,86,65,88,85,80,60,62,61,78,65,35,84,85,101,74,55,62,53,85,84,66,40,94,94,56,96,69,101,76,83,86,77],format:`percent`,hideTable:!1,label:`Budget used by project`,size:`sm`,skeletonActive:!1,summary:`Most of the 64 projects used 50% to 90% of their budget.`,unit:``,min:20,max:120,countLabel:`Projects`,rangeLabel:`Budget used`,innerHTML:``},parameters:{confection:{tag:`cf-histogram`}}},_o=[`Sample1`,`Sample2`,`Sample3`],mo.parameters={...mo.parameters,docs:{...mo.parameters?.docs,source:{originalSource:`{
  "name": "Response time in milliseconds",
  "args": {
    "binCount": 0,
    "binWidth": 0,
    "color": 1,
    "data": [
      579,
      596,
      246,
      767,
      537,
      634,
      559,
      464,
      477,
      525,
      296,
      505,
      587,
      447,
      519,
      551,
      604,
      472,
      446,
      280,
      535,
      684,
      488,
      592,
      658,
      476,
      607,
      425,
      505,
      511,
      491,
      532,
      441,
      334,
      660,
      560,
      485,
      702,
      442,
      667,
      625,
      631,
      667,
      640,
      531,
      178,
      377,
      601,
      445,
      381,
      472,
      556,
      500,
      334,
      603,
      399,
      380,
      627,
      532,
      627,
      347,
      508,
      472,
      553,
      463,
      487,
      316,
      651,
      480,
      452,
      446,
      759,
      202,
      726,
      532,
      364,
      596,
      708,
      444,
      636,
      628,
      545,
      584,
      534,
      389,
      631,
      448,
      546,
      669,
      341,
      376,
      536,
      566,
      549,
      509,
      464,
      337,
      547,
      469,
      449,
      531,
      535,
      410,
      762,
      586,
      454,
      598,
      415,
      282,
      452,
      546,
      528,
      607,
      404,
      452,
      628,
      267,
      516,
      387,
      661,
      389,
      577,
      365,
      661,
      523,
      526,
      498,
      590,
      450,
      550,
      371,
      462,
      630,
      396,
      574,
      302,
      596,
      396,
      479,
      423,
      500,
      391,
      261,
      408,
      531,
      464,
      342,
      531,
      700,
      586,
      670,
      758,
      268,
      629,
      669,
      403,
      470,
      816,
      609,
      473,
      583,
      565,
      392,
      739,
      484,
      353,
      283,
      430,
      399,
      512,
      514,
      730,
      452,
      686,
      480,
      399,
      463,
      481,
      337,
      779,
      410,
      492,
      644,
      457,
      560,
      474,
      628,
      392,
      505,
      458,
      503,
      433,
      430,
      686,
      718,
      610,
      303,
      558,
      322,
      246,
      466,
      662,
      470,
      567,
      486,
      425,
      545,
      624,
      380,
      502,
      598,
      407,
      442,
      497,
      322,
      285,
      522,
      243,
      568,
      412,
      320,
      276,
      374,
      781,
      382,
      518,
      575,
      508,
      536,
      476,
      579,
      534,
      531,
      602,
      583,
      397,
      543,
      477,
      590,
      419,
      436,
      337,
      322,
      591,
      519,
      438,
      637,
      374,
      496,
      748,
      501,
      435,
      234,
      535,
      427,
      530,
      485,
      733,
      562,
      663,
      310,
      706,
      824,
      643,
      634,
      768,
      514,
      614,
      673,
      376,
      502,
      677,
      697,
      350,
      345,
      230,
      605,
      505,
      326,
      462,
      611,
      358,
      389,
      626,
      416,
      686,
      620,
      504,
      437,
      470,
      579,
      330,
      555,
      380,
      449,
      570,
      601,
      455,
      393,
      501,
      514,
      397,
      441,
      207,
      366,
      410,
      538,
      363,
      382,
      462,
      607,
      413,
      518,
      463,
      399,
      559,
      626,
      402,
      664,
      225,
      634,
      461,
      602,
      642,
      617,
      543,
      548,
      437,
      299,
      674,
      295,
      576,
      596,
      521,
      317,
      413,
      639,
      674,
      590,
      528,
      554,
      425,
      240,
      477,
      434,
      529,
      646,
      521,
      472,
      620,
      280,
      511,
      344,
      421,
      423,
      455,
      605,
      515,
      538,
      491,
      424,
      257,
      504,
      244,
      517,
      432,
      313,
      616,
      549,
      551,
      529,
      586,
      501,
      607,
      468,
      510,
      360,
      440,
      411,
      469,
      192,
      421,
      503,
      615,
      311,
      617,
      692,
      504,
      345,
      747,
      497,
      587,
      674,
      532,
      470,
      663,
      506,
      557,
      626,
      654
    ],
    "format": "number",
    "hideTable": false,
    "label": "Response time",
    "size": "md",
    "skeletonActive": false,
    "summary": "Most of the 400 requests took between 400 and 650 ms.",
    "unit": "ms",
    "countLabel": "Requests",
    "rangeLabel": "Response time",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-histogram"
    }
  }
}`,...mo.parameters?.docs?.source}}},ho.parameters={...ho.parameters,docs:{...ho.parameters?.docs,source:{originalSource:`{
  "name": "Days to close, color 3, large",
  "args": {
    "binCount": 10,
    "binWidth": 0,
    "color": 3,
    "data": [
      13,
      24,
      30,
      25,
      36,
      38,
      20,
      32,
      32,
      26,
      32,
      10,
      38,
      41,
      33,
      13,
      34,
      41,
      33,
      17,
      30,
      23,
      33,
      38,
      21,
      36,
      25,
      18,
      16,
      36,
      42,
      35,
      23,
      40,
      25,
      26,
      30,
      28,
      14,
      24,
      32,
      24,
      27,
      17,
      35,
      20,
      15,
      33,
      55,
      32,
      27,
      36,
      16,
      14,
      32,
      22,
      34,
      37,
      40,
      36,
      21,
      13,
      24,
      31,
      44,
      31,
      13,
      19,
      44,
      25,
      10,
      23,
      45,
      34,
      30,
      32,
      37,
      20,
      32,
      27,
      27,
      46,
      32,
      33,
      37,
      31,
      18,
      41,
      46,
      36,
      30,
      36,
      23,
      28,
      20,
      35,
      40,
      22,
      30,
      36,
      34,
      20,
      27,
      23,
      31,
      26,
      38,
      37,
      37,
      22,
      39,
      53,
      48,
      29,
      29,
      28,
      6,
      37,
      59,
      31,
      40,
      24,
      41,
      31,
      38,
      40,
      37,
      30,
      19,
      25,
      31,
      37,
      24,
      37,
      33,
      32,
      27,
      22,
      36,
      26,
      28,
      29,
      42,
      11,
      28,
      28,
      18,
      27,
      29,
      25,
      27,
      19,
      55,
      44,
      30,
      30,
      27,
      24,
      36,
      23,
      36,
      14,
      32,
      26,
      29,
      47,
      17,
      26,
      25,
      39,
      41,
      35,
      5,
      20,
      23,
      24,
      37,
      33,
      37,
      26
    ],
    "format": "number",
    "hideTable": false,
    "label": "Days to close a finding",
    "size": "lg",
    "skeletonActive": false,
    "summary": "Most findings close in 20 to 40 days.",
    "unit": "days",
    "countLabel": "Findings",
    "rangeLabel": "Days to close",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-histogram"
    }
  }
}`,...ho.parameters?.docs?.source}}},go.parameters={...go.parameters,docs:{...go.parameters?.docs,source:{originalSource:`{
  "name": "Budget used in percent, small",
  "args": {
    "binCount": 0,
    "binWidth": 10,
    "color": 5,
    "data": [
      75,
      88,
      55,
      77,
      86,
      68,
      59,
      57,
      78,
      113,
      48,
      46,
      70,
      59,
      75,
      57,
      69,
      73,
      73,
      72,
      46,
      74,
      70,
      66,
      51,
      81,
      69,
      81,
      57,
      101,
      42,
      67,
      86,
      65,
      88,
      85,
      80,
      60,
      62,
      61,
      78,
      65,
      35,
      84,
      85,
      101,
      74,
      55,
      62,
      53,
      85,
      84,
      66,
      40,
      94,
      94,
      56,
      96,
      69,
      101,
      76,
      83,
      86,
      77
    ],
    "format": "percent",
    "hideTable": false,
    "label": "Budget used by project",
    "size": "sm",
    "skeletonActive": false,
    "summary": "Most of the 64 projects used 50% to 90% of their budget.",
    "unit": "",
    "min": 20,
    "max": 120,
    "countLabel": "Projects",
    "rangeLabel": "Budget used",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-histogram"
    }
  }
}`,...go.parameters?.docs?.source}}}})))()}var ts=t({Sample1:()=>rs,Sample2:()=>is,Sample3:()=>as,__namedExportsOrder:()=>os,default:()=>ns}),ns,rs,is,as,os;function ss(){return(ss=e((()=>{n(),ns={render:r,title:`Components/Data visualization/Horizontal bar chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the category column in the table of the data. Without it, the text `category` of the language of the page: "Category" in English.',table:{category:`Settings`,type:{summary:`string`}}},color:{control:`number`,name:`color`,description:`The categorical color of the bars, from 1 to 8.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},sort:{control:`select`,options:[`value`,`none`],name:`sort`,description:`The order of the bars: value (largest first) or none (the order of the data).`,table:{category:`Settings`,type:{summary:`'value' | 'none'`},defaultValue:{summary:`"value"`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:'The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-horizontal-bar-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; } & Partial<ChartPoint>`}}},"cf-horizontal-bar-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:`A chart that compares one value across categories as horizontal bars, with the category names at the left.

\`<cf-horizontal-bar-chart>\``}},confection:{guidance:`## When to use

- Compare accounts or projects by name. The names are long and read in full at the left.
- Rank categories, such as October 2026 spend for each account, largest first.
- Show 8 to 30 categories. The chart grows taller with each one.
- Show a part-to-whole split with more than 6 parts, or parts that are close in size.

## When not to use

- There are 3 to 7 categories with short names: use [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs).
- The categories are dates or periods: use [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs).
- Each bar splits into parts: use [\`stacked-bar-chart\`](?path=/docs/components-data-visualization-stacked-bar-chart--docs).
- Few parts make up one whole and the share is the story: use [\`donut-chart\`](?path=/docs/components-data-visualization-donut-chart--docs).
- The values include negatives: use [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs), which draws below zero.

## Content rules

1. Name the chart for what it measures and for which period: "Service spend by account, October 2026".
2. Write category names in full, such as "Northgate Clinic". Use the short name only when the consumer shows both.
3. Write the summary as one sentence that states the finding.
4. Keep names under 40 characters. A longer name is cut with an ellipsis, and the full name stays in the data table.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: the values are written as text (tooltip, reading, and table), and every series is named in text.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1. They use text tokens, never a series color.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and text keeps its size.
- 1.4.11 Non-text contrast: marks meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip, and it stays until the pointer leaves or focus moves. The tooltip repeats values that the arrow-key reading and the data table also give, and it does not take the pointer.
- 2.1.1 Keyboard: every value is reachable with the arrow keys, and the data table opens with Enter or Space.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs): few categories with short names, or values below zero.
- [\`stacked-bar-chart\`](?path=/docs/components-data-visualization-stacked-bar-chart--docs): the same layout with bars that split into parts.
- [\`donut-chart\`](?path=/docs/components-data-visualization-donut-chart--docs): a few parts of one whole.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs): the parts every chart shares.`,components:{"cf-horizontal-bar-chart":{attributes:{categoryLabel:`category-label`,color:`color`,format:`format`,hideTable:`hide-table`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,sort:`sort`,summary:`summary`,unit:`unit`,valueLabel:`value-label`},defaults:{color:1,data:[],format:`number`,hideTable:!1,label:``,size:`md`,skeletonActive:!1,sort:`value`,summary:``,unit:``}}},events:[`cf-point-focus`]}}},rs={name:`Spend by project, largest first`,args:{color:1,data:[{label:`Records team`,value:58280},{label:`Orders`,value:43490},{label:`Storefront`,value:73910},{label:`Booking`,value:29890},{label:`Platform`,value:24010},{label:`Analytics`,value:18740},{label:`Search`,value:15220},{label:`Archive`,value:11980}],format:`currency`,hideTable:!1,label:`Spend by project`,size:`md`,skeletonActive:!1,sort:`value`,summary:`Storefront spent the most, $73,910. Archive spent the least, $11,980.`,unit:``,categoryLabel:`Project`,valueLabel:`Spend, October 2026`,innerHTML:``},parameters:{confection:{tag:`cf-horizontal-bar-chart`}}},is={name:`Open findings, data order, color 2`,args:{color:2,data:[{label:`Records team`,value:128},{label:`Orders`,value:96},{label:`Storefront`,value:74},{label:`Booking`,value:61},{label:`Platform`,value:33}],format:`number`,hideTable:!1,label:`Open findings by project`,size:`sm`,skeletonActive:!1,sort:`none`,summary:`Records team has the most open findings, 128.`,unit:``,categoryLabel:`Project`,valueLabel:`Open findings`,innerHTML:``},parameters:{confection:{tag:`cf-horizontal-bar-chart`}}},as={name:`Backup success rate, large`,args:{color:4,data:[{label:`Records team`,value:99.6},{label:`Storefront`,value:98.9},{label:`Booking`,value:97.2},{label:`Orders`,value:94.8},{label:`Platform`,value:99.9}],format:`percent`,hideTable:!1,label:`Backup success rate`,size:`lg`,skeletonActive:!1,sort:`value`,summary:`Orders has the lowest backup success rate, 94.8%.`,unit:``,categoryLabel:`Project`,valueLabel:`Backups that succeeded`,innerHTML:``},parameters:{confection:{tag:`cf-horizontal-bar-chart`}}},os=[`Sample1`,`Sample2`,`Sample3`],rs.parameters={...rs.parameters,docs:{...rs.parameters?.docs,source:{originalSource:`{
  "name": "Spend by project, largest first",
  "args": {
    "color": 1,
    "data": [
      {
        "label": "Records team",
        "value": 58280
      },
      {
        "label": "Orders",
        "value": 43490
      },
      {
        "label": "Storefront",
        "value": 73910
      },
      {
        "label": "Booking",
        "value": 29890
      },
      {
        "label": "Platform",
        "value": 24010
      },
      {
        "label": "Analytics",
        "value": 18740
      },
      {
        "label": "Search",
        "value": 15220
      },
      {
        "label": "Archive",
        "value": 11980
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Spend by project",
    "size": "md",
    "skeletonActive": false,
    "sort": "value",
    "summary": "Storefront spent the most, $73,910. Archive spent the least, $11,980.",
    "unit": "",
    "categoryLabel": "Project",
    "valueLabel": "Spend, October 2026",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-horizontal-bar-chart"
    }
  }
}`,...rs.parameters?.docs?.source}}},is.parameters={...is.parameters,docs:{...is.parameters?.docs,source:{originalSource:`{
  "name": "Open findings, data order, color 2",
  "args": {
    "color": 2,
    "data": [
      {
        "label": "Records team",
        "value": 128
      },
      {
        "label": "Orders",
        "value": 96
      },
      {
        "label": "Storefront",
        "value": 74
      },
      {
        "label": "Booking",
        "value": 61
      },
      {
        "label": "Platform",
        "value": 33
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Open findings by project",
    "size": "sm",
    "skeletonActive": false,
    "sort": "none",
    "summary": "Records team has the most open findings, 128.",
    "unit": "",
    "categoryLabel": "Project",
    "valueLabel": "Open findings",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-horizontal-bar-chart"
    }
  }
}`,...is.parameters?.docs?.source}}},as.parameters={...as.parameters,docs:{...as.parameters?.docs,source:{originalSource:`{
  "name": "Backup success rate, large",
  "args": {
    "color": 4,
    "data": [
      {
        "label": "Records team",
        "value": 99.6
      },
      {
        "label": "Storefront",
        "value": 98.9
      },
      {
        "label": "Booking",
        "value": 97.2
      },
      {
        "label": "Orders",
        "value": 94.8
      },
      {
        "label": "Platform",
        "value": 99.9
      }
    ],
    "format": "percent",
    "hideTable": false,
    "label": "Backup success rate",
    "size": "lg",
    "skeletonActive": false,
    "sort": "value",
    "summary": "Orders has the lowest backup success rate, 94.8%.",
    "unit": "",
    "categoryLabel": "Project",
    "valueLabel": "Backups that succeeded",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-horizontal-bar-chart"
    }
  }
}`,...as.parameters?.docs?.source}}}})))()}var cs=t({Sample1:()=>us,Sample2:()=>ds,Sample3:()=>fs,__namedExportsOrder:()=>ps,default:()=>ls}),ls,us,ds,fs,ps;function ms(){return(ms=e((()=>{n(),ls={render:r,title:`Components/Data visualization/Interactive legend`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},hidden:{control:`object`,name:`hidden`,description:`The keys of the series that are switched off.`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`LegendItem[]`,detail:`export interface LegendItem {
  key: string;
  label: string;
  slot?: number;
  shape?: 'square' | 'dot' | 'line' | 'triangle' | 'diamond';
  tone?: 'neutral';
  value?: string;
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:'The accessible name of the legend. Without it, the text `series` of the language of the page: "Series" in English.',table:{category:`Settings`,type:{summary:`string`}}},minVisible:{control:`number`,name:`minVisible`,description:`The fewest series that must stay on.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},"cf-interactive-legend event cf-series-toggle":{name:`cf-series-toggle`,description:`When an item is switched or Show all is chosen. detail: { key, visible, hidden }.`,control:!1,table:{category:`Events`,type:{summary:`SeriesToggleDetail`}}}},parameters:{docs:{description:{component:'A legend whose items switch series on and off. Each item is a toggle button with aria-pressed. A series keeps its color slot while it is hidden and when the series around it change. `items` is \\[{ key, label, slot, shape, value }]. `slot` (1 to 8) is the categorical color, and defaults to the item\'s position. `shape` is square (default), dot, line, triangle, diamond, and `tone="neutral"` draws the neutral color. `hidden` is the list of hidden keys.\n\n`<cf-interactive-legend>`'}},confection:{guidance:`## When to use

- A chart of 3 to 8 series where readers compare subsets, such as the daily spend of 4 accounts.
- A chart that is crowded when every series shows.
- A scatter plot with groups the reader wants to compare one at a time.

## When not to use

- A chart with 1 or 2 series: use the plain [\`legend\`](?path=/docs/components-data-display-legend--docs).
- A legend that only explains colors and has no effect on the chart: use [\`legend\`](?path=/docs/components-data-display-legend--docs).
- A filter that changes the data set, not the display: use [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs).
- More than 8 series: group the smaller ones as "Other" before you chart them.

## Content rules

1. Series names are the names people use: "Ridgeline Outfitters". Use the same name in the chart, the tooltip, and the table.
2. A value, when shown, uses the chart's number format.
3. The group's accessible name says what the series are: "Accounts".
4. Do not rename the buttons by state. The name stays the same, and \`aria-pressed\` carries the state.

## Accessibility

- 1.3.1 Info and relationships: the items are \`button\` elements in a \`group\` with a name.
- 1.4.1 Use of color: a hidden series is shown by a dashed outline, a crossed-out eye, and a muted name, as well as a faint swatch. The swatch shape matches the chart marks.
- 1.4.3 Contrast (minimum): the name is 4.5:1 or more in both states.
- 1.4.11 Non-text contrast: the outline and the swatch of a shown series have at least 3:1 contrast with the surface.
- 2.1.1 Keyboard: every item works with Tab, Enter, and Space.
- 2.4.7 Focus visible: each item shows the focus ring.
- 2.5.8 Target size (minimum): each item is at least 32 px tall, and 24 px under compact density.
- 4.1.2 Name, role, value: the role is \`button\` and the value is \`aria-pressed\`.
- 4.1.3 Status messages: a polite live region announces each change.
- ARIA pattern: Button, toggle button (WAI-ARIA Authoring Practices).

## Related items

- [\`legend\`](?path=/docs/components-data-display-legend--docs): the plain legend with no behavior.
- [\`scatter-plot\`](?path=/docs/components-data-visualization-scatter-plot--docs), [\`bubble-chart\`](?path=/docs/components-data-visualization-bubble-chart--docs): charts that use it with \`interactive-legend\`.
- [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs): a chart a page can pair with it, with \`hide-legend\`.
- [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs): filters that change the data set.`,components:{"cf-interactive-legend":{attributes:{label:`label`,minVisible:`min-visible`},defaults:{hidden:[],items:[],minVisible:1}}},events:[`cf-series-toggle`]}}},us={name:`Four series with last values`,args:{hidden:[],items:[{key:`storefront`,label:`Storefront`,slot:1,value:`$2,330`},{key:`booking`,label:`Booking`,slot:2,value:`$1,930`},{key:`records`,label:`Records team`,slot:3,value:`$1,880`},{key:`orders`,label:`Orders`,slot:4,value:`$1,420`}],minVisible:1,label:`Projects`,innerHTML:``},parameters:{confection:{tag:`cf-interactive-legend`}}},ds={name:`Dot shapes, one series off`,args:{hidden:[`booking`],items:[{key:`storefront`,label:`Storefront`,slot:1,shape:`dot`},{key:`booking`,label:`Booking`,slot:2,shape:`dot`},{key:`records`,label:`Records team`,slot:3,shape:`dot`},{key:`orders`,label:`Orders`,slot:4,shape:`dot`}],minVisible:1,label:`Projects`,innerHTML:``},parameters:{confection:{tag:`cf-interactive-legend`}}},fs={name:`Mixed shapes with a neutral entry`,args:{hidden:[],items:[{key:`actual`,label:`Actual`,slot:1,shape:`line`},{key:`forecast`,label:`Forecast`,slot:2,shape:`diamond`},{key:`alerts`,label:`Alerts`,slot:3,shape:`triangle`},{key:`budget`,label:`Budget`,tone:`neutral`,shape:`line`}],minVisible:2,label:`Measures`,innerHTML:``},parameters:{confection:{tag:`cf-interactive-legend`}}},ps=[`Sample1`,`Sample2`,`Sample3`],us.parameters={...us.parameters,docs:{...us.parameters?.docs,source:{originalSource:`{
  "name": "Four series with last values",
  "args": {
    "hidden": [],
    "items": [
      {
        "key": "storefront",
        "label": "Storefront",
        "slot": 1,
        "value": "$2,330"
      },
      {
        "key": "booking",
        "label": "Booking",
        "slot": 2,
        "value": "$1,930"
      },
      {
        "key": "records",
        "label": "Records team",
        "slot": 3,
        "value": "$1,880"
      },
      {
        "key": "orders",
        "label": "Orders",
        "slot": 4,
        "value": "$1,420"
      }
    ],
    "minVisible": 1,
    "label": "Projects",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-interactive-legend"
    }
  }
}`,...us.parameters?.docs?.source}}},ds.parameters={...ds.parameters,docs:{...ds.parameters?.docs,source:{originalSource:`{
  "name": "Dot shapes, one series off",
  "args": {
    "hidden": [
      "booking"
    ],
    "items": [
      {
        "key": "storefront",
        "label": "Storefront",
        "slot": 1,
        "shape": "dot"
      },
      {
        "key": "booking",
        "label": "Booking",
        "slot": 2,
        "shape": "dot"
      },
      {
        "key": "records",
        "label": "Records team",
        "slot": 3,
        "shape": "dot"
      },
      {
        "key": "orders",
        "label": "Orders",
        "slot": 4,
        "shape": "dot"
      }
    ],
    "minVisible": 1,
    "label": "Projects",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-interactive-legend"
    }
  }
}`,...ds.parameters?.docs?.source}}},fs.parameters={...fs.parameters,docs:{...fs.parameters?.docs,source:{originalSource:`{
  "name": "Mixed shapes with a neutral entry",
  "args": {
    "hidden": [],
    "items": [
      {
        "key": "actual",
        "label": "Actual",
        "slot": 1,
        "shape": "line"
      },
      {
        "key": "forecast",
        "label": "Forecast",
        "slot": 2,
        "shape": "diamond"
      },
      {
        "key": "alerts",
        "label": "Alerts",
        "slot": 3,
        "shape": "triangle"
      },
      {
        "key": "budget",
        "label": "Budget",
        "tone": "neutral",
        "shape": "line"
      }
    ],
    "minVisible": 2,
    "label": "Measures",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-interactive-legend"
    }
  }
}`,...fs.parameters?.docs?.source}}}})))()}var hs=t({Sample1:()=>_s,Sample2:()=>ec,Sample3:()=>tc,__namedExportsOrder:()=>nc,default:()=>gs}),gs,_s,ec,tc,nc;function rc(){return(rc=e((()=>{n(),gs={render:r,title:`Components/Data visualization/Line chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},annotations:{control:`object`,name:`annotations`,description:`Notes to place on the chart, each at a data point.`,table:{category:`Settings`,type:{summary:`DateNote[]`,detail:`export interface DateNote {
  date: string;
  series?: string;
  text: string;
}`},defaultValue:{summary:`[]`}}},area:{control:`boolean`,name:`area`,description:`Fills the area under the line.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},dateLabel:{control:`text`,name:`dateLabel`,description:'The name of the date column in the table of the data. Without it, the text `date` of the language of the page: "Date" in English.',table:{category:`Settings`,type:{summary:`string`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideLegend:{control:`boolean`,name:`hideLegend`,description:`Leaves out the legend.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The highest value of the value axis.`,table:{category:`Settings`,type:{summary:`number`}}},min:{control:`number`,name:`min`,description:`The lowest value of the value axis.`,table:{category:`Settings`,type:{summary:`number`}}},reference:{control:`object`,name:`reference`,description:`One reference line, with a value and a label, such as a budget limit.`,table:{category:`Settings`,type:{summary:`ChartReference | null`,detail:`export interface ChartReference {
  value: number;
  label: string;
  variant?: 'target' | 'threshold' | 'today';
}`}}},references:{control:`object`,name:`references`,description:`Reference lines to draw across the chart, each with a value and a label.`,table:{category:`Settings`,type:{summary:`ChartReference[]`,detail:`export interface ChartReference {
  value: number;
  label: string;
  variant?: 'target' | 'threshold' | 'today';
}`},defaultValue:{summary:`[]`}}},series:{control:`object`,name:`series`,description:`The series to draw, each with its name and values.`,table:{category:`Settings`,type:{summary:`LineSeries[]`,detail:`export interface LineSeries {
  key: string;
  label: string;
  slot?: number;
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-line-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a date becomes the active reading, by pointer or keyboard. detail: { index, date, values }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; date: string | undefined; values: Readonly<Record<string, number | null | undefined>> | undefined; }`}}},"cf-line-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A chart that shows one or more series over time as lines. `series` is \\[{ key, label }]. `data` is \\[{ date: '2026-10-01', values: { \\[key]: number } }], in date order. A series takes the categorical color of its position in `series`, or of its `slot` (1 to 8) when it has one, so a series keeps its color when others are removed. `references` is \\[{ value, label, variant }] and draws a reference line for each; `reference` is one of them. `annotations` is \\[{ date, series, text }] and labels the point of a series at a date. `min` and `max` fix the ends of the value axis, so several charts can share one scale.\n\n`<cf-line-chart>`"}},confection:{guidance:'## When to use\n\n- 1 to 5 series that change over dates: daily spend, open findings, request volume, or uptime.\n- A comparison of the shape of 2 to 5 series over the same dates, such as daily spend of 3 accounts.\n- A series that is compared with one fixed limit, such as a daily budget (use `reference`).\n\n## When not to use\n\n- Values for categories with no order in time: use [`bar-chart`](?path=/docs/components-data-visualization-bar-chart--docs), [`column-chart`](?path=/docs/components-data-visualization-column-chart--docs), or [`horizontal-bar-chart`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs).\n- A trend inside a sentence or a tile with no axes: use [`sparkline`](?path=/docs/components-data-visualization-sparkline--docs).\n- Parts of a whole: use [`stacked-bar-chart`](?path=/docs/components-data-visualization-stacked-bar-chart--docs) or [`donut-chart`](?path=/docs/components-data-visualization-donut-chart--docs).\n- More than 5 series: group the smaller series as "Other", or show 1 chart for each group.\n- 2 value scales in 1 chart. A line chart has 1 value axis.\n\n## Content rules\n\n1. The title of the chart or the `label` states what is plotted and the period: "Daily spend, October 2026".\n2. The `summary` is one sentence with a figure: "Harbor Supply Company spend grew fastest, from about $1,620 to $1,900 a day."\n3. Series names are the names people use: "Ridgeline Outfitters". Do not shorten them in the legend and spell them differently in the table.\n4. Dates are written "Oct 1" on the axis and "October 1, 2026" in the tooltip and the table.\n5. Currency shows whole dollars. Use the same number format in the end labels, the tooltip, and the table.\n6. Text never takes a series color. The line key and the end dot carry the identity.\n\n## Accessibility\n\n- 1.1.1 Non-text content: the plot is `aria-hidden`. The `summary` states the finding, and the data table holds every value.\n- 1.3.1 Info and relationships: the chart is a `figure`. The plot is a labelled group that is described by the summary.\n- 1.4.1 Use of color: every line is named in the legend, ends in a labelled dot, and is listed by name in the tooltip and the table.\n- 1.4.11 Non-text contrast: each series color has at least 3:1 contrast with the surface in both modes.\n- 2.1.1 Keyboard: every date and every series value can be read with the arrow keys.\n- 2.4.7 Focus visible: the plot shows the focus ring.\n- 2.5.8 Target size (minimum): the table disclosure is at least 24 px tall.\n- 4.1.3 Status messages: the live region announces each date reading.\n- ARIA pattern: None. The plot is a `group` with a name, and the live region announces readings.\n\n## Related items\n\n- [`chart-card`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds the chart, its title, takeaway, and freshness line.\n- [`chart-with-table-fallback`](?path=/docs/components-data-visualization-chart-with-table-fallback--docs): the rules for the summary and the data table.\n- [`sparkline`](?path=/docs/components-data-visualization-sparkline--docs): a line with no axes.\n- [`chart-axis`](?path=/docs/components-data-visualization-chart-axis--docs), [`chart-tooltip`](?path=/docs/components-data-visualization-chart-tooltip--docs), [`chart-data-table`](?path=/docs/components-data-visualization-chart-data-table--docs), [`legend`](?path=/docs/components-data-display-legend--docs): the parts it reuses.\n- [`bar-chart`](?path=/docs/components-data-visualization-bar-chart--docs): categories instead of dates.',components:{"cf-line-chart":{attributes:{area:`area`,dateLabel:`date-label`,format:`format`,hideLegend:`hide-legend`,hideTable:`hide-table`,label:`label`,max:`max`,min:`min`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`},defaults:{annotations:[],area:!1,data:[],format:`number`,hideLegend:!1,hideTable:!1,label:``,references:[],series:[],size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},_s={name:`Three projects with a budget line`,args:{annotations:[],area:!1,data:[{date:`2026-10-01`,values:{storefront:2230,booking:1736,records:1558}},{date:`2026-10-02`,values:{storefront:2312,booking:1892,records:1663}},{date:`2026-10-03`,values:{storefront:2198,booking:1822,records:1726}},{date:`2026-10-04`,values:{storefront:2370,booking:1946,records:1609}},{date:`2026-10-05`,values:{storefront:2282,booking:1784,records:1668}},{date:`2026-10-06`,values:{storefront:2166,booking:1884,records:1665}},{date:`2026-10-07`,values:{storefront:2324,booking:1942,records:1750}},{date:`2026-10-08`,values:{storefront:2256,booking:1820,records:1639}},{date:`2026-10-09`,values:{storefront:2382,booking:1874,records:1814}},{date:`2026-10-10`,values:{storefront:2222,booking:1866,records:1729}},{date:`2026-10-11`,values:{storefront:2324,booking:1946,records:1616}},{date:`2026-10-12`,values:{storefront:2384,booking:1830,records:1777}},{date:`2026-10-13`,values:{storefront:2264,booking:2e3,records:1712}},{date:`2026-10-14`,values:{storefront:2320,booking:1910,records:1841}},{date:`2026-10-15`,values:{storefront:2314,booking:1792,records:1684}},{date:`2026-10-16`,values:{storefront:2396,booking:1948,records:1789}},{date:`2026-10-17`,values:{storefront:2282,booking:1878,records:1852}},{date:`2026-10-18`,values:{storefront:2454,booking:2002,records:1735}},{date:`2026-10-19`,values:{storefront:2366,booking:1840,records:1794}},{date:`2026-10-20`,values:{storefront:2250,booking:1940,records:1791}},{date:`2026-10-21`,values:{storefront:2408,booking:1998,records:1876}},{date:`2026-10-22`,values:{storefront:2340,booking:1876,records:1765}},{date:`2026-10-23`,values:{storefront:2466,booking:1930,records:1940}},{date:`2026-10-24`,values:{storefront:2306,booking:1922,records:1855}},{date:`2026-10-25`,values:{storefront:2408,booking:2002,records:1742}},{date:`2026-10-26`,values:{storefront:2468,booking:1886,records:1903}},{date:`2026-10-27`,values:{storefront:2348,booking:2056,records:1838}},{date:`2026-10-28`,values:{storefront:2404,booking:1966,records:1967}},{date:`2026-10-29`,values:{storefront:2398,booking:1848,records:1810}},{date:`2026-10-30`,values:{storefront:2480,booking:2004,records:1915}}],format:`currency`,hideLegend:!1,hideTable:!1,label:`Daily spend, October 2026`,references:[],series:[{key:`storefront`,label:`Storefront`},{key:`booking`,label:`Booking`},{key:`records`,label:`Records team`}],size:`md`,skeletonActive:!1,summary:`Storefront spends the most each day and stays under the $2,600 daily budget.`,unit:``,reference:{value:2600,label:`Daily budget`},innerHTML:``},parameters:{confection:{tag:`cf-line-chart`}}},ec={name:`One project as an area, large`,args:{annotations:[],area:!0,data:[{date:`2026-10-01`,values:{storefront:2230}},{date:`2026-10-02`,values:{storefront:2312}},{date:`2026-10-03`,values:{storefront:2198}},{date:`2026-10-04`,values:{storefront:2370}},{date:`2026-10-05`,values:{storefront:2282}},{date:`2026-10-06`,values:{storefront:2166}},{date:`2026-10-07`,values:{storefront:2324}},{date:`2026-10-08`,values:{storefront:2256}},{date:`2026-10-09`,values:{storefront:2382}},{date:`2026-10-10`,values:{storefront:2222}},{date:`2026-10-11`,values:{storefront:2324}},{date:`2026-10-12`,values:{storefront:2384}},{date:`2026-10-13`,values:{storefront:2264}},{date:`2026-10-14`,values:{storefront:2320}},{date:`2026-10-15`,values:{storefront:2314}},{date:`2026-10-16`,values:{storefront:2396}},{date:`2026-10-17`,values:{storefront:2282}},{date:`2026-10-18`,values:{storefront:2454}},{date:`2026-10-19`,values:{storefront:2366}},{date:`2026-10-20`,values:{storefront:2250}},{date:`2026-10-21`,values:{storefront:2408}},{date:`2026-10-22`,values:{storefront:2340}},{date:`2026-10-23`,values:{storefront:2466}},{date:`2026-10-24`,values:{storefront:2306}},{date:`2026-10-25`,values:{storefront:2408}},{date:`2026-10-26`,values:{storefront:2468}},{date:`2026-10-27`,values:{storefront:2348}},{date:`2026-10-28`,values:{storefront:2404}},{date:`2026-10-29`,values:{storefront:2398}},{date:`2026-10-30`,values:{storefront:2480}}],format:`currency`,hideLegend:!1,hideTable:!1,label:`Daily spend, October 2026`,references:[],series:[{key:`storefront`,label:`Storefront`}],size:`lg`,skeletonActive:!1,summary:`Storefront spend rose slowly through October.`,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-line-chart`}}},tc={name:`With a gap in the data, small`,args:{annotations:[{date:`2026-10-10`,series:`booking`,text:`Booking was closed`}],area:!1,data:[{date:`2026-10-01`,values:{storefront:2230,booking:1736}},{date:`2026-10-02`,values:{storefront:2312,booking:1892}},{date:`2026-10-03`,values:{storefront:2198,booking:1822}},{date:`2026-10-04`,values:{storefront:2370,booking:1946}},{date:`2026-10-05`,values:{storefront:2282,booking:1784}},{date:`2026-10-06`,values:{storefront:2166,booking:1884}},{date:`2026-10-07`,values:{storefront:2324,booking:1942}},{date:`2026-10-08`,values:{storefront:2256,booking:1820}},{date:`2026-10-09`,values:{storefront:2382,booking:1874}},{date:`2026-10-10`,values:{storefront:2222,booking:1866}},{date:`2026-10-11`,values:{storefront:2324,booking:1946}},{date:`2026-10-12`,values:{storefront:2384,booking:1830}},{date:`2026-10-13`,values:{storefront:2264,booking:null}},{date:`2026-10-14`,values:{storefront:2320,booking:null}},{date:`2026-10-15`,values:{storefront:2314,booking:null}},{date:`2026-10-16`,values:{storefront:2396,booking:1948}},{date:`2026-10-17`,values:{storefront:2282,booking:1878}},{date:`2026-10-18`,values:{storefront:2454,booking:2002}},{date:`2026-10-19`,values:{storefront:2366,booking:1840}},{date:`2026-10-20`,values:{storefront:2250,booking:1940}},{date:`2026-10-21`,values:{storefront:2408,booking:1998}},{date:`2026-10-22`,values:{storefront:2340,booking:1876}},{date:`2026-10-23`,values:{storefront:2466,booking:1930}},{date:`2026-10-24`,values:{storefront:2306,booking:1922}},{date:`2026-10-25`,values:{storefront:2408,booking:2002}},{date:`2026-10-26`,values:{storefront:2468,booking:1886}},{date:`2026-10-27`,values:{storefront:2348,booking:2056}},{date:`2026-10-28`,values:{storefront:2404,booking:1966}},{date:`2026-10-29`,values:{storefront:2398,booking:1848}},{date:`2026-10-30`,values:{storefront:2480,booking:2004}}],format:`currency`,hideLegend:!1,hideTable:!1,label:`Daily spend, October 2026`,references:[],series:[{key:`storefront`,label:`Storefront`},{key:`booking`,label:`Booking`,slot:3}],size:`sm`,skeletonActive:!1,summary:`Booking has no data from October 13 to 15.`,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-line-chart`}}},nc=[`Sample1`,`Sample2`,`Sample3`],_s.parameters={..._s.parameters,docs:{..._s.parameters?.docs,source:{originalSource:`{
  "name": "Three projects with a budget line",
  "args": {
    "annotations": [],
    "area": false,
    "data": [
      {
        "date": "2026-10-01",
        "values": {
          "storefront": 2230,
          "booking": 1736,
          "records": 1558
        }
      },
      {
        "date": "2026-10-02",
        "values": {
          "storefront": 2312,
          "booking": 1892,
          "records": 1663
        }
      },
      {
        "date": "2026-10-03",
        "values": {
          "storefront": 2198,
          "booking": 1822,
          "records": 1726
        }
      },
      {
        "date": "2026-10-04",
        "values": {
          "storefront": 2370,
          "booking": 1946,
          "records": 1609
        }
      },
      {
        "date": "2026-10-05",
        "values": {
          "storefront": 2282,
          "booking": 1784,
          "records": 1668
        }
      },
      {
        "date": "2026-10-06",
        "values": {
          "storefront": 2166,
          "booking": 1884,
          "records": 1665
        }
      },
      {
        "date": "2026-10-07",
        "values": {
          "storefront": 2324,
          "booking": 1942,
          "records": 1750
        }
      },
      {
        "date": "2026-10-08",
        "values": {
          "storefront": 2256,
          "booking": 1820,
          "records": 1639
        }
      },
      {
        "date": "2026-10-09",
        "values": {
          "storefront": 2382,
          "booking": 1874,
          "records": 1814
        }
      },
      {
        "date": "2026-10-10",
        "values": {
          "storefront": 2222,
          "booking": 1866,
          "records": 1729
        }
      },
      {
        "date": "2026-10-11",
        "values": {
          "storefront": 2324,
          "booking": 1946,
          "records": 1616
        }
      },
      {
        "date": "2026-10-12",
        "values": {
          "storefront": 2384,
          "booking": 1830,
          "records": 1777
        }
      },
      {
        "date": "2026-10-13",
        "values": {
          "storefront": 2264,
          "booking": 2000,
          "records": 1712
        }
      },
      {
        "date": "2026-10-14",
        "values": {
          "storefront": 2320,
          "booking": 1910,
          "records": 1841
        }
      },
      {
        "date": "2026-10-15",
        "values": {
          "storefront": 2314,
          "booking": 1792,
          "records": 1684
        }
      },
      {
        "date": "2026-10-16",
        "values": {
          "storefront": 2396,
          "booking": 1948,
          "records": 1789
        }
      },
      {
        "date": "2026-10-17",
        "values": {
          "storefront": 2282,
          "booking": 1878,
          "records": 1852
        }
      },
      {
        "date": "2026-10-18",
        "values": {
          "storefront": 2454,
          "booking": 2002,
          "records": 1735
        }
      },
      {
        "date": "2026-10-19",
        "values": {
          "storefront": 2366,
          "booking": 1840,
          "records": 1794
        }
      },
      {
        "date": "2026-10-20",
        "values": {
          "storefront": 2250,
          "booking": 1940,
          "records": 1791
        }
      },
      {
        "date": "2026-10-21",
        "values": {
          "storefront": 2408,
          "booking": 1998,
          "records": 1876
        }
      },
      {
        "date": "2026-10-22",
        "values": {
          "storefront": 2340,
          "booking": 1876,
          "records": 1765
        }
      },
      {
        "date": "2026-10-23",
        "values": {
          "storefront": 2466,
          "booking": 1930,
          "records": 1940
        }
      },
      {
        "date": "2026-10-24",
        "values": {
          "storefront": 2306,
          "booking": 1922,
          "records": 1855
        }
      },
      {
        "date": "2026-10-25",
        "values": {
          "storefront": 2408,
          "booking": 2002,
          "records": 1742
        }
      },
      {
        "date": "2026-10-26",
        "values": {
          "storefront": 2468,
          "booking": 1886,
          "records": 1903
        }
      },
      {
        "date": "2026-10-27",
        "values": {
          "storefront": 2348,
          "booking": 2056,
          "records": 1838
        }
      },
      {
        "date": "2026-10-28",
        "values": {
          "storefront": 2404,
          "booking": 1966,
          "records": 1967
        }
      },
      {
        "date": "2026-10-29",
        "values": {
          "storefront": 2398,
          "booking": 1848,
          "records": 1810
        }
      },
      {
        "date": "2026-10-30",
        "values": {
          "storefront": 2480,
          "booking": 2004,
          "records": 1915
        }
      }
    ],
    "format": "currency",
    "hideLegend": false,
    "hideTable": false,
    "label": "Daily spend, October 2026",
    "references": [],
    "series": [
      {
        "key": "storefront",
        "label": "Storefront"
      },
      {
        "key": "booking",
        "label": "Booking"
      },
      {
        "key": "records",
        "label": "Records team"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "summary": "Storefront spends the most each day and stays under the $2,600 daily budget.",
    "unit": "",
    "reference": {
      "value": 2600,
      "label": "Daily budget"
    },
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-line-chart"
    }
  }
}`,..._s.parameters?.docs?.source}}},ec.parameters={...ec.parameters,docs:{...ec.parameters?.docs,source:{originalSource:`{
  "name": "One project as an area, large",
  "args": {
    "annotations": [],
    "area": true,
    "data": [
      {
        "date": "2026-10-01",
        "values": {
          "storefront": 2230
        }
      },
      {
        "date": "2026-10-02",
        "values": {
          "storefront": 2312
        }
      },
      {
        "date": "2026-10-03",
        "values": {
          "storefront": 2198
        }
      },
      {
        "date": "2026-10-04",
        "values": {
          "storefront": 2370
        }
      },
      {
        "date": "2026-10-05",
        "values": {
          "storefront": 2282
        }
      },
      {
        "date": "2026-10-06",
        "values": {
          "storefront": 2166
        }
      },
      {
        "date": "2026-10-07",
        "values": {
          "storefront": 2324
        }
      },
      {
        "date": "2026-10-08",
        "values": {
          "storefront": 2256
        }
      },
      {
        "date": "2026-10-09",
        "values": {
          "storefront": 2382
        }
      },
      {
        "date": "2026-10-10",
        "values": {
          "storefront": 2222
        }
      },
      {
        "date": "2026-10-11",
        "values": {
          "storefront": 2324
        }
      },
      {
        "date": "2026-10-12",
        "values": {
          "storefront": 2384
        }
      },
      {
        "date": "2026-10-13",
        "values": {
          "storefront": 2264
        }
      },
      {
        "date": "2026-10-14",
        "values": {
          "storefront": 2320
        }
      },
      {
        "date": "2026-10-15",
        "values": {
          "storefront": 2314
        }
      },
      {
        "date": "2026-10-16",
        "values": {
          "storefront": 2396
        }
      },
      {
        "date": "2026-10-17",
        "values": {
          "storefront": 2282
        }
      },
      {
        "date": "2026-10-18",
        "values": {
          "storefront": 2454
        }
      },
      {
        "date": "2026-10-19",
        "values": {
          "storefront": 2366
        }
      },
      {
        "date": "2026-10-20",
        "values": {
          "storefront": 2250
        }
      },
      {
        "date": "2026-10-21",
        "values": {
          "storefront": 2408
        }
      },
      {
        "date": "2026-10-22",
        "values": {
          "storefront": 2340
        }
      },
      {
        "date": "2026-10-23",
        "values": {
          "storefront": 2466
        }
      },
      {
        "date": "2026-10-24",
        "values": {
          "storefront": 2306
        }
      },
      {
        "date": "2026-10-25",
        "values": {
          "storefront": 2408
        }
      },
      {
        "date": "2026-10-26",
        "values": {
          "storefront": 2468
        }
      },
      {
        "date": "2026-10-27",
        "values": {
          "storefront": 2348
        }
      },
      {
        "date": "2026-10-28",
        "values": {
          "storefront": 2404
        }
      },
      {
        "date": "2026-10-29",
        "values": {
          "storefront": 2398
        }
      },
      {
        "date": "2026-10-30",
        "values": {
          "storefront": 2480
        }
      }
    ],
    "format": "currency",
    "hideLegend": false,
    "hideTable": false,
    "label": "Daily spend, October 2026",
    "references": [],
    "series": [
      {
        "key": "storefront",
        "label": "Storefront"
      }
    ],
    "size": "lg",
    "skeletonActive": false,
    "summary": "Storefront spend rose slowly through October.",
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-line-chart"
    }
  }
}`,...ec.parameters?.docs?.source}}},tc.parameters={...tc.parameters,docs:{...tc.parameters?.docs,source:{originalSource:`{
  "name": "With a gap in the data, small",
  "args": {
    "annotations": [
      {
        "date": "2026-10-10",
        "series": "booking",
        "text": "Booking was closed"
      }
    ],
    "area": false,
    "data": [
      {
        "date": "2026-10-01",
        "values": {
          "storefront": 2230,
          "booking": 1736
        }
      },
      {
        "date": "2026-10-02",
        "values": {
          "storefront": 2312,
          "booking": 1892
        }
      },
      {
        "date": "2026-10-03",
        "values": {
          "storefront": 2198,
          "booking": 1822
        }
      },
      {
        "date": "2026-10-04",
        "values": {
          "storefront": 2370,
          "booking": 1946
        }
      },
      {
        "date": "2026-10-05",
        "values": {
          "storefront": 2282,
          "booking": 1784
        }
      },
      {
        "date": "2026-10-06",
        "values": {
          "storefront": 2166,
          "booking": 1884
        }
      },
      {
        "date": "2026-10-07",
        "values": {
          "storefront": 2324,
          "booking": 1942
        }
      },
      {
        "date": "2026-10-08",
        "values": {
          "storefront": 2256,
          "booking": 1820
        }
      },
      {
        "date": "2026-10-09",
        "values": {
          "storefront": 2382,
          "booking": 1874
        }
      },
      {
        "date": "2026-10-10",
        "values": {
          "storefront": 2222,
          "booking": 1866
        }
      },
      {
        "date": "2026-10-11",
        "values": {
          "storefront": 2324,
          "booking": 1946
        }
      },
      {
        "date": "2026-10-12",
        "values": {
          "storefront": 2384,
          "booking": 1830
        }
      },
      {
        "date": "2026-10-13",
        "values": {
          "storefront": 2264,
          "booking": null
        }
      },
      {
        "date": "2026-10-14",
        "values": {
          "storefront": 2320,
          "booking": null
        }
      },
      {
        "date": "2026-10-15",
        "values": {
          "storefront": 2314,
          "booking": null
        }
      },
      {
        "date": "2026-10-16",
        "values": {
          "storefront": 2396,
          "booking": 1948
        }
      },
      {
        "date": "2026-10-17",
        "values": {
          "storefront": 2282,
          "booking": 1878
        }
      },
      {
        "date": "2026-10-18",
        "values": {
          "storefront": 2454,
          "booking": 2002
        }
      },
      {
        "date": "2026-10-19",
        "values": {
          "storefront": 2366,
          "booking": 1840
        }
      },
      {
        "date": "2026-10-20",
        "values": {
          "storefront": 2250,
          "booking": 1940
        }
      },
      {
        "date": "2026-10-21",
        "values": {
          "storefront": 2408,
          "booking": 1998
        }
      },
      {
        "date": "2026-10-22",
        "values": {
          "storefront": 2340,
          "booking": 1876
        }
      },
      {
        "date": "2026-10-23",
        "values": {
          "storefront": 2466,
          "booking": 1930
        }
      },
      {
        "date": "2026-10-24",
        "values": {
          "storefront": 2306,
          "booking": 1922
        }
      },
      {
        "date": "2026-10-25",
        "values": {
          "storefront": 2408,
          "booking": 2002
        }
      },
      {
        "date": "2026-10-26",
        "values": {
          "storefront": 2468,
          "booking": 1886
        }
      },
      {
        "date": "2026-10-27",
        "values": {
          "storefront": 2348,
          "booking": 2056
        }
      },
      {
        "date": "2026-10-28",
        "values": {
          "storefront": 2404,
          "booking": 1966
        }
      },
      {
        "date": "2026-10-29",
        "values": {
          "storefront": 2398,
          "booking": 1848
        }
      },
      {
        "date": "2026-10-30",
        "values": {
          "storefront": 2480,
          "booking": 2004
        }
      }
    ],
    "format": "currency",
    "hideLegend": false,
    "hideTable": false,
    "label": "Daily spend, October 2026",
    "references": [],
    "series": [
      {
        "key": "storefront",
        "label": "Storefront"
      },
      {
        "key": "booking",
        "label": "Booking",
        "slot": 3
      }
    ],
    "size": "sm",
    "skeletonActive": false,
    "summary": "Booking has no data from October 13 to 15.",
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-line-chart"
    }
  }
}`,...tc.parameters?.docs?.source}}}})))()}var ic=t({Sample1:()=>oc,Sample2:()=>sc,Sample3:()=>cc,__namedExportsOrder:()=>lc,default:()=>ac}),ac,oc,sc,cc,lc;function uc(){return(uc=e((()=>{n(),ac={render:r,title:`Components/Data visualization/Matrix grid`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},columns:{control:`object`,name:`columns`,description:`The columns to show, as a list of { key, label }.`,table:{category:`Settings`,type:{summary:`MatrixLine[]`,detail:`export interface MatrixLine {
  key: string;
  label: string;
}`},defaultValue:{summary:`[]`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},emptyHeading:{control:`text`,name:`emptyHeading`,description:'The heading shown when there is nothing to show. Without it, the text `nothingToCompare` of the language of the page: "Nothing to compare yet" in English.',table:{category:`Settings`,type:{summary:`string`}}},emptyText:{control:`text`,name:`emptyText`,description:`The text shown when there is nothing to show.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},rowLabel:{control:`text`,name:`rowLabel`,description:'The name of the row column in the table of the data. Without it, the text `row` of the language of the page: "Row" in English.',table:{category:`Settings`,type:{summary:`string`}}},rows:{control:`object`,name:`rows`,description:`The rows to show, as a list of { key, label }.`,table:{category:`Settings`,type:{summary:`MatrixLine[]`,detail:`export interface MatrixLine {
  key: string;
  label: string;
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},statuses:{control:`object`,name:`statuses`,description:`The statuses a cell can have, each with a key, a label, a short form, a tone, and a shape.`,table:{category:`Settings`,type:{summary:`MatrixStatus[]`,detail:`export interface MatrixStatus {
  key: string;
  label: string;
  short: string;
  tone: ChartTone;
  shape: 'circle' | 'triangle' | 'square' | 'dash';
}`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-matrix-grid event cf-point-focus":{name:`cf-point-focus`,description:`When a cell becomes the active reading, by pointer or keyboard. detail: { index, row, column, status, note }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; row: string | undefined; column: string | undefined; status: FieldValue; note: FieldValue; }`}}},"cf-matrix-grid method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A grid of rows and columns with a symbol and a status name in each cell, such as the state of each compliance control in each project. `rows` and `columns` are \\[{ key, label }]. `data` is \\[{ row, column, status, note }] by key. `statuses` is \\[{ key, label, short, tone, shape }]; the default is Implemented, Partly implemented, Not implemented, and Not applicable. Each status has a color and its own shape, and the cell shows its name when the column is wide enough.\n\n`<cf-matrix-grid>`"}},confection:{guidance:'## When to use\n\n- A categorical status for every pair of 2 lists, such as controls by project or features by environment.\n- A reader who looks for gaps: the rows and columns that are not fully implemented.\n- 4 to 15 rows and 3 to 10 columns.\n\n## When not to use\n\n- A number in each cell, where the size of the value matters: use [`heatmap`](?path=/docs/components-data-visualization-heatmap--docs).\n- One status for each item with no second dimension: use [`data-table`](?path=/docs/components-data-display-data-table--docs) with [`status-pill`](?path=/docs/components-status-status-pill--docs).\n- More than 15 rows or 10 columns: use [`data-table`](?path=/docs/components-data-display-data-table--docs).\n- A single status of a single item: use [`status-pill`](?path=/docs/components-status-status-pill--docs).\n\n## Content rules\n\n1. The `label` states what the grid compares and when: "Compliance controls by project, October 2026".\n2. Status names are verbs or states in plain language: Implemented, Partly implemented, Not implemented, Not applicable. Do not use Pass and Fail for a state that has a gap.\n3. The `summary` is one sentence that names the rows or columns with the most gaps.\n4. Row and column names are the names people use.\n5. A `note` states what is missing and, where it helps, what comes next: "No restore test has been recorded in 2026."\n\n## Accessibility\n\n- 1.1.1 Non-text content: the grid is `aria-hidden`. The `summary` states the finding, and the data table holds every status as text.\n- 1.3.1 Info and relationships: the chart is a `figure`. The grid is a labelled group that is described by the summary.\n- 1.4.1 Use of color: every status has its own shape and a name, as well as its color.\n- 1.4.11 Non-text contrast: each symbol color has at least 3:1 contrast with the cell in both modes.\n- 2.1.1 Keyboard: every cell can be read with the arrow keys.\n- 2.4.7 Focus visible: the grid shows the focus ring.\n- 2.5.8 Target size (minimum): the table disclosure is at least 24 px tall. Cells are read by hover and focus only.\n- 4.1.3 Status messages: the live region announces each reading, such as "Online ordering, Audit logging enabled: Partly implemented. Data access logs are off for 2 storage buckets."\n- ARIA pattern: None. The grid is a `group` with a name, and the live region announces readings.\n\n## Related items\n\n- [`heatmap`](?path=/docs/components-data-visualization-heatmap--docs): a grid with a number in each cell.\n- [`status-pill`](?path=/docs/components-status-status-pill--docs): one status with text and a shape.\n- [`chart-empty-state`](?path=/docs/components-data-visualization-chart-empty-state--docs): the display when there is no data.\n- [`chart-axis`](?path=/docs/components-data-visualization-chart-axis--docs), [`chart-tooltip`](?path=/docs/components-data-visualization-chart-tooltip--docs), [`chart-data-table`](?path=/docs/components-data-visualization-chart-data-table--docs), [`legend`](?path=/docs/components-data-display-legend--docs): the parts it reuses.\n- [`chart-with-table-fallback`](?path=/docs/components-data-visualization-chart-with-table-fallback--docs): the rules for the summary and the data table.',components:{"cf-matrix-grid":{attributes:{emptyHeading:`empty-heading`,emptyText:`empty-text`,format:`format`,hideTable:`hide-table`,label:`label`,rowLabel:`row-label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`},defaults:{columns:[],data:[],emptyText:``,format:`number`,hideTable:!1,label:``,rows:[],size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},oc={name:`Eight controls, six projects`,args:{columns:[{key:`storefront`,label:`Storefront portal`},{key:`records`,label:`Records archive`},{key:`billing`,label:`Billing`},{key:`orders`,label:`Online orders`},{key:`booking`,label:`Booking system`},{key:`analytics`,label:`Analytics`}],data:[{row:`mfa`,column:`storefront`,status:`met`,note:``},{row:`mfa`,column:`records`,status:`met`,note:``},{row:`mfa`,column:`billing`,status:`met`,note:``},{row:`mfa`,column:`orders`,status:`met`,note:``},{row:`mfa`,column:`booking`,status:`met`,note:``},{row:`mfa`,column:`analytics`,status:`met`,note:``},{row:`encrypt`,column:`storefront`,status:`met`,note:``},{row:`encrypt`,column:`records`,status:`met`,note:``},{row:`encrypt`,column:`billing`,status:`met`,note:``},{row:`encrypt`,column:`orders`,status:`met`,note:``},{row:`encrypt`,column:`booking`,status:`met`,note:``},{row:`encrypt`,column:`analytics`,status:`partial`,note:`One archive bucket still uses a provider-managed key.`},{row:`logging`,column:`storefront`,status:`met`,note:``},{row:`logging`,column:`records`,status:`met`,note:``},{row:`logging`,column:`billing`,status:`met`,note:``},{row:`logging`,column:`orders`,status:`partial`,note:`Data access logs are off for 2 storage buckets.`},{row:`logging`,column:`booking`,status:`met`,note:``},{row:`logging`,column:`analytics`,status:`met`,note:``},{row:`scan`,column:`storefront`,status:`met`,note:``},{row:`scan`,column:`records`,status:`partial`,note:`Container scans cover 3 of 5 services.`},{row:`scan`,column:`billing`,status:`met`,note:``},{row:`scan`,column:`orders`,status:`partial`,note:``},{row:`scan`,column:`booking`,status:`met`,note:``},{row:`scan`,column:`analytics`,status:`met`,note:``},{row:`backup`,column:`storefront`,status:`partial`,note:`No restore test has been recorded in 2026.`},{row:`backup`,column:`records`,status:`met`,note:``},{row:`backup`,column:`billing`,status:`unmet`,note:`No restore test has been recorded in 2026.`},{row:`backup`,column:`orders`,status:`unmet`,note:``},{row:`backup`,column:`booking`,status:`met`,note:``},{row:`backup`,column:`analytics`,status:`na`,note:``},{row:`network`,column:`storefront`,status:`met`,note:``},{row:`network`,column:`records`,status:`met`,note:``},{row:`network`,column:`billing`,status:`met`,note:``},{row:`network`,column:`orders`,status:`met`,note:``},{row:`network`,column:`booking`,status:`partial`,note:``},{row:`network`,column:`analytics`,status:`met`,note:``},{row:`private`,column:`storefront`,status:`met`,note:``},{row:`private`,column:`records`,status:`met`,note:``},{row:`private`,column:`billing`,status:`na`,note:``},{row:`private`,column:`orders`,status:`met`,note:``},{row:`private`,column:`booking`,status:`met`,note:``},{row:`private`,column:`analytics`,status:`na`,note:``},{row:`classify`,column:`storefront`,status:`met`,note:``},{row:`classify`,column:`records`,status:`partial`,note:``},{row:`classify`,column:`billing`,status:`met`,note:``},{row:`classify`,column:`orders`,status:`unmet`,note:``},{row:`classify`,column:`booking`,status:`partial`,note:``},{row:`classify`,column:`analytics`,status:`met`,note:``}],emptyText:``,format:`number`,hideTable:!1,label:`Compliance controls by project, October 2026`,rows:[{key:`mfa`,label:`Multi-factor sign-in`},{key:`encrypt`,label:`Encryption at rest`},{key:`logging`,label:`Audit logging enabled`},{key:`scan`,label:`Vulnerability scanning`},{key:`backup`,label:`Backups tested in 2026`},{key:`network`,label:`Network segmentation`},{key:`private`,label:`Private service access`},{key:`classify`,label:`Data classification`}],size:`md`,skeletonActive:!1,summary:`Multi-factor sign-in is in place everywhere. Backups are the weakest control: 2 projects have not implemented them.`,unit:``,rowLabel:`Control`,innerHTML:``},parameters:{confection:{tag:`cf-matrix-grid`}}},sc={name:`Four controls, four projects`,args:{columns:[{key:`storefront`,label:`Storefront portal`},{key:`records`,label:`Records archive`},{key:`billing`,label:`Billing`},{key:`orders`,label:`Online orders`}],data:[{row:`mfa`,column:`storefront`,status:`met`,note:``},{row:`mfa`,column:`records`,status:`met`,note:``},{row:`mfa`,column:`billing`,status:`met`,note:``},{row:`mfa`,column:`orders`,status:`met`,note:``},{row:`encrypt`,column:`storefront`,status:`met`,note:``},{row:`encrypt`,column:`records`,status:`met`,note:``},{row:`encrypt`,column:`billing`,status:`met`,note:``},{row:`encrypt`,column:`orders`,status:`met`,note:``},{row:`logging`,column:`storefront`,status:`met`,note:``},{row:`logging`,column:`records`,status:`met`,note:``},{row:`logging`,column:`billing`,status:`met`,note:``},{row:`logging`,column:`orders`,status:`partial`,note:`Data access logs are off for 2 storage buckets.`},{row:`scan`,column:`storefront`,status:`met`,note:``},{row:`scan`,column:`records`,status:`partial`,note:`Container scans cover 3 of 5 services.`},{row:`scan`,column:`billing`,status:`met`,note:``},{row:`scan`,column:`orders`,status:`partial`,note:``}],emptyText:``,format:`number`,hideTable:!1,label:`Compliance controls by project, October 2026`,rows:[{key:`mfa`,label:`Multi-factor sign-in`},{key:`encrypt`,label:`Encryption at rest`},{key:`logging`,label:`Audit logging enabled`},{key:`scan`,label:`Vulnerability scanning`}],size:`md`,skeletonActive:!1,summary:`Three of the 16 cells are partly implemented.`,unit:``,rowLabel:`Control`,innerHTML:``},parameters:{confection:{tag:`cf-matrix-grid`}}},cc={name:`Custom statuses`,args:{columns:[{key:`api`,label:`API`},{key:`web`,label:`Web`},{key:`worker`,label:`Worker`}],data:[{row:`unit`,column:`api`,status:`pass`,note:``},{row:`unit`,column:`web`,status:`pass`,note:``},{row:`unit`,column:`worker`,status:`pass`,note:``},{row:`contract`,column:`api`,status:`pass`,note:``},{row:`contract`,column:`web`,status:`warn`,note:`2 contracts are pending review.`},{row:`contract`,column:`worker`,status:`pass`,note:``},{row:`load`,column:`api`,status:`fail`,note:`Latency is above the limit at 800 requests per second.`},{row:`load`,column:`web`,status:`skip`,note:``},{row:`load`,column:`worker`,status:`skip`,note:``},{row:`scan`,column:`api`,status:`pass`,note:``},{row:`scan`,column:`web`,status:`pass`,note:``},{row:`scan`,column:`worker`,status:`warn`,note:`One medium finding is open.`}],emptyText:``,format:`number`,hideTable:!1,label:`Release readiness by service`,rows:[{key:`unit`,label:`Unit tests`},{key:`contract`,label:`Contract tests`},{key:`load`,label:`Load test`},{key:`scan`,label:`Security scan`}],size:`md`,skeletonActive:!1,summary:`The API fails its load test. The web service and the worker skip it.`,unit:``,rowLabel:`Check`,statuses:[{key:`pass`,label:`Passed`,short:`Pass`,tone:`good`,shape:`circle`},{key:`warn`,label:`Passed with warnings`,short:`Warn`,tone:`caution`,shape:`triangle`},{key:`fail`,label:`Failed`,short:`Fail`,tone:`bad`,shape:`square`},{key:`skip`,label:`Skipped`,short:`Skip`,tone:`neutral`,shape:`dash`}],innerHTML:``},parameters:{confection:{tag:`cf-matrix-grid`}}},lc=[`Sample1`,`Sample2`,`Sample3`],oc.parameters={...oc.parameters,docs:{...oc.parameters?.docs,source:{originalSource:`{
  "name": "Eight controls, six projects",
  "args": {
    "columns": [
      {
        "key": "storefront",
        "label": "Storefront portal"
      },
      {
        "key": "records",
        "label": "Records archive"
      },
      {
        "key": "billing",
        "label": "Billing"
      },
      {
        "key": "orders",
        "label": "Online orders"
      },
      {
        "key": "booking",
        "label": "Booking system"
      },
      {
        "key": "analytics",
        "label": "Analytics"
      }
    ],
    "data": [
      {
        "row": "mfa",
        "column": "storefront",
        "status": "met",
        "note": ""
      },
      {
        "row": "mfa",
        "column": "records",
        "status": "met",
        "note": ""
      },
      {
        "row": "mfa",
        "column": "billing",
        "status": "met",
        "note": ""
      },
      {
        "row": "mfa",
        "column": "orders",
        "status": "met",
        "note": ""
      },
      {
        "row": "mfa",
        "column": "booking",
        "status": "met",
        "note": ""
      },
      {
        "row": "mfa",
        "column": "analytics",
        "status": "met",
        "note": ""
      },
      {
        "row": "encrypt",
        "column": "storefront",
        "status": "met",
        "note": ""
      },
      {
        "row": "encrypt",
        "column": "records",
        "status": "met",
        "note": ""
      },
      {
        "row": "encrypt",
        "column": "billing",
        "status": "met",
        "note": ""
      },
      {
        "row": "encrypt",
        "column": "orders",
        "status": "met",
        "note": ""
      },
      {
        "row": "encrypt",
        "column": "booking",
        "status": "met",
        "note": ""
      },
      {
        "row": "encrypt",
        "column": "analytics",
        "status": "partial",
        "note": "One archive bucket still uses a provider-managed key."
      },
      {
        "row": "logging",
        "column": "storefront",
        "status": "met",
        "note": ""
      },
      {
        "row": "logging",
        "column": "records",
        "status": "met",
        "note": ""
      },
      {
        "row": "logging",
        "column": "billing",
        "status": "met",
        "note": ""
      },
      {
        "row": "logging",
        "column": "orders",
        "status": "partial",
        "note": "Data access logs are off for 2 storage buckets."
      },
      {
        "row": "logging",
        "column": "booking",
        "status": "met",
        "note": ""
      },
      {
        "row": "logging",
        "column": "analytics",
        "status": "met",
        "note": ""
      },
      {
        "row": "scan",
        "column": "storefront",
        "status": "met",
        "note": ""
      },
      {
        "row": "scan",
        "column": "records",
        "status": "partial",
        "note": "Container scans cover 3 of 5 services."
      },
      {
        "row": "scan",
        "column": "billing",
        "status": "met",
        "note": ""
      },
      {
        "row": "scan",
        "column": "orders",
        "status": "partial",
        "note": ""
      },
      {
        "row": "scan",
        "column": "booking",
        "status": "met",
        "note": ""
      },
      {
        "row": "scan",
        "column": "analytics",
        "status": "met",
        "note": ""
      },
      {
        "row": "backup",
        "column": "storefront",
        "status": "partial",
        "note": "No restore test has been recorded in 2026."
      },
      {
        "row": "backup",
        "column": "records",
        "status": "met",
        "note": ""
      },
      {
        "row": "backup",
        "column": "billing",
        "status": "unmet",
        "note": "No restore test has been recorded in 2026."
      },
      {
        "row": "backup",
        "column": "orders",
        "status": "unmet",
        "note": ""
      },
      {
        "row": "backup",
        "column": "booking",
        "status": "met",
        "note": ""
      },
      {
        "row": "backup",
        "column": "analytics",
        "status": "na",
        "note": ""
      },
      {
        "row": "network",
        "column": "storefront",
        "status": "met",
        "note": ""
      },
      {
        "row": "network",
        "column": "records",
        "status": "met",
        "note": ""
      },
      {
        "row": "network",
        "column": "billing",
        "status": "met",
        "note": ""
      },
      {
        "row": "network",
        "column": "orders",
        "status": "met",
        "note": ""
      },
      {
        "row": "network",
        "column": "booking",
        "status": "partial",
        "note": ""
      },
      {
        "row": "network",
        "column": "analytics",
        "status": "met",
        "note": ""
      },
      {
        "row": "private",
        "column": "storefront",
        "status": "met",
        "note": ""
      },
      {
        "row": "private",
        "column": "records",
        "status": "met",
        "note": ""
      },
      {
        "row": "private",
        "column": "billing",
        "status": "na",
        "note": ""
      },
      {
        "row": "private",
        "column": "orders",
        "status": "met",
        "note": ""
      },
      {
        "row": "private",
        "column": "booking",
        "status": "met",
        "note": ""
      },
      {
        "row": "private",
        "column": "analytics",
        "status": "na",
        "note": ""
      },
      {
        "row": "classify",
        "column": "storefront",
        "status": "met",
        "note": ""
      },
      {
        "row": "classify",
        "column": "records",
        "status": "partial",
        "note": ""
      },
      {
        "row": "classify",
        "column": "billing",
        "status": "met",
        "note": ""
      },
      {
        "row": "classify",
        "column": "orders",
        "status": "unmet",
        "note": ""
      },
      {
        "row": "classify",
        "column": "booking",
        "status": "partial",
        "note": ""
      },
      {
        "row": "classify",
        "column": "analytics",
        "status": "met",
        "note": ""
      }
    ],
    "emptyText": "",
    "format": "number",
    "hideTable": false,
    "label": "Compliance controls by project, October 2026",
    "rows": [
      {
        "key": "mfa",
        "label": "Multi-factor sign-in"
      },
      {
        "key": "encrypt",
        "label": "Encryption at rest"
      },
      {
        "key": "logging",
        "label": "Audit logging enabled"
      },
      {
        "key": "scan",
        "label": "Vulnerability scanning"
      },
      {
        "key": "backup",
        "label": "Backups tested in 2026"
      },
      {
        "key": "network",
        "label": "Network segmentation"
      },
      {
        "key": "private",
        "label": "Private service access"
      },
      {
        "key": "classify",
        "label": "Data classification"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "summary": "Multi-factor sign-in is in place everywhere. Backups are the weakest control: 2 projects have not implemented them.",
    "unit": "",
    "rowLabel": "Control",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-matrix-grid"
    }
  }
}`,...oc.parameters?.docs?.source}}},sc.parameters={...sc.parameters,docs:{...sc.parameters?.docs,source:{originalSource:`{
  "name": "Four controls, four projects",
  "args": {
    "columns": [
      {
        "key": "storefront",
        "label": "Storefront portal"
      },
      {
        "key": "records",
        "label": "Records archive"
      },
      {
        "key": "billing",
        "label": "Billing"
      },
      {
        "key": "orders",
        "label": "Online orders"
      }
    ],
    "data": [
      {
        "row": "mfa",
        "column": "storefront",
        "status": "met",
        "note": ""
      },
      {
        "row": "mfa",
        "column": "records",
        "status": "met",
        "note": ""
      },
      {
        "row": "mfa",
        "column": "billing",
        "status": "met",
        "note": ""
      },
      {
        "row": "mfa",
        "column": "orders",
        "status": "met",
        "note": ""
      },
      {
        "row": "encrypt",
        "column": "storefront",
        "status": "met",
        "note": ""
      },
      {
        "row": "encrypt",
        "column": "records",
        "status": "met",
        "note": ""
      },
      {
        "row": "encrypt",
        "column": "billing",
        "status": "met",
        "note": ""
      },
      {
        "row": "encrypt",
        "column": "orders",
        "status": "met",
        "note": ""
      },
      {
        "row": "logging",
        "column": "storefront",
        "status": "met",
        "note": ""
      },
      {
        "row": "logging",
        "column": "records",
        "status": "met",
        "note": ""
      },
      {
        "row": "logging",
        "column": "billing",
        "status": "met",
        "note": ""
      },
      {
        "row": "logging",
        "column": "orders",
        "status": "partial",
        "note": "Data access logs are off for 2 storage buckets."
      },
      {
        "row": "scan",
        "column": "storefront",
        "status": "met",
        "note": ""
      },
      {
        "row": "scan",
        "column": "records",
        "status": "partial",
        "note": "Container scans cover 3 of 5 services."
      },
      {
        "row": "scan",
        "column": "billing",
        "status": "met",
        "note": ""
      },
      {
        "row": "scan",
        "column": "orders",
        "status": "partial",
        "note": ""
      }
    ],
    "emptyText": "",
    "format": "number",
    "hideTable": false,
    "label": "Compliance controls by project, October 2026",
    "rows": [
      {
        "key": "mfa",
        "label": "Multi-factor sign-in"
      },
      {
        "key": "encrypt",
        "label": "Encryption at rest"
      },
      {
        "key": "logging",
        "label": "Audit logging enabled"
      },
      {
        "key": "scan",
        "label": "Vulnerability scanning"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "summary": "Three of the 16 cells are partly implemented.",
    "unit": "",
    "rowLabel": "Control",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-matrix-grid"
    }
  }
}`,...sc.parameters?.docs?.source}}},cc.parameters={...cc.parameters,docs:{...cc.parameters?.docs,source:{originalSource:`{
  "name": "Custom statuses",
  "args": {
    "columns": [
      {
        "key": "api",
        "label": "API"
      },
      {
        "key": "web",
        "label": "Web"
      },
      {
        "key": "worker",
        "label": "Worker"
      }
    ],
    "data": [
      {
        "row": "unit",
        "column": "api",
        "status": "pass",
        "note": ""
      },
      {
        "row": "unit",
        "column": "web",
        "status": "pass",
        "note": ""
      },
      {
        "row": "unit",
        "column": "worker",
        "status": "pass",
        "note": ""
      },
      {
        "row": "contract",
        "column": "api",
        "status": "pass",
        "note": ""
      },
      {
        "row": "contract",
        "column": "web",
        "status": "warn",
        "note": "2 contracts are pending review."
      },
      {
        "row": "contract",
        "column": "worker",
        "status": "pass",
        "note": ""
      },
      {
        "row": "load",
        "column": "api",
        "status": "fail",
        "note": "Latency is above the limit at 800 requests per second."
      },
      {
        "row": "load",
        "column": "web",
        "status": "skip",
        "note": ""
      },
      {
        "row": "load",
        "column": "worker",
        "status": "skip",
        "note": ""
      },
      {
        "row": "scan",
        "column": "api",
        "status": "pass",
        "note": ""
      },
      {
        "row": "scan",
        "column": "web",
        "status": "pass",
        "note": ""
      },
      {
        "row": "scan",
        "column": "worker",
        "status": "warn",
        "note": "One medium finding is open."
      }
    ],
    "emptyText": "",
    "format": "number",
    "hideTable": false,
    "label": "Release readiness by service",
    "rows": [
      {
        "key": "unit",
        "label": "Unit tests"
      },
      {
        "key": "contract",
        "label": "Contract tests"
      },
      {
        "key": "load",
        "label": "Load test"
      },
      {
        "key": "scan",
        "label": "Security scan"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "summary": "The API fails its load test. The web service and the worker skip it.",
    "unit": "",
    "rowLabel": "Check",
    "statuses": [
      {
        "key": "pass",
        "label": "Passed",
        "short": "Pass",
        "tone": "good",
        "shape": "circle"
      },
      {
        "key": "warn",
        "label": "Passed with warnings",
        "short": "Warn",
        "tone": "caution",
        "shape": "triangle"
      },
      {
        "key": "fail",
        "label": "Failed",
        "short": "Fail",
        "tone": "bad",
        "shape": "square"
      },
      {
        "key": "skip",
        "label": "Skipped",
        "short": "Skip",
        "tone": "neutral",
        "shape": "dash"
      }
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-matrix-grid"
    }
  }
}`,...cc.parameters?.docs?.source}}}})))()}var dc=t({Sample1:()=>pc,Sample2:()=>mc,Sample3:()=>hc,__namedExportsOrder:()=>gc,default:()=>fc}),fc,pc,mc,hc,gc;function _c(){return(_c=e((()=>{n(),fc={render:r,title:`Components/Data visualization/Meter and progress chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the category column in the table of the data. Without it, the text `measure` of the language of the page: "Measure" in English.',table:{category:`Settings`,type:{summary:`string`}}},color:{control:`number`,name:`color`,description:`The categorical color of the fills, from 1 to 8. A row may set its own.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The highest value, the end of the track. 0 lets the chart choose.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:'The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-meter-and-progress-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a row becomes the active reading, by pointer or keyboard. detail: { index, label, value, target }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; label: string; value: number; target: number; }`}}},"cf-meter-and-progress-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A chart that shows progress toward a target as a row for each measure: a track, a fill up to the value, and a tick at the target. `data` is \\[{ label, value, target, color? }]. The track runs from 0 to `max`, which defaults to the larger of the highest value and the highest target, rounded up to a clean number (100 when the format is percent).\n\n`<cf-meter-and-progress-chart>`"}},confection:{guidance:`## When to use

- Show spend to date against a budget for each account.
- Show the share of controls in place against the required share for each control family.
- Show 1 measure against its goal, such as applications moved to service against the target for the year.

## When not to use

- The task is running and the reader waits for it: use [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs).
- The value is a share of a natural whole with no target: use [\`ring-progress\`](?path=/docs/components-data-visualization-ring-progress--docs).
- There is a limit on 1 value in a small element: use [\`meter-bar\`](?path=/docs/components-data-display-meter-bar--docs).
- The reader compares values with no target: use [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs).
- The value splits into parts: use [\`proportion-bar\`](?path=/docs/components-data-visualization-proportion-bar--docs).

## Content rules

1. Name the chart for what it measures and for which period: "Spend against budget by account, 2026".
2. Name each measure with a noun phrase, in full: "Ridgeline Outfitters".
3. Write the target as a value in the same format as the value: "Target $620,000".
4. Write the summary as one sentence that states the finding, with the gap in numbers.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each row.
- 1.4.1 Use of color: the value and the target are written as text (value labels, tooltip, reading, and table), and the target is a tick with a shape and a position, not a color.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1. They use text tokens, never a series color.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and text keeps its size.
- 1.4.11 Non-text contrast: marks meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip, and it stays until the pointer leaves or focus moves. The tooltip repeats values that the arrow-key reading and the data table also give, and it does not take the pointer.
- 2.1.1 Keyboard: every value is reachable with the arrow keys, and the data table opens with Enter or Space.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs): the same task as a bar for work that is running.
- [\`meter-bar\`](?path=/docs/components-data-display-meter-bar--docs): a limit on 1 value, in a small element.
- [\`ring-progress\`](?path=/docs/components-data-visualization-ring-progress--docs): one value as a share of a whole.
- [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs): values compared with no target.
- \`chart-tooltip, chart-data-table\`: the parts every chart shares.`,components:{"cf-meter-and-progress-chart":{attributes:{categoryLabel:`category-label`,color:`color`,format:`format`,hideTable:`hide-table`,label:`label`,max:`max`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`,valueLabel:`value-label`},defaults:{color:1,data:[],format:`number`,hideTable:!1,label:``,max:0,size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},pc={name:`Spend against budget`,args:{color:1,data:[{label:`Records team`,value:574e3,target:62e4},{label:`Orders`,value:431e3,target:48e4},{label:`Storefront`,value:698e3,target:7e5},{label:`Booking`,value:318e3,target:34e4},{label:`Platform`,value:281e3,target:26e4}],format:`currency`,hideTable:!1,label:`Spend against budget`,max:0,size:`md`,skeletonActive:!1,summary:`Platform is over its budget. Storefront is within $2,000 of its budget.`,unit:``,categoryLabel:`Project`,valueLabel:`Spend to date, 2026`,innerHTML:``},parameters:{confection:{tag:`cf-meter-and-progress-chart`}}},mc={name:`Controls in place, color 3`,args:{color:3,data:[{label:`Access control`,value:94,target:95},{label:`Audit and logging`,value:88,target:95},{label:`Configuration management`,value:71,target:90},{label:`Incident response`,value:100,target:100}],format:`percent`,hideTable:!1,label:`Controls in place`,max:100,size:`md`,skeletonActive:!1,summary:`Configuration management is 19 points below its target.`,unit:``,categoryLabel:`Control family`,valueLabel:`Controls in place`,innerHTML:``},parameters:{confection:{tag:`cf-meter-and-progress-chart`}}},hc={name:`One measure, small`,args:{color:1,data:[{label:`Applications moved to the cloud`,value:62,target:75}],format:`percent`,hideTable:!1,label:`Migration progress`,max:100,size:`sm`,skeletonActive:!1,summary:`62% of applications are moved. The target is 75%.`,unit:``,categoryLabel:`Measure`,valueLabel:`Migrated`,innerHTML:``},parameters:{confection:{tag:`cf-meter-and-progress-chart`}}},gc=[`Sample1`,`Sample2`,`Sample3`],pc.parameters={...pc.parameters,docs:{...pc.parameters?.docs,source:{originalSource:`{
  "name": "Spend against budget",
  "args": {
    "color": 1,
    "data": [
      {
        "label": "Records team",
        "value": 574000,
        "target": 620000
      },
      {
        "label": "Orders",
        "value": 431000,
        "target": 480000
      },
      {
        "label": "Storefront",
        "value": 698000,
        "target": 700000
      },
      {
        "label": "Booking",
        "value": 318000,
        "target": 340000
      },
      {
        "label": "Platform",
        "value": 281000,
        "target": 260000
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Spend against budget",
    "max": 0,
    "size": "md",
    "skeletonActive": false,
    "summary": "Platform is over its budget. Storefront is within $2,000 of its budget.",
    "unit": "",
    "categoryLabel": "Project",
    "valueLabel": "Spend to date, 2026",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-meter-and-progress-chart"
    }
  }
}`,...pc.parameters?.docs?.source}}},mc.parameters={...mc.parameters,docs:{...mc.parameters?.docs,source:{originalSource:`{
  "name": "Controls in place, color 3",
  "args": {
    "color": 3,
    "data": [
      {
        "label": "Access control",
        "value": 94,
        "target": 95
      },
      {
        "label": "Audit and logging",
        "value": 88,
        "target": 95
      },
      {
        "label": "Configuration management",
        "value": 71,
        "target": 90
      },
      {
        "label": "Incident response",
        "value": 100,
        "target": 100
      }
    ],
    "format": "percent",
    "hideTable": false,
    "label": "Controls in place",
    "max": 100,
    "size": "md",
    "skeletonActive": false,
    "summary": "Configuration management is 19 points below its target.",
    "unit": "",
    "categoryLabel": "Control family",
    "valueLabel": "Controls in place",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-meter-and-progress-chart"
    }
  }
}`,...mc.parameters?.docs?.source}}},hc.parameters={...hc.parameters,docs:{...hc.parameters?.docs,source:{originalSource:`{
  "name": "One measure, small",
  "args": {
    "color": 1,
    "data": [
      {
        "label": "Applications moved to the cloud",
        "value": 62,
        "target": 75
      }
    ],
    "format": "percent",
    "hideTable": false,
    "label": "Migration progress",
    "max": 100,
    "size": "sm",
    "skeletonActive": false,
    "summary": "62% of applications are moved. The target is 75%.",
    "unit": "",
    "categoryLabel": "Measure",
    "valueLabel": "Migrated",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-meter-and-progress-chart"
    }
  }
}`,...hc.parameters?.docs?.source}}}})))()}var el=t({Sample1:()=>nl,Sample2:()=>rl,Sample3:()=>il,__namedExportsOrder:()=>al,default:()=>tl}),tl,nl,rl,il,al;function ol(){return(ol=e((()=>{n(),tl={render:r,title:`Components/Data visualization/Mini bars`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},color:{control:`number`,name:`color`,description:`The categorical color of the bars, from 1 to 8.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},data:{control:`object`,name:`data`,description:`The data to draw: a list of numbers, or of { label, value }.`,table:{category:`Settings`,type:{summary:`MiniBarInput[]`,detail:`export type MiniBarInput = number | null | { label?: string; value?: number | null };`},defaultValue:{summary:`[]`}}},decorative:{control:`boolean`,name:`decorative`,description:`Hides the drawing from assistive technology, for bars that sit beside a number that says the same.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},emphasizeLast:{control:`boolean`,name:`emphasizeLast`,description:`Draws every bar but the last one in a muted color.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-mini-bars method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A tiny bar series with no axes, for a table cell or a tile. Its size comes from its container: the height is 1.5em of the text around it, and the width is 6em unless the container sets it. `data` is an array of numbers or of { label, value }.\n\n`<cf-mini-bars>`"}},confection:{guidance:`## When to use

- Show the last 7 days of a count in a table cell, such as failed sign-ins.
- Show a short series in a tile beside its current value.
- Show which period was the highest, or whether the last period rose or fell.

## When not to use

- The values form a long, continuous trend: use [\`sparkline\`](?path=/docs/components-data-visualization-sparkline--docs).
- The values are percentages on a fixed scale: use [\`percent-sparkline\`](?path=/docs/components-data-visualization-percent-sparkline--docs).
- The reader needs to read exact values or the axis: use [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs) or [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs).
- There are more than 24 values: use [\`sparkline\`](?path=/docs/components-data-visualization-sparkline--docs), because bars are too thin to read.

## Content rules

1. Name the measure and the period in the accessible name: "Failed sign-ins, last 7 days".
2. Put the total or the current value as text beside the bars, in the same row or tile.
3. Label each value with its period, such as the weekday, so the accessible name reads in order.
4. Use sentence case and no final period on the name.

## Accessibility

- 1.1.1 Non-text content: the drawing has role \`img\` and a name that lists every value. Decorative mini bars are hidden from assistive technology when the number beside them says the same.
- 1.4.1 Use of color: the values are bar heights. The bar color carries no status.
- 1.4.11 Non-text contrast: the bars meet 3:1 against the surface in both modes, including the neutral of earlier bars.
- 1.4.4 Resize text and 1.4.10 Reflow: the size follows the text around it, 6em by 1.5em.
- 2.3.3 Animation from interactions: the bars do not animate.
- 4.1.2 Name, role, value: role \`img\` with a name.
- ARIA pattern: no APG pattern covers a bar series.

## Related items

- [\`sparkline\`](?path=/docs/components-data-visualization-sparkline--docs): a tiny line for a long trend.
- [\`percent-sparkline\`](?path=/docs/components-data-visualization-percent-sparkline--docs): a tiny line for a percentage.
- [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs): the same columns with axes and labels.
- [\`table\`](?path=/docs/components-data-display-table--docs): holds mini bars in a cell.`,components:{"cf-mini-bars":{attributes:{color:`color`,decorative:`decorative`,emphasizeLast:`emphasize-last`,format:`format`,label:`label`,skeletonActive:`skeleton-active`,unit:`unit`},defaults:{color:1,data:[],decorative:!1,emphasizeLast:!1,format:`number`,label:``,skeletonActive:!1,unit:``}}},events:[]}}},nl={name:`Failed sign-ins, last 7 days`,args:{color:1,data:[{label:`Mon`,value:12},{label:`Tue`,value:9},{label:`Wed`,value:14},{label:`Thu`,value:7},{label:`Fri`,value:11},{label:`Sat`,value:3},{label:`Sun`,value:4}],decorative:!1,emphasizeLast:!1,format:`number`,label:`Failed sign-ins, last 7 days`,skeletonActive:!1,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-mini-bars`}}},rl={name:`Spend, last bar emphasized`,args:{color:2,data:[{label:`Mon`,value:2210},{label:`Tue`,value:2290},{label:`Wed`,value:2340},{label:`Thu`,value:2260},{label:`Fri`,value:2410},{label:`Sat`,value:1480},{label:`Sun`,value:1390}],decorative:!1,emphasizeLast:!0,format:`currency`,label:`Spend, last 7 days`,skeletonActive:!1,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-mini-bars`}}},il={name:`Budget change by month, with a gap`,args:{color:4,data:[{label:`May`,value:3.1},{label:`Jun`,value:5.4},{label:`Jul`,value:-2.2},{label:`Aug`,value:null},{label:`Sep`,value:-4.6},{label:`Oct`,value:2.7}],decorative:!1,emphasizeLast:!1,format:`percent`,label:`Budget change by month`,skeletonActive:!1,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-mini-bars`}}},al=[`Sample1`,`Sample2`,`Sample3`],nl.parameters={...nl.parameters,docs:{...nl.parameters?.docs,source:{originalSource:`{
  "name": "Failed sign-ins, last 7 days",
  "args": {
    "color": 1,
    "data": [
      {
        "label": "Mon",
        "value": 12
      },
      {
        "label": "Tue",
        "value": 9
      },
      {
        "label": "Wed",
        "value": 14
      },
      {
        "label": "Thu",
        "value": 7
      },
      {
        "label": "Fri",
        "value": 11
      },
      {
        "label": "Sat",
        "value": 3
      },
      {
        "label": "Sun",
        "value": 4
      }
    ],
    "decorative": false,
    "emphasizeLast": false,
    "format": "number",
    "label": "Failed sign-ins, last 7 days",
    "skeletonActive": false,
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-mini-bars"
    }
  }
}`,...nl.parameters?.docs?.source}}},rl.parameters={...rl.parameters,docs:{...rl.parameters?.docs,source:{originalSource:`{
  "name": "Spend, last bar emphasized",
  "args": {
    "color": 2,
    "data": [
      {
        "label": "Mon",
        "value": 2210
      },
      {
        "label": "Tue",
        "value": 2290
      },
      {
        "label": "Wed",
        "value": 2340
      },
      {
        "label": "Thu",
        "value": 2260
      },
      {
        "label": "Fri",
        "value": 2410
      },
      {
        "label": "Sat",
        "value": 1480
      },
      {
        "label": "Sun",
        "value": 1390
      }
    ],
    "decorative": false,
    "emphasizeLast": true,
    "format": "currency",
    "label": "Spend, last 7 days",
    "skeletonActive": false,
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-mini-bars"
    }
  }
}`,...rl.parameters?.docs?.source}}},il.parameters={...il.parameters,docs:{...il.parameters?.docs,source:{originalSource:`{
  "name": "Budget change by month, with a gap",
  "args": {
    "color": 4,
    "data": [
      {
        "label": "May",
        "value": 3.1
      },
      {
        "label": "Jun",
        "value": 5.4
      },
      {
        "label": "Jul",
        "value": -2.2
      },
      {
        "label": "Aug",
        "value": null
      },
      {
        "label": "Sep",
        "value": -4.6
      },
      {
        "label": "Oct",
        "value": 2.7
      }
    ],
    "decorative": false,
    "emphasizeLast": false,
    "format": "percent",
    "label": "Budget change by month",
    "skeletonActive": false,
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-mini-bars"
    }
  }
}`,...il.parameters?.docs?.source}}}})))()}var sl=t({Sample1:()=>ll,Sample2:()=>ul,Sample3:()=>dl,__namedExportsOrder:()=>fl,default:()=>cl}),cl,ll,ul,dl,fl;function pl(){return(pl=e((()=>{n(),cl={render:r,title:`Components/Data visualization/Multi-series line chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`3`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},layout:{control:`select`,options:[`auto`,`single`,`multiples`],name:`layout`,description:`One chart with all series, or a grid of small charts: auto (one chart for up to 4 series), single, or multiples.`,table:{category:`Settings`,type:{summary:`'auto' | 'single' | 'multiples'`},defaultValue:{summary:`"auto"`}}},max:{control:`number`,name:`max`,description:`The highest value of the value axis.`,table:{category:`Settings`,type:{summary:`number`}}},min:{control:`number`,name:`min`,description:`The lowest value of the value axis.`,table:{category:`Settings`,type:{summary:`number`}}},series:{control:`object`,name:`series`,description:`The series to draw, each with its name and values.`,table:{category:`Settings`,type:{summary:`LineSeries[]`,detail:`export interface LineSeries {
  key: string;
  label: string;
  slot?: number;
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of each chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-multi-series-line-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A multi-series line chart compares up to 4 series over time in one line chart, and shows a row of small line charts, one for each series, when there are more. The label, format, size, summary, and the ends of the value axis are attributes. `series` is \\[{ key, label }] and `data` is \\[{ date: '2026-10-01', values: { \\[key]: number } }], as in [`cf-line-chart`](?path=/docs/components-data-visualization-line-chart--docs). In small multiples every panel keeps the color of its series and shares one value range.\n\n`<cf-multi-series-line-chart>`"}},confection:{guidance:`## When to use

- Compare the trend of 2 to 4 series on one scale, such as daily spend of 3 accounts.
- Compare the trend of 5 or more series without crossing lines, as small multiples that share one scale.
- Read the latest value of each series from its end label and compare the paths of the series between dates.

## When not to use

- There is 1 series: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs) with one series, or [\`area-chart\`](?path=/docs/components-data-visualization-area-chart--docs).
- The reader needs the total and the make-up of the total: use [\`stacked-area-chart\`](?path=/docs/components-data-visualization-stacked-area-chart--docs).
- The categories are not an ordered sequence of dates: use [\`grouped-bar-chart\`](?path=/docs/components-data-visualization-grouped-bar-chart--docs).
- The reader needs exact values at a few dates: use [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs) or [\`data-table\`](?path=/docs/components-data-display-data-table--docs).

## Content rules

1. Name the chart for what it measures and for which period: "Servers patched by account, October 2026".
2. Name each series with the account or system it measures, in full. A panel title is the series name.
3. Write the summary as one sentence that states the finding.
4. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each row. A panel title is a real heading. The \`heading-level\` attribute (1 to 6, default 3) sets its level.
- 1.4.1 Use of color: every series has a line key and a name in the legend or in a panel title, and its end label and the tooltip use text tokens. Colors are never the only way to tell series apart in small multiples, because each panel is titled.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1. They use text tokens, never a series color.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and text keeps its size.
- 1.4.11 Non-text contrast: marks meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip, and it stays until the pointer leaves or focus moves. The tooltip repeats values that the arrow-key reading and the data table also give, and it does not take the pointer.
- 2.1.1 Keyboard: every value is reachable with the arrow keys, and the data table opens with Enter or Space.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs): draws the lines; this item sets how many series one chart should hold.
- [\`area-chart\`](?path=/docs/components-data-visualization-area-chart--docs): one series with its area filled.
- [\`stacked-area-chart\`](?path=/docs/components-data-visualization-stacked-area-chart--docs): the series stacked into a total.
- [\`sparkline\`](?path=/docs/components-data-visualization-sparkline--docs): a trend with no axes beside a number.
- [\`legend\`](?path=/docs/components-data-display-legend--docs): names the series.
- \`chart-axis, chart-tooltip, chart-data-table\`: the parts every chart shares.`,components:{"cf-multi-series-line-chart":{attributes:{format:`format`,headingLevel:`heading-level`,label:`label`,layout:`layout`,max:`max`,min:`min`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`},defaults:{data:[],format:`number`,headingLevel:3,label:``,layout:`auto`,series:[],size:`md`,skeletonActive:!1,summary:``}}},events:[]}}},ll={name:`Three projects on one chart`,args:{data:[{date:`2026-10-01`,values:{records:22,orders:23,storefront:36}},{date:`2026-10-02`,values:{records:27.1,orders:21.4,storefront:34.7}},{date:`2026-10-03`,values:{records:24.2,orders:18.8,storefront:41.4}},{date:`2026-10-04`,values:{records:33.3,orders:27.2,storefront:36.1}},{date:`2026-10-05`,values:{records:31.4,orders:26.6,storefront:41.8}},{date:`2026-10-06`,values:{records:28.5,orders:34,storefront:45.5}},{date:`2026-10-07`,values:{records:36.6,orders:29.4,storefront:42.2}},{date:`2026-10-08`,values:{records:35.7,orders:35.8,storefront:46.9}},{date:`2026-10-09`,values:{records:42.8,orders:40.2,storefront:47.6}},{date:`2026-10-10`,values:{records:37.9,orders:37.6,storefront:52.3}},{date:`2026-10-11`,values:{records:44,orders:43,storefront:49}},{date:`2026-10-12`,values:{records:48.1,orders:44.4,storefront:57.7}},{date:`2026-10-13`,values:{records:45.2,orders:49.8,storefront:55.4}},{date:`2026-10-14`,values:{records:50.3,orders:47.2,storefront:52.1}},{date:`2026-10-15`,values:{records:51.4,orders:56.6,storefront:59.8}},{date:`2026-10-16`,values:{records:56.5,orders:55,storefront:58.5}},{date:`2026-10-17`,values:{records:53.6,orders:52.4,storefront:65.2}},{date:`2026-10-18`,values:{records:62.7,orders:60.8,storefront:59.9}},{date:`2026-10-19`,values:{records:60.8,orders:60.2,storefront:65.6}},{date:`2026-10-20`,values:{records:57.9,orders:67.6,storefront:69.3}},{date:`2026-10-21`,values:{records:66,orders:63,storefront:66}},{date:`2026-10-22`,values:{records:65.1,orders:69.4,storefront:70.7}},{date:`2026-10-23`,values:{records:72.2,orders:73.8,storefront:71.4}},{date:`2026-10-24`,values:{records:67.3,orders:71.2,storefront:76.1}},{date:`2026-10-25`,values:{records:73.4,orders:76.6,storefront:72.8}},{date:`2026-10-26`,values:{records:77.5,orders:78,storefront:81.5}},{date:`2026-10-27`,values:{records:74.6,orders:83.4,storefront:79.2}},{date:`2026-10-28`,values:{records:79.7,orders:80.8,storefront:75.9}},{date:`2026-10-29`,values:{records:80.8,orders:90.2,storefront:83.6}},{date:`2026-10-30`,values:{records:85.9,orders:88.6,storefront:82.3}}],format:`percent`,headingLevel:3,label:`Servers patched, October 2026`,layout:`auto`,series:[{key:`records`,label:`Records team`},{key:`orders`,label:`Orders`},{key:`storefront`,label:`Storefront`}],size:`md`,skeletonActive:!1,summary:`Storefront started highest, at 36%. Orders ended highest, at 88.6%.`,innerHTML:``},parameters:{confection:{tag:`cf-multi-series-line-chart`}}},ul={name:`Six projects as small multiples`,args:{data:[{date:`2026-10-01`,values:{records:22,orders:23,storefront:36,booking:6,platform:36,archive:9}},{date:`2026-10-02`,values:{records:27.1,orders:21.4,storefront:34.7,booking:12.6,platform:40.4,archive:6.9}},{date:`2026-10-03`,values:{records:24.2,orders:18.8,storefront:41.4,booking:17.2,platform:40.8,archive:16.8}},{date:`2026-10-04`,values:{records:33.3,orders:27.2,storefront:36.1,booking:14.8,platform:45.2,archive:15.7}},{date:`2026-10-05`,values:{records:31.4,orders:26.6,storefront:41.8,booking:20.4,platform:41.6,archive:13.6}},{date:`2026-10-06`,values:{records:28.5,orders:34,storefront:45.5,booking:22,platform:50,archive:22.5}},{date:`2026-10-07`,values:{records:36.6,orders:29.4,storefront:42.2,booking:27.6,platform:47.4,archive:22.4}},{date:`2026-10-08`,values:{records:35.7,orders:35.8,storefront:46.9,booking:25.2,platform:43.8,archive:30.3}},{date:`2026-10-09`,values:{records:42.8,orders:40.2,storefront:47.6,booking:34.8,platform:51.2,archive:26.2}},{date:`2026-10-10`,values:{records:37.9,orders:37.6,storefront:52.3,booking:33.4,platform:49.6,archive:33.1}},{date:`2026-10-11`,values:{records:44,orders:43,storefront:49,booking:31,platform:56,archive:38}},{date:`2026-10-12`,values:{records:48.1,orders:44.4,storefront:57.7,booking:39.6,platform:50.4,archive:35.9}},{date:`2026-10-13`,values:{records:45.2,orders:49.8,storefront:55.4,booking:39.2,platform:55.8,archive:41.8}},{date:`2026-10-14`,values:{records:50.3,orders:47.2,storefront:52.1,booking:46.8,platform:59.2,archive:43.7}},{date:`2026-10-15`,values:{records:51.4,orders:56.6,storefront:59.8,booking:42.4,platform:55.6,archive:49.6}},{date:`2026-10-16`,values:{records:56.5,orders:55,storefront:58.5,booking:49,platform:60,archive:47.5}},{date:`2026-10-17`,values:{records:53.6,orders:52.4,storefront:65.2,booking:53.6,platform:60.4,archive:57.4}},{date:`2026-10-18`,values:{records:62.7,orders:60.8,storefront:59.9,booking:51.2,platform:64.8,archive:56.3}},{date:`2026-10-19`,values:{records:60.8,orders:60.2,storefront:65.6,booking:56.8,platform:61.2,archive:54.2}},{date:`2026-10-20`,values:{records:57.9,orders:67.6,storefront:69.3,booking:58.4,platform:69.6,archive:63.1}},{date:`2026-10-21`,values:{records:66,orders:63,storefront:66,booking:64,platform:67,archive:63}},{date:`2026-10-22`,values:{records:65.1,orders:69.4,storefront:70.7,booking:61.6,platform:63.4,archive:70.9}},{date:`2026-10-23`,values:{records:72.2,orders:73.8,storefront:71.4,booking:71.2,platform:70.8,archive:66.8}},{date:`2026-10-24`,values:{records:67.3,orders:71.2,storefront:76.1,booking:69.8,platform:69.2,archive:73.7}},{date:`2026-10-25`,values:{records:73.4,orders:76.6,storefront:72.8,booking:67.4,platform:75.6,archive:78.6}},{date:`2026-10-26`,values:{records:77.5,orders:78,storefront:81.5,booking:76,platform:70,archive:76.5}},{date:`2026-10-27`,values:{records:74.6,orders:83.4,storefront:79.2,booking:75.6,platform:75.4,archive:82.4}},{date:`2026-10-28`,values:{records:79.7,orders:80.8,storefront:75.9,booking:83.2,platform:78.8,archive:84.3}},{date:`2026-10-29`,values:{records:80.8,orders:90.2,storefront:83.6,booking:78.8,platform:75.2,archive:90.2}},{date:`2026-10-30`,values:{records:85.9,orders:88.6,storefront:82.3,booking:85.4,platform:79.6,archive:88.1}}],format:`percent`,headingLevel:3,label:`Servers patched, October 2026`,layout:`multiples`,series:[{key:`records`,label:`Records team`},{key:`orders`,label:`Orders`},{key:`storefront`,label:`Storefront`},{key:`booking`,label:`Booking`},{key:`platform`,label:`Platform`},{key:`archive`,label:`Archive`}],size:`sm`,skeletonActive:!1,summary:`Every project gained patch coverage through October.`,min:0,max:100,innerHTML:``},parameters:{confection:{tag:`cf-multi-series-line-chart`}}},dl={name:`Four projects, large, one chart`,args:{data:[{date:`2026-10-01`,values:{records:22,orders:23,storefront:36,booking:6}},{date:`2026-10-02`,values:{records:27.1,orders:21.4,storefront:34.7,booking:12.6}},{date:`2026-10-03`,values:{records:24.2,orders:18.8,storefront:41.4,booking:17.2}},{date:`2026-10-04`,values:{records:33.3,orders:27.2,storefront:36.1,booking:14.8}},{date:`2026-10-05`,values:{records:31.4,orders:26.6,storefront:41.8,booking:20.4}},{date:`2026-10-06`,values:{records:28.5,orders:34,storefront:45.5,booking:22}},{date:`2026-10-07`,values:{records:36.6,orders:29.4,storefront:42.2,booking:27.6}},{date:`2026-10-08`,values:{records:35.7,orders:35.8,storefront:46.9,booking:25.2}},{date:`2026-10-09`,values:{records:42.8,orders:40.2,storefront:47.6,booking:34.8}},{date:`2026-10-10`,values:{records:37.9,orders:37.6,storefront:52.3,booking:33.4}},{date:`2026-10-11`,values:{records:44,orders:43,storefront:49,booking:31}},{date:`2026-10-12`,values:{records:48.1,orders:44.4,storefront:57.7,booking:39.6}},{date:`2026-10-13`,values:{records:45.2,orders:49.8,storefront:55.4,booking:39.2}},{date:`2026-10-14`,values:{records:50.3,orders:47.2,storefront:52.1,booking:46.8}},{date:`2026-10-15`,values:{records:51.4,orders:56.6,storefront:59.8,booking:42.4}},{date:`2026-10-16`,values:{records:56.5,orders:55,storefront:58.5,booking:49}},{date:`2026-10-17`,values:{records:53.6,orders:52.4,storefront:65.2,booking:53.6}},{date:`2026-10-18`,values:{records:62.7,orders:60.8,storefront:59.9,booking:51.2}},{date:`2026-10-19`,values:{records:60.8,orders:60.2,storefront:65.6,booking:56.8}},{date:`2026-10-20`,values:{records:57.9,orders:67.6,storefront:69.3,booking:58.4}},{date:`2026-10-21`,values:{records:66,orders:63,storefront:66,booking:64}},{date:`2026-10-22`,values:{records:65.1,orders:69.4,storefront:70.7,booking:61.6}},{date:`2026-10-23`,values:{records:72.2,orders:73.8,storefront:71.4,booking:71.2}},{date:`2026-10-24`,values:{records:67.3,orders:71.2,storefront:76.1,booking:69.8}},{date:`2026-10-25`,values:{records:73.4,orders:76.6,storefront:72.8,booking:67.4}},{date:`2026-10-26`,values:{records:77.5,orders:78,storefront:81.5,booking:76}},{date:`2026-10-27`,values:{records:74.6,orders:83.4,storefront:79.2,booking:75.6}},{date:`2026-10-28`,values:{records:79.7,orders:80.8,storefront:75.9,booking:83.2}},{date:`2026-10-29`,values:{records:80.8,orders:90.2,storefront:83.6,booking:78.8}},{date:`2026-10-30`,values:{records:85.9,orders:88.6,storefront:82.3,booking:85.4}}],format:`percent`,headingLevel:2,label:`Servers patched, October 2026`,layout:`single`,series:[{key:`records`,label:`Records team`},{key:`orders`,label:`Orders`},{key:`storefront`,label:`Storefront`},{key:`booking`,label:`Booking`}],size:`lg`,skeletonActive:!1,summary:`Booking started lowest and rose fastest.`,innerHTML:``},parameters:{confection:{tag:`cf-multi-series-line-chart`}}},fl=[`Sample1`,`Sample2`,`Sample3`],ll.parameters={...ll.parameters,docs:{...ll.parameters?.docs,source:{originalSource:`{
  "name": "Three projects on one chart",
  "args": {
    "data": [
      {
        "date": "2026-10-01",
        "values": {
          "records": 22,
          "orders": 23,
          "storefront": 36
        }
      },
      {
        "date": "2026-10-02",
        "values": {
          "records": 27.1,
          "orders": 21.4,
          "storefront": 34.7
        }
      },
      {
        "date": "2026-10-03",
        "values": {
          "records": 24.2,
          "orders": 18.8,
          "storefront": 41.4
        }
      },
      {
        "date": "2026-10-04",
        "values": {
          "records": 33.3,
          "orders": 27.2,
          "storefront": 36.1
        }
      },
      {
        "date": "2026-10-05",
        "values": {
          "records": 31.4,
          "orders": 26.6,
          "storefront": 41.8
        }
      },
      {
        "date": "2026-10-06",
        "values": {
          "records": 28.5,
          "orders": 34,
          "storefront": 45.5
        }
      },
      {
        "date": "2026-10-07",
        "values": {
          "records": 36.6,
          "orders": 29.4,
          "storefront": 42.2
        }
      },
      {
        "date": "2026-10-08",
        "values": {
          "records": 35.7,
          "orders": 35.8,
          "storefront": 46.9
        }
      },
      {
        "date": "2026-10-09",
        "values": {
          "records": 42.8,
          "orders": 40.2,
          "storefront": 47.6
        }
      },
      {
        "date": "2026-10-10",
        "values": {
          "records": 37.9,
          "orders": 37.6,
          "storefront": 52.3
        }
      },
      {
        "date": "2026-10-11",
        "values": {
          "records": 44,
          "orders": 43,
          "storefront": 49
        }
      },
      {
        "date": "2026-10-12",
        "values": {
          "records": 48.1,
          "orders": 44.4,
          "storefront": 57.7
        }
      },
      {
        "date": "2026-10-13",
        "values": {
          "records": 45.2,
          "orders": 49.8,
          "storefront": 55.4
        }
      },
      {
        "date": "2026-10-14",
        "values": {
          "records": 50.3,
          "orders": 47.2,
          "storefront": 52.1
        }
      },
      {
        "date": "2026-10-15",
        "values": {
          "records": 51.4,
          "orders": 56.6,
          "storefront": 59.8
        }
      },
      {
        "date": "2026-10-16",
        "values": {
          "records": 56.5,
          "orders": 55,
          "storefront": 58.5
        }
      },
      {
        "date": "2026-10-17",
        "values": {
          "records": 53.6,
          "orders": 52.4,
          "storefront": 65.2
        }
      },
      {
        "date": "2026-10-18",
        "values": {
          "records": 62.7,
          "orders": 60.8,
          "storefront": 59.9
        }
      },
      {
        "date": "2026-10-19",
        "values": {
          "records": 60.8,
          "orders": 60.2,
          "storefront": 65.6
        }
      },
      {
        "date": "2026-10-20",
        "values": {
          "records": 57.9,
          "orders": 67.6,
          "storefront": 69.3
        }
      },
      {
        "date": "2026-10-21",
        "values": {
          "records": 66,
          "orders": 63,
          "storefront": 66
        }
      },
      {
        "date": "2026-10-22",
        "values": {
          "records": 65.1,
          "orders": 69.4,
          "storefront": 70.7
        }
      },
      {
        "date": "2026-10-23",
        "values": {
          "records": 72.2,
          "orders": 73.8,
          "storefront": 71.4
        }
      },
      {
        "date": "2026-10-24",
        "values": {
          "records": 67.3,
          "orders": 71.2,
          "storefront": 76.1
        }
      },
      {
        "date": "2026-10-25",
        "values": {
          "records": 73.4,
          "orders": 76.6,
          "storefront": 72.8
        }
      },
      {
        "date": "2026-10-26",
        "values": {
          "records": 77.5,
          "orders": 78,
          "storefront": 81.5
        }
      },
      {
        "date": "2026-10-27",
        "values": {
          "records": 74.6,
          "orders": 83.4,
          "storefront": 79.2
        }
      },
      {
        "date": "2026-10-28",
        "values": {
          "records": 79.7,
          "orders": 80.8,
          "storefront": 75.9
        }
      },
      {
        "date": "2026-10-29",
        "values": {
          "records": 80.8,
          "orders": 90.2,
          "storefront": 83.6
        }
      },
      {
        "date": "2026-10-30",
        "values": {
          "records": 85.9,
          "orders": 88.6,
          "storefront": 82.3
        }
      }
    ],
    "format": "percent",
    "headingLevel": 3,
    "label": "Servers patched, October 2026",
    "layout": "auto",
    "series": [
      {
        "key": "records",
        "label": "Records team"
      },
      {
        "key": "orders",
        "label": "Orders"
      },
      {
        "key": "storefront",
        "label": "Storefront"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "summary": "Storefront started highest, at 36%. Orders ended highest, at 88.6%.",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-multi-series-line-chart"
    }
  }
}`,...ll.parameters?.docs?.source}}},ul.parameters={...ul.parameters,docs:{...ul.parameters?.docs,source:{originalSource:`{
  "name": "Six projects as small multiples",
  "args": {
    "data": [
      {
        "date": "2026-10-01",
        "values": {
          "records": 22,
          "orders": 23,
          "storefront": 36,
          "booking": 6,
          "platform": 36,
          "archive": 9
        }
      },
      {
        "date": "2026-10-02",
        "values": {
          "records": 27.1,
          "orders": 21.4,
          "storefront": 34.7,
          "booking": 12.6,
          "platform": 40.4,
          "archive": 6.9
        }
      },
      {
        "date": "2026-10-03",
        "values": {
          "records": 24.2,
          "orders": 18.8,
          "storefront": 41.4,
          "booking": 17.2,
          "platform": 40.8,
          "archive": 16.8
        }
      },
      {
        "date": "2026-10-04",
        "values": {
          "records": 33.3,
          "orders": 27.2,
          "storefront": 36.1,
          "booking": 14.8,
          "platform": 45.2,
          "archive": 15.7
        }
      },
      {
        "date": "2026-10-05",
        "values": {
          "records": 31.4,
          "orders": 26.6,
          "storefront": 41.8,
          "booking": 20.4,
          "platform": 41.6,
          "archive": 13.6
        }
      },
      {
        "date": "2026-10-06",
        "values": {
          "records": 28.5,
          "orders": 34,
          "storefront": 45.5,
          "booking": 22,
          "platform": 50,
          "archive": 22.5
        }
      },
      {
        "date": "2026-10-07",
        "values": {
          "records": 36.6,
          "orders": 29.4,
          "storefront": 42.2,
          "booking": 27.6,
          "platform": 47.4,
          "archive": 22.4
        }
      },
      {
        "date": "2026-10-08",
        "values": {
          "records": 35.7,
          "orders": 35.8,
          "storefront": 46.9,
          "booking": 25.2,
          "platform": 43.8,
          "archive": 30.3
        }
      },
      {
        "date": "2026-10-09",
        "values": {
          "records": 42.8,
          "orders": 40.2,
          "storefront": 47.6,
          "booking": 34.8,
          "platform": 51.2,
          "archive": 26.2
        }
      },
      {
        "date": "2026-10-10",
        "values": {
          "records": 37.9,
          "orders": 37.6,
          "storefront": 52.3,
          "booking": 33.4,
          "platform": 49.6,
          "archive": 33.1
        }
      },
      {
        "date": "2026-10-11",
        "values": {
          "records": 44,
          "orders": 43,
          "storefront": 49,
          "booking": 31,
          "platform": 56,
          "archive": 38
        }
      },
      {
        "date": "2026-10-12",
        "values": {
          "records": 48.1,
          "orders": 44.4,
          "storefront": 57.7,
          "booking": 39.6,
          "platform": 50.4,
          "archive": 35.9
        }
      },
      {
        "date": "2026-10-13",
        "values": {
          "records": 45.2,
          "orders": 49.8,
          "storefront": 55.4,
          "booking": 39.2,
          "platform": 55.8,
          "archive": 41.8
        }
      },
      {
        "date": "2026-10-14",
        "values": {
          "records": 50.3,
          "orders": 47.2,
          "storefront": 52.1,
          "booking": 46.8,
          "platform": 59.2,
          "archive": 43.7
        }
      },
      {
        "date": "2026-10-15",
        "values": {
          "records": 51.4,
          "orders": 56.6,
          "storefront": 59.8,
          "booking": 42.4,
          "platform": 55.6,
          "archive": 49.6
        }
      },
      {
        "date": "2026-10-16",
        "values": {
          "records": 56.5,
          "orders": 55,
          "storefront": 58.5,
          "booking": 49,
          "platform": 60,
          "archive": 47.5
        }
      },
      {
        "date": "2026-10-17",
        "values": {
          "records": 53.6,
          "orders": 52.4,
          "storefront": 65.2,
          "booking": 53.6,
          "platform": 60.4,
          "archive": 57.4
        }
      },
      {
        "date": "2026-10-18",
        "values": {
          "records": 62.7,
          "orders": 60.8,
          "storefront": 59.9,
          "booking": 51.2,
          "platform": 64.8,
          "archive": 56.3
        }
      },
      {
        "date": "2026-10-19",
        "values": {
          "records": 60.8,
          "orders": 60.2,
          "storefront": 65.6,
          "booking": 56.8,
          "platform": 61.2,
          "archive": 54.2
        }
      },
      {
        "date": "2026-10-20",
        "values": {
          "records": 57.9,
          "orders": 67.6,
          "storefront": 69.3,
          "booking": 58.4,
          "platform": 69.6,
          "archive": 63.1
        }
      },
      {
        "date": "2026-10-21",
        "values": {
          "records": 66,
          "orders": 63,
          "storefront": 66,
          "booking": 64,
          "platform": 67,
          "archive": 63
        }
      },
      {
        "date": "2026-10-22",
        "values": {
          "records": 65.1,
          "orders": 69.4,
          "storefront": 70.7,
          "booking": 61.6,
          "platform": 63.4,
          "archive": 70.9
        }
      },
      {
        "date": "2026-10-23",
        "values": {
          "records": 72.2,
          "orders": 73.8,
          "storefront": 71.4,
          "booking": 71.2,
          "platform": 70.8,
          "archive": 66.8
        }
      },
      {
        "date": "2026-10-24",
        "values": {
          "records": 67.3,
          "orders": 71.2,
          "storefront": 76.1,
          "booking": 69.8,
          "platform": 69.2,
          "archive": 73.7
        }
      },
      {
        "date": "2026-10-25",
        "values": {
          "records": 73.4,
          "orders": 76.6,
          "storefront": 72.8,
          "booking": 67.4,
          "platform": 75.6,
          "archive": 78.6
        }
      },
      {
        "date": "2026-10-26",
        "values": {
          "records": 77.5,
          "orders": 78,
          "storefront": 81.5,
          "booking": 76,
          "platform": 70,
          "archive": 76.5
        }
      },
      {
        "date": "2026-10-27",
        "values": {
          "records": 74.6,
          "orders": 83.4,
          "storefront": 79.2,
          "booking": 75.6,
          "platform": 75.4,
          "archive": 82.4
        }
      },
      {
        "date": "2026-10-28",
        "values": {
          "records": 79.7,
          "orders": 80.8,
          "storefront": 75.9,
          "booking": 83.2,
          "platform": 78.8,
          "archive": 84.3
        }
      },
      {
        "date": "2026-10-29",
        "values": {
          "records": 80.8,
          "orders": 90.2,
          "storefront": 83.6,
          "booking": 78.8,
          "platform": 75.2,
          "archive": 90.2
        }
      },
      {
        "date": "2026-10-30",
        "values": {
          "records": 85.9,
          "orders": 88.6,
          "storefront": 82.3,
          "booking": 85.4,
          "platform": 79.6,
          "archive": 88.1
        }
      }
    ],
    "format": "percent",
    "headingLevel": 3,
    "label": "Servers patched, October 2026",
    "layout": "multiples",
    "series": [
      {
        "key": "records",
        "label": "Records team"
      },
      {
        "key": "orders",
        "label": "Orders"
      },
      {
        "key": "storefront",
        "label": "Storefront"
      },
      {
        "key": "booking",
        "label": "Booking"
      },
      {
        "key": "platform",
        "label": "Platform"
      },
      {
        "key": "archive",
        "label": "Archive"
      }
    ],
    "size": "sm",
    "skeletonActive": false,
    "summary": "Every project gained patch coverage through October.",
    "min": 0,
    "max": 100,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-multi-series-line-chart"
    }
  }
}`,...ul.parameters?.docs?.source}}},dl.parameters={...dl.parameters,docs:{...dl.parameters?.docs,source:{originalSource:`{
  "name": "Four projects, large, one chart",
  "args": {
    "data": [
      {
        "date": "2026-10-01",
        "values": {
          "records": 22,
          "orders": 23,
          "storefront": 36,
          "booking": 6
        }
      },
      {
        "date": "2026-10-02",
        "values": {
          "records": 27.1,
          "orders": 21.4,
          "storefront": 34.7,
          "booking": 12.6
        }
      },
      {
        "date": "2026-10-03",
        "values": {
          "records": 24.2,
          "orders": 18.8,
          "storefront": 41.4,
          "booking": 17.2
        }
      },
      {
        "date": "2026-10-04",
        "values": {
          "records": 33.3,
          "orders": 27.2,
          "storefront": 36.1,
          "booking": 14.8
        }
      },
      {
        "date": "2026-10-05",
        "values": {
          "records": 31.4,
          "orders": 26.6,
          "storefront": 41.8,
          "booking": 20.4
        }
      },
      {
        "date": "2026-10-06",
        "values": {
          "records": 28.5,
          "orders": 34,
          "storefront": 45.5,
          "booking": 22
        }
      },
      {
        "date": "2026-10-07",
        "values": {
          "records": 36.6,
          "orders": 29.4,
          "storefront": 42.2,
          "booking": 27.6
        }
      },
      {
        "date": "2026-10-08",
        "values": {
          "records": 35.7,
          "orders": 35.8,
          "storefront": 46.9,
          "booking": 25.2
        }
      },
      {
        "date": "2026-10-09",
        "values": {
          "records": 42.8,
          "orders": 40.2,
          "storefront": 47.6,
          "booking": 34.8
        }
      },
      {
        "date": "2026-10-10",
        "values": {
          "records": 37.9,
          "orders": 37.6,
          "storefront": 52.3,
          "booking": 33.4
        }
      },
      {
        "date": "2026-10-11",
        "values": {
          "records": 44,
          "orders": 43,
          "storefront": 49,
          "booking": 31
        }
      },
      {
        "date": "2026-10-12",
        "values": {
          "records": 48.1,
          "orders": 44.4,
          "storefront": 57.7,
          "booking": 39.6
        }
      },
      {
        "date": "2026-10-13",
        "values": {
          "records": 45.2,
          "orders": 49.8,
          "storefront": 55.4,
          "booking": 39.2
        }
      },
      {
        "date": "2026-10-14",
        "values": {
          "records": 50.3,
          "orders": 47.2,
          "storefront": 52.1,
          "booking": 46.8
        }
      },
      {
        "date": "2026-10-15",
        "values": {
          "records": 51.4,
          "orders": 56.6,
          "storefront": 59.8,
          "booking": 42.4
        }
      },
      {
        "date": "2026-10-16",
        "values": {
          "records": 56.5,
          "orders": 55,
          "storefront": 58.5,
          "booking": 49
        }
      },
      {
        "date": "2026-10-17",
        "values": {
          "records": 53.6,
          "orders": 52.4,
          "storefront": 65.2,
          "booking": 53.6
        }
      },
      {
        "date": "2026-10-18",
        "values": {
          "records": 62.7,
          "orders": 60.8,
          "storefront": 59.9,
          "booking": 51.2
        }
      },
      {
        "date": "2026-10-19",
        "values": {
          "records": 60.8,
          "orders": 60.2,
          "storefront": 65.6,
          "booking": 56.8
        }
      },
      {
        "date": "2026-10-20",
        "values": {
          "records": 57.9,
          "orders": 67.6,
          "storefront": 69.3,
          "booking": 58.4
        }
      },
      {
        "date": "2026-10-21",
        "values": {
          "records": 66,
          "orders": 63,
          "storefront": 66,
          "booking": 64
        }
      },
      {
        "date": "2026-10-22",
        "values": {
          "records": 65.1,
          "orders": 69.4,
          "storefront": 70.7,
          "booking": 61.6
        }
      },
      {
        "date": "2026-10-23",
        "values": {
          "records": 72.2,
          "orders": 73.8,
          "storefront": 71.4,
          "booking": 71.2
        }
      },
      {
        "date": "2026-10-24",
        "values": {
          "records": 67.3,
          "orders": 71.2,
          "storefront": 76.1,
          "booking": 69.8
        }
      },
      {
        "date": "2026-10-25",
        "values": {
          "records": 73.4,
          "orders": 76.6,
          "storefront": 72.8,
          "booking": 67.4
        }
      },
      {
        "date": "2026-10-26",
        "values": {
          "records": 77.5,
          "orders": 78,
          "storefront": 81.5,
          "booking": 76
        }
      },
      {
        "date": "2026-10-27",
        "values": {
          "records": 74.6,
          "orders": 83.4,
          "storefront": 79.2,
          "booking": 75.6
        }
      },
      {
        "date": "2026-10-28",
        "values": {
          "records": 79.7,
          "orders": 80.8,
          "storefront": 75.9,
          "booking": 83.2
        }
      },
      {
        "date": "2026-10-29",
        "values": {
          "records": 80.8,
          "orders": 90.2,
          "storefront": 83.6,
          "booking": 78.8
        }
      },
      {
        "date": "2026-10-30",
        "values": {
          "records": 85.9,
          "orders": 88.6,
          "storefront": 82.3,
          "booking": 85.4
        }
      }
    ],
    "format": "percent",
    "headingLevel": 2,
    "label": "Servers patched, October 2026",
    "layout": "single",
    "series": [
      {
        "key": "records",
        "label": "Records team"
      },
      {
        "key": "orders",
        "label": "Orders"
      },
      {
        "key": "storefront",
        "label": "Storefront"
      },
      {
        "key": "booking",
        "label": "Booking"
      }
    ],
    "size": "lg",
    "skeletonActive": false,
    "summary": "Booking started lowest and rose fastest.",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-multi-series-line-chart"
    }
  }
}`,...dl.parameters?.docs?.source}}}})))()}var ml=t({Sample1:()=>gl,Sample2:()=>_l,Sample3:()=>eu,__namedExportsOrder:()=>tu,default:()=>hl}),hl,gl,_l,eu,tu;function nu(){return(nu=e((()=>{n(),hl={render:r,title:`Components/Data visualization/Percent sparkline`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},area:{control:`boolean`,name:`area`,description:`Fills the area under the line.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},color:{control:`number`,name:`color`,description:`The categorical color of the line, from 1 to 8.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`SparkValue[]`,detail:`export type SparkValue = number | null | undefined;`},defaultValue:{summary:`[]`}}},decorative:{control:`boolean`,name:`decorative`,description:`Hides the drawing from assistive technology, for a sparkline that sits beside a number that says the same.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"percent"`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},size:{control:`select`,options:[`md`,`lg`],name:`size`,description:`The size of the sparkline: md, or lg for 3em by 12em.`,table:{category:`Settings`,type:{summary:`'md' | 'lg'`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},target:{control:`number`,name:`target`,description:`A target to draw as a line across the scale, as a percent from 0 to 100.`,table:{category:`Settings`,type:{summary:`number`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-percent-sparkline method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A tiny line with no axes that shows a percentage over time. The scale always runs from 0 to 100, so the line's height is the real value. An optional target is drawn as a line across the scale. The size comes from the container, like [`cf-sparkline`](?path=/docs/components-data-visualization-sparkline--docs): the height is 1.5em and the width is 6em unless the container sets it. The large size is 3em by 12em.\n\n`<cf-percent-sparkline>`"}},confection:{guidance:`## When to use

- Show the trend of a rate beside its current value, such as backup success, patch coverage, or MFA sign-ins.
- Compare the level of a rate across rows of a table, where every row shares the same scale.
- Show how near a rate is to a target, with the target drawn across the scale.

## When not to use

- The values are not percentages, or the changes are small next to the whole scale, such as a rate that stays between 97% and 99%: use [\`sparkline\`](?path=/docs/components-data-visualization-sparkline--docs), which scales to its own range.
- The reader needs to read exact values: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs) or [\`data-table\`](?path=/docs/components-data-display-data-table--docs).
- The reader needs the trend of a count or an amount: use [\`sparkline\`](?path=/docs/components-data-visualization-sparkline--docs).
- The percent is the share of one task: use [\`ring-progress\`](?path=/docs/components-data-visualization-ring-progress--docs) or [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs).

## Content rules

1. Name the measure and the period in the accessible name: "Backup success, last 30 days".
2. Put the current value as text beside the sparkline, in the same row or tile.
3. Put the target as text in the table or tile when it matters, such as a "Target" column.
4. Use sentence case and no final period on the name.

## Accessibility

- 1.1.1 Non-text content: the drawing has role \`img\` and a name that states the label, the first, last, lowest, and highest values, and the target. A decorative sparkline is hidden from assistive technology when the number beside it says the same.
- 1.4.1 Use of color: the trend is a line position and a shape. The line color carries no status.
- 1.4.11 Non-text contrast: the line and the end dot meet 3:1 against the surface in both modes.
- 1.4.4 Resize text and 1.4.10 Reflow: the size follows the text around it, 6em by 1.5em.
- 2.3.3 Animation from interactions: the sparkline does not animate.
- 4.1.2 Name, role, value: role \`img\` with a name.
- ARIA pattern: no APG pattern covers a sparkline.

## Related items

- [\`sparkline\`](?path=/docs/components-data-visualization-sparkline--docs): the same line on its own scale, for any measure.
- [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs): the same trend with axes and exact values.
- [\`ring-progress\`](?path=/docs/components-data-visualization-ring-progress--docs): one percent as a ring.
- [\`mini-bars\`](?path=/docs/components-data-visualization-mini-bars--docs): a tiny bar series.`,components:{"cf-percent-sparkline":{attributes:{area:`area`,color:`color`,decorative:`decorative`,format:`format`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,target:`target`,unit:`unit`},defaults:{area:!1,color:1,data:[],decorative:!1,format:`percent`,label:``,size:`md`,skeletonActive:!1,unit:``}}},events:[]}}},gl={name:`Backup success with a target`,args:{area:!1,color:1,data:[69.2,77,74.1,69.9,77.2,75.1,81,75.1,80,83.2,78.9,82,82.4,86.5,82.5,90.3,87.4,83.2,90.5,88.4,94.3,88.4,93.3,96.5,92.2,95.3,95.7,99.5,95.8,99.5],decorative:!1,format:`percent`,label:`Backup success, last 30 days`,size:`md`,skeletonActive:!1,unit:``,target:98,innerHTML:``},parameters:{confection:{tag:`cf-percent-sparkline`}}},_l={name:`Patched servers as an area, large`,args:{area:!0,color:2,data:[37.1,45.1,43.7,50.4,45.2,50.9,54.9,51.3,55.1,56.3,61.2,57.9,66.5,64.3,60.9,68.9,67.5,74.2,69,74.7,78.7,75.1,78.9,80.1,85,81.7,90.3,88.1,84.7,92.7],decorative:!1,format:`percent`,label:`Patched servers, last 30 days`,size:`lg`,skeletonActive:!1,unit:``,target:90,innerHTML:``},parameters:{confection:{tag:`cf-percent-sparkline`}}},eu={name:`MFA sign-ins, decorative`,args:{area:!1,color:3,data:[59.3,53.7,59,62.6,58.6,62,62.8,67.3,63.6,71.8,69.2,65.4,73,71.2,77.5,71.9,77.2,80.8,76.8,80.2,81,85.5,81.8,90,87.4,83.6,91.2,89.4,95.7,90.1],decorative:!0,format:`percent`,label:`MFA sign-ins, last 30 days`,size:`md`,skeletonActive:!1,unit:``,target:95,innerHTML:``},parameters:{confection:{tag:`cf-percent-sparkline`}}},tu=[`Sample1`,`Sample2`,`Sample3`],gl.parameters={...gl.parameters,docs:{...gl.parameters?.docs,source:{originalSource:`{
  "name": "Backup success with a target",
  "args": {
    "area": false,
    "color": 1,
    "data": [
      69.2,
      77,
      74.1,
      69.9,
      77.2,
      75.1,
      81,
      75.1,
      80,
      83.2,
      78.9,
      82,
      82.4,
      86.5,
      82.5,
      90.3,
      87.4,
      83.2,
      90.5,
      88.4,
      94.3,
      88.4,
      93.3,
      96.5,
      92.2,
      95.3,
      95.7,
      99.5,
      95.8,
      99.5
    ],
    "decorative": false,
    "format": "percent",
    "label": "Backup success, last 30 days",
    "size": "md",
    "skeletonActive": false,
    "unit": "",
    "target": 98,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-percent-sparkline"
    }
  }
}`,...gl.parameters?.docs?.source}}},_l.parameters={..._l.parameters,docs:{..._l.parameters?.docs,source:{originalSource:`{
  "name": "Patched servers as an area, large",
  "args": {
    "area": true,
    "color": 2,
    "data": [
      37.1,
      45.1,
      43.7,
      50.4,
      45.2,
      50.9,
      54.9,
      51.3,
      55.1,
      56.3,
      61.2,
      57.9,
      66.5,
      64.3,
      60.9,
      68.9,
      67.5,
      74.2,
      69,
      74.7,
      78.7,
      75.1,
      78.9,
      80.1,
      85,
      81.7,
      90.3,
      88.1,
      84.7,
      92.7
    ],
    "decorative": false,
    "format": "percent",
    "label": "Patched servers, last 30 days",
    "size": "lg",
    "skeletonActive": false,
    "unit": "",
    "target": 90,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-percent-sparkline"
    }
  }
}`,..._l.parameters?.docs?.source}}},eu.parameters={...eu.parameters,docs:{...eu.parameters?.docs,source:{originalSource:`{
  "name": "MFA sign-ins, decorative",
  "args": {
    "area": false,
    "color": 3,
    "data": [
      59.3,
      53.7,
      59,
      62.6,
      58.6,
      62,
      62.8,
      67.3,
      63.6,
      71.8,
      69.2,
      65.4,
      73,
      71.2,
      77.5,
      71.9,
      77.2,
      80.8,
      76.8,
      80.2,
      81,
      85.5,
      81.8,
      90,
      87.4,
      83.6,
      91.2,
      89.4,
      95.7,
      90.1
    ],
    "decorative": true,
    "format": "percent",
    "label": "MFA sign-ins, last 30 days",
    "size": "md",
    "skeletonActive": false,
    "unit": "",
    "target": 95,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-percent-sparkline"
    }
  }
}`,...eu.parameters?.docs?.source}}}})))()}var ru=t({Sample1:()=>au,Sample2:()=>ou,Sample3:()=>su,__namedExportsOrder:()=>cu,default:()=>iu}),iu,au,ou,su,cu;function lu(){return(lu=e((()=>{n(),iu={render:r,title:`Components/Data visualization/Pie chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the category column in the table of the data. Without it, the text `category` of the language of the page: "Category" in English.',table:{category:`Settings`,type:{summary:`string`}}},centerLabel:{control:`text`,name:`centerLabel`,description:'The text in the middle, when the chart is drawn as a ring. Without it, the text `total` of the language of the page: "Total" in English.',table:{category:`Settings`,type:{summary:`string`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:'The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-pie-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a part becomes the active reading, by pointer or keyboard. detail: { index, label, value, share }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; label: string | undefined; value: number | undefined; share: number | undefined; }`}}},"cf-pie-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:'A chart that shows parts of a whole as wedges of a circle, with the share printed on each wedge that has room and a legend that lists each part\'s name, value, and share. It holds at most 5 parts: the smallest fold into "Other". Use [`cf-donut-chart`](?path=/docs/components-data-visualization-donut-chart--docs) for up to 6 parts with a total at the center, and [`cf-horizontal-bar-chart`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs) for more or for comparing similar shares.\n\n`<cf-pie-chart>`'}},confection:{guidance:`## When to use

- Show how one whole splits into 3 to 5 clearly different parts, such as findings by status.
- Show a part-to-whole result in a small space where the reader needs only the rough size of each part.

## When not to use

- There are more than 5 parts: use [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs). The smallest parts of a pie fold into "Other", which hides the data.
- The reader compares similar shares, such as 24% and 27%: use [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs), because people read length better than angle.
- The reader needs the total at the center, or up to 6 parts with a legend of values: use [\`donut-chart\`](?path=/docs/components-data-visualization-donut-chart--docs).
- There are 2 parts, or 1 value against a limit: use a number, or [\`meter-and-progress-chart\`](?path=/docs/components-data-visualization-meter-and-progress-chart--docs).
- The whole changes over time: use [\`stacked-column-chart\`](?path=/docs/components-data-visualization-stacked-column-chart--docs) or [\`stacked-area-chart\`](?path=/docs/components-data-visualization-stacked-area-chart--docs).
- The page needs a thin split beside a figure: use [\`proportion-bar\`](?path=/docs/components-data-visualization-proportion-bar--docs).

## Content rules

1. Name the chart for what it splits and for which period: "Security findings by status, October 2026".
2. Name each part with a noun: "Open", "In progress". Keep part names under 24 characters.
3. Limit the pie to 5 parts. Put "Other" last.
4. Write the summary as one sentence that states the finding.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each row.
- 1.4.1 Use of color: the shares are written as text (legend, tooltip, reading, and table), and every part is named in text in the legend. Wedge colors are never the only way to tell parts apart.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1. They use text tokens, never a series color.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and text keeps its size.
- 1.4.11 Non-text contrast: marks meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip, and it stays until the pointer leaves or focus moves. The tooltip repeats values that the arrow-key reading and the data table also give, and it does not take the pointer.
- 2.1.1 Keyboard: every value is reachable with the arrow keys, and the data table opens with Enter or Space.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.
- Text inside a wedge is white, or dark on the gold slot and on Other, and meets 4.5:1 against the wedge. A wedge with no room for its text has no label.

## Related items

- [\`donut-chart\`](?path=/docs/components-data-visualization-donut-chart--docs): the same split as a ring with the total at the center, for up to 6 parts.
- [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs): ranks the parts, and holds more than 5 parts or similar shares.
- [\`proportion-bar\`](?path=/docs/components-data-visualization-proportion-bar--docs): the same split as one bar.
- [\`legend\`](?path=/docs/components-data-display-legend--docs): names the parts.
- \`chart-tooltip, chart-data-table\`: the parts every chart shares.`,components:{"cf-pie-chart":{attributes:{categoryLabel:`category-label`,centerLabel:`center-label`,format:`format`,hideTable:`hide-table`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`,valueLabel:`value-label`},defaults:{data:[],format:`number`,hideTable:!1,label:``,size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},au={name:`Findings by status`,args:{data:[{label:`Open`,value:197},{label:`In progress`,value:64},{label:`Waiting for the team`,value:41},{label:`Accepted risk`,value:18}],format:`number`,hideTable:!1,label:`Findings by status`,size:`md`,skeletonActive:!1,summary:`Open findings are the largest group, 197 of 320.`,unit:``,categoryLabel:`Status`,valueLabel:`Findings`,innerHTML:``},parameters:{confection:{tag:`cf-pie-chart`}}},ou={name:`Spend by service, small`,args:{data:[{label:`Compute`,value:31200},{label:`Analytics`,value:12180},{label:`Storage`,value:9800}],format:`currency`,hideTable:!1,label:`Spend by service`,size:`sm`,skeletonActive:!1,summary:`Compute was $31,200 of the $53,180 spent.`,unit:``,categoryLabel:`Service`,valueLabel:`Spend, October 2026`,innerHTML:``},parameters:{confection:{tag:`cf-pie-chart`}}},su={name:`Seven teams, large`,args:{data:[{label:`Storefront`,value:128},{label:`Records team`,value:96},{label:`Booking`,value:74},{label:`Billing`,value:61},{label:`Platform`,value:33},{label:`Support`,value:22},{label:`Search`,value:14}],format:`number`,hideTable:!1,label:`Seven teams`,size:`lg`,skeletonActive:!1,summary:`Storefront has the most open findings, 128 of 428.`,unit:``,categoryLabel:`Team`,valueLabel:`Open findings`,innerHTML:``},parameters:{confection:{tag:`cf-pie-chart`}}},cu=[`Sample1`,`Sample2`,`Sample3`],au.parameters={...au.parameters,docs:{...au.parameters?.docs,source:{originalSource:`{
  "name": "Findings by status",
  "args": {
    "data": [
      {
        "label": "Open",
        "value": 197
      },
      {
        "label": "In progress",
        "value": 64
      },
      {
        "label": "Waiting for the team",
        "value": 41
      },
      {
        "label": "Accepted risk",
        "value": 18
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Findings by status",
    "size": "md",
    "skeletonActive": false,
    "summary": "Open findings are the largest group, 197 of 320.",
    "unit": "",
    "categoryLabel": "Status",
    "valueLabel": "Findings",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-pie-chart"
    }
  }
}`,...au.parameters?.docs?.source}}},ou.parameters={...ou.parameters,docs:{...ou.parameters?.docs,source:{originalSource:`{
  "name": "Spend by service, small",
  "args": {
    "data": [
      {
        "label": "Compute",
        "value": 31200
      },
      {
        "label": "Analytics",
        "value": 12180
      },
      {
        "label": "Storage",
        "value": 9800
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Spend by service",
    "size": "sm",
    "skeletonActive": false,
    "summary": "Compute was $31,200 of the $53,180 spent.",
    "unit": "",
    "categoryLabel": "Service",
    "valueLabel": "Spend, October 2026",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-pie-chart"
    }
  }
}`,...ou.parameters?.docs?.source}}},su.parameters={...su.parameters,docs:{...su.parameters?.docs,source:{originalSource:`{
  "name": "Seven teams, large",
  "args": {
    "data": [
      {
        "label": "Storefront",
        "value": 128
      },
      {
        "label": "Records team",
        "value": 96
      },
      {
        "label": "Booking",
        "value": 74
      },
      {
        "label": "Billing",
        "value": 61
      },
      {
        "label": "Platform",
        "value": 33
      },
      {
        "label": "Support",
        "value": 22
      },
      {
        "label": "Search",
        "value": 14
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Seven teams",
    "size": "lg",
    "skeletonActive": false,
    "summary": "Storefront has the most open findings, 128 of 428.",
    "unit": "",
    "categoryLabel": "Team",
    "valueLabel": "Open findings",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-pie-chart"
    }
  }
}`,...su.parameters?.docs?.source}}}})))()}var uu=t({Sample1:()=>fu,Sample2:()=>pu,Sample3:()=>mu,__namedExportsOrder:()=>hu,default:()=>du}),du,fu,pu,mu,hu;function gu(){return(gu=e((()=>{n(),du={render:r,title:`Components/Data visualization/Proportion bar`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the category column in the table of the data. Without it, the text `part` of the language of the page: "Part" in English.',table:{category:`Settings`,type:{summary:`string`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},dense:{control:`boolean`,name:`dense`,description:`Makes the thin form thinner.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},form:{control:`select`,options:[`tall`,`thin`],name:`form`,description:`The form of the bar: tall (prints the share of each part) or thin (prints no text).`,table:{category:`Settings`,type:{summary:`'tall' | 'thin'`},defaultValue:{summary:`"tall"`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideLegend:{control:`boolean`,name:`hideLegend`,description:`Leaves out the legend.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:'The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-proportion-bar event cf-point-focus":{name:`cf-point-focus`,description:`When a part becomes the active reading, by pointer or keyboard. detail: { index, label, value, share }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; label: string; value: number; share: number; }`}}},"cf-proportion-bar method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:`One bar split into parts that add up to a whole. The thin form sits beside figures and prints no text. The tall form prints the share of each part that has room for it. More than 6 parts fold the smallest into "Other".

\`<cf-proportion-bar>\``}},confection:{guidance:`## When to use

- Show how one total splits into up to 6 parts, such as spend by service or open findings by severity.
- Put the make-up of a total in a table row or beside a figure, in the thin form.
- Show a whole at a glance with the share of each part printed in it, in the tall form.

## When not to use

- The reader compares the sizes of the parts with each other: use [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs), which ranks them on one axis.
- The reader needs the exact values of the parts: use [\`donut-chart\`](?path=/docs/components-data-visualization-donut-chart--docs) with its legend, or [\`data-table\`](?path=/docs/components-data-display-data-table--docs).
- There is 1 value against a limit: use [\`meter-and-progress-chart\`](?path=/docs/components-data-visualization-meter-and-progress-chart--docs).
- The whole changes over time: use [\`stacked-column-chart\`](?path=/docs/components-data-visualization-stacked-column-chart--docs) or [\`stacked-area-chart\`](?path=/docs/components-data-visualization-stacked-area-chart--docs).
- There are several wholes to compare on one axis: use [\`stacked-bar-chart\`](?path=/docs/components-data-visualization-stacked-bar-chart--docs).

## Content rules

1. Name the bar for what it splits and for which period: "Service spend by service, October 2026".
2. Name each part with a noun: "Compute", "Storage". Keep part names under 16 characters.
3. Limit the bar to 6 parts. Put "Other" last.
4. Write the summary as one sentence that states the finding.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each row.
- 1.4.1 Use of color: the shares are written as text (tooltip, reading, and table), and every part is named in text in the legend. Part colors are never the only way to tell parts apart, because the order of the blocks matches the order of the legend.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1. They use text tokens, never a series color.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and text keeps its size.
- 1.4.11 Non-text contrast: marks meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip, and it stays until the pointer leaves or focus moves. The tooltip repeats values that the arrow-key reading and the data table also give, and it does not take the pointer.
- 2.1.1 Keyboard: every value is reachable with the arrow keys, and the data table opens with Enter or Space.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.
- Text inside a block is white, or dark on the gold slot and on Other, and meets 4.5:1 against the block. A block with no room for its text has no label.

## Related items

- [\`donut-chart\`](?path=/docs/components-data-visualization-donut-chart--docs): the same split as a ring, with values and shares in the legend.
- [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs): ranks the parts on one axis.
- [\`meter-and-progress-chart\`](?path=/docs/components-data-visualization-meter-and-progress-chart--docs): one value against a limit.
- [\`stacked-bar-chart\`](?path=/docs/components-data-visualization-stacked-bar-chart--docs): several wholes on one axis.
- [\`legend\`](?path=/docs/components-data-display-legend--docs): names the parts.
- \`chart-tooltip, chart-data-table\`: the parts every chart shares.`,components:{"cf-proportion-bar":{attributes:{categoryLabel:`category-label`,dense:`dense`,form:`form`,format:`format`,hideLegend:`hide-legend`,hideTable:`hide-table`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`,valueLabel:`value-label`},defaults:{data:[],dense:!1,form:`tall`,format:`number`,hideLegend:!1,hideTable:!1,label:``,size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},fu={name:`Spend by service, tall bar`,args:{data:[{label:`Compute`,value:31200},{label:`Analytics`,value:12180},{label:`Storage`,value:9800},{label:`Networking`,value:5100},{label:`Logging`,value:1630}],dense:!1,form:`tall`,format:`currency`,hideLegend:!1,hideTable:!1,label:`Spend by service`,size:`md`,skeletonActive:!1,summary:`Compute was 52% of the $59,910 spent in October 2026.`,unit:``,categoryLabel:`Service`,valueLabel:`Spend, October 2026`,innerHTML:``},parameters:{confection:{tag:`cf-proportion-bar`}}},pu={name:`Findings by severity, thin bar`,args:{data:[{label:`Critical`,value:3,color:`severity-critical`},{label:`High`,value:14,color:`severity-high`},{label:`Medium`,value:41,color:`severity-medium`},{label:`Low`,value:67,color:`severity-low`}],dense:!1,form:`thin`,format:`number`,hideLegend:!1,hideTable:!1,label:`Open findings by severity`,size:`md`,skeletonActive:!1,summary:`Low findings are 54% of the 125 open findings.`,unit:``,categoryLabel:`Severity`,valueLabel:`Open findings`,innerHTML:``},parameters:{confection:{tag:`cf-proportion-bar`}}},mu={name:`Seven teams, dense thin bar without legend`,args:{data:[{label:`Storefront`,value:128},{label:`Records team`,value:96},{label:`Booking`,value:74},{label:`Billing`,value:61},{label:`Platform`,value:33},{label:`Support`,value:22},{label:`Search`,value:14}],dense:!0,form:`thin`,format:`number`,hideLegend:!0,hideTable:!1,label:`Open findings by team`,size:`md`,skeletonActive:!1,summary:`Storefront has 30% of the open findings.`,unit:``,categoryLabel:`Team`,valueLabel:`Open findings`,innerHTML:``},parameters:{confection:{tag:`cf-proportion-bar`}}},hu=[`Sample1`,`Sample2`,`Sample3`],fu.parameters={...fu.parameters,docs:{...fu.parameters?.docs,source:{originalSource:`{
  "name": "Spend by service, tall bar",
  "args": {
    "data": [
      {
        "label": "Compute",
        "value": 31200
      },
      {
        "label": "Analytics",
        "value": 12180
      },
      {
        "label": "Storage",
        "value": 9800
      },
      {
        "label": "Networking",
        "value": 5100
      },
      {
        "label": "Logging",
        "value": 1630
      }
    ],
    "dense": false,
    "form": "tall",
    "format": "currency",
    "hideLegend": false,
    "hideTable": false,
    "label": "Spend by service",
    "size": "md",
    "skeletonActive": false,
    "summary": "Compute was 52% of the $59,910 spent in October 2026.",
    "unit": "",
    "categoryLabel": "Service",
    "valueLabel": "Spend, October 2026",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-proportion-bar"
    }
  }
}`,...fu.parameters?.docs?.source}}},pu.parameters={...pu.parameters,docs:{...pu.parameters?.docs,source:{originalSource:`{
  "name": "Findings by severity, thin bar",
  "args": {
    "data": [
      {
        "label": "Critical",
        "value": 3,
        "color": "severity-critical"
      },
      {
        "label": "High",
        "value": 14,
        "color": "severity-high"
      },
      {
        "label": "Medium",
        "value": 41,
        "color": "severity-medium"
      },
      {
        "label": "Low",
        "value": 67,
        "color": "severity-low"
      }
    ],
    "dense": false,
    "form": "thin",
    "format": "number",
    "hideLegend": false,
    "hideTable": false,
    "label": "Open findings by severity",
    "size": "md",
    "skeletonActive": false,
    "summary": "Low findings are 54% of the 125 open findings.",
    "unit": "",
    "categoryLabel": "Severity",
    "valueLabel": "Open findings",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-proportion-bar"
    }
  }
}`,...pu.parameters?.docs?.source}}},mu.parameters={...mu.parameters,docs:{...mu.parameters?.docs,source:{originalSource:`{
  "name": "Seven teams, dense thin bar without legend",
  "args": {
    "data": [
      {
        "label": "Storefront",
        "value": 128
      },
      {
        "label": "Records team",
        "value": 96
      },
      {
        "label": "Booking",
        "value": 74
      },
      {
        "label": "Billing",
        "value": 61
      },
      {
        "label": "Platform",
        "value": 33
      },
      {
        "label": "Support",
        "value": 22
      },
      {
        "label": "Search",
        "value": 14
      }
    ],
    "dense": true,
    "form": "thin",
    "format": "number",
    "hideLegend": true,
    "hideTable": false,
    "label": "Open findings by team",
    "size": "md",
    "skeletonActive": false,
    "summary": "Storefront has 30% of the open findings.",
    "unit": "",
    "categoryLabel": "Team",
    "valueLabel": "Open findings",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-proportion-bar"
    }
  }
}`,...mu.parameters?.docs?.source}}}})))()}var _u=t({Sample1:()=>td,Sample2:()=>nd,Sample3:()=>rd,__namedExportsOrder:()=>id,default:()=>ed}),ed,td,nd,rd,id;function ad(){return(ad=e((()=>{n(),ed={render:r,title:`Components/Data visualization/Pyramid chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the column of levels in the table of the data. Without it, the text `level` of the language of the page: "Level" in English.',table:{category:`Settings`,type:{summary:`string`}}},color:{control:`number`,name:`color`,description:`The categorical color of the levels, from 1 to 8.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:'The name of the column of values in the table of the data. Without it, the text `value` of the language of the page: "Value" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-pyramid-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a level becomes the active reading, by pointer or keyboard. detail: { index, label, value }.`,control:!1,table:{category:`Events`,type:{summary:`PyramidPointFocus`}}},"cf-pyramid-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:'A chart that shows the levels of an order as a pyramid, with the top level first. The area of each level follows its value. `data` is \\[{ label, value }]. A level without a value has no shape and reads "No data".\n\n`<cf-pyramid-chart>`'}},confection:{guidance:`## When to use

- Show the levels of an order in which each level rests on a larger one, such as staff by level, customers by plan, or requests by support level.
- The levels are parts of one whole, so their shares add up to 100%.
- There are 3 to 6 levels.

## When not to use

- The levels are steps that people go through and leave: use [\`funnel-chart\`](?path=/docs/components-data-visualization-funnel-chart--docs).
- The parts have no order: use [\`donut-chart\`](?path=/docs/components-data-visualization-donut-chart--docs) or [\`proportion-bar\`](?path=/docs/components-data-visualization-proportion-bar--docs).
- The reader must compare close values: use [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs). Areas show large differences only.
- A level in the middle is larger than the one under it: use [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs).
- The order has no numbers: use a list.

## Content rules

1. Name the chart for what the levels divide: "Staff by level", "Customers by plan".
2. Write the summary as one sentence that names the main finding: "Three of four people are staff."
3. Give the levels from the top down. The top level comes first in the data.
4. Name each level in one to three words.
5. Count every item in one level only, so the shares are true.
6. Keep a level that has no value in its place. The chart shows "No data" there, and the shares leave it out.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds every value and share.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each level.
- 1.4.1 Use of color: the chart has one color. The name, the value, and a line to the shape tell the levels apart.
- 1.4.3 Contrast (minimum): names, values, shares, and the summary meet 4.5:1 and use text tokens.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and long names wrap.
- 1.4.11 Non-text contrast: the levels meet 3:1 against the surface in both modes, with a space between them.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats what the reading and the table also give.
- 2.1.1 Keyboard: every level is reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing in the chart is animated.
- 2.4.7 Focus visible: the plot shows the focus ring, and the level that is read has an outline.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- Forced colors: levels draw in \`CanvasText\`, and the level that is read has an outline in \`Highlight\`.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its levels.

## Related items

- [\`chart-card\`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds the chart, its title, takeaway, and freshness line.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs): the parts it reuses.
- [\`funnel-chart\`](?path=/docs/components-data-visualization-funnel-chart--docs): how many remain at each step of a process.
- [\`donut-chart\`](?path=/docs/components-data-visualization-donut-chart--docs): parts of a whole that have no order.
- [\`proportion-bar\`](?path=/docs/components-data-visualization-proportion-bar--docs): parts of a whole in one line.`,components:{"cf-pyramid-chart":{attributes:{categoryLabel:`category-label`,color:`color`,format:`format`,hideTable:`hide-table`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`,valueLabel:`value-label`},defaults:{color:1,data:[],format:`number`,hideTable:!1,label:``,size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},td={name:`Staff by level`,args:{color:1,data:[{label:`Directors`,value:12},{label:`Managers`,value:48},{label:`Team leads`,value:130},{label:`Staff`,value:610}],format:`number`,hideTable:!1,label:`Staff by level`,size:`md`,skeletonActive:!1,summary:`Three of four people are staff. Directors and managers together are 8% of the total.`,unit:``,valueLabel:`People`,innerHTML:``},parameters:{confection:{tag:`cf-pyramid-chart`}}},nd={name:`Customers by plan, six levels, one with no data, large`,args:{color:4,data:[{label:`Enterprise`,value:3},{label:`Business`,value:9},{label:`Nonprofit organizations`,value:null},{label:`Team`,value:240},{label:`Personal`,value:1900},{label:`Free`,value:14200}],format:`number`,hideTable:!1,label:`Customers by plan`,size:`lg`,skeletonActive:!1,summary:`Most customers are on the free plan. The nonprofit plan has no data.`,unit:``,categoryLabel:`Plan`,valueLabel:`Customers`,innerHTML:``},parameters:{confection:{tag:`cf-pyramid-chart`}}},rd={name:`Support requests by level, small`,args:{color:2,data:[{label:`Engineering`,value:40},{label:`Specialist`,value:160},{label:`First contact`,value:600}],format:`number`,hideTable:!1,label:`Support requests by level`,size:`sm`,skeletonActive:!1,summary:`The first contact resolves three of four requests.`,unit:``,valueLabel:`Requests`,innerHTML:``},parameters:{confection:{tag:`cf-pyramid-chart`}}},id=[`Sample1`,`Sample2`,`Sample3`],td.parameters={...td.parameters,docs:{...td.parameters?.docs,source:{originalSource:`{
  "name": "Staff by level",
  "args": {
    "color": 1,
    "data": [
      {
        "label": "Directors",
        "value": 12
      },
      {
        "label": "Managers",
        "value": 48
      },
      {
        "label": "Team leads",
        "value": 130
      },
      {
        "label": "Staff",
        "value": 610
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Staff by level",
    "size": "md",
    "skeletonActive": false,
    "summary": "Three of four people are staff. Directors and managers together are 8% of the total.",
    "unit": "",
    "valueLabel": "People",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-pyramid-chart"
    }
  }
}`,...td.parameters?.docs?.source}}},nd.parameters={...nd.parameters,docs:{...nd.parameters?.docs,source:{originalSource:`{
  "name": "Customers by plan, six levels, one with no data, large",
  "args": {
    "color": 4,
    "data": [
      {
        "label": "Enterprise",
        "value": 3
      },
      {
        "label": "Business",
        "value": 9
      },
      {
        "label": "Nonprofit organizations",
        "value": null
      },
      {
        "label": "Team",
        "value": 240
      },
      {
        "label": "Personal",
        "value": 1900
      },
      {
        "label": "Free",
        "value": 14200
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Customers by plan",
    "size": "lg",
    "skeletonActive": false,
    "summary": "Most customers are on the free plan. The nonprofit plan has no data.",
    "unit": "",
    "categoryLabel": "Plan",
    "valueLabel": "Customers",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-pyramid-chart"
    }
  }
}`,...nd.parameters?.docs?.source}}},rd.parameters={...rd.parameters,docs:{...rd.parameters?.docs,source:{originalSource:`{
  "name": "Support requests by level, small",
  "args": {
    "color": 2,
    "data": [
      {
        "label": "Engineering",
        "value": 40
      },
      {
        "label": "Specialist",
        "value": 160
      },
      {
        "label": "First contact",
        "value": 600
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Support requests by level",
    "size": "sm",
    "skeletonActive": false,
    "summary": "The first contact resolves three of four requests.",
    "unit": "",
    "valueLabel": "Requests",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-pyramid-chart"
    }
  }
}`,...rd.parameters?.docs?.source}}}})))()}var od=t({Sample1:()=>cd,Sample2:()=>ld,Sample3:()=>ud,__namedExportsOrder:()=>dd,default:()=>sd}),sd,cd,ld,ud,dd;function fd(){return(fd=e((()=>{n(),sd={render:r,title:`Components/Data visualization/Radar chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the category column in the table of the data. Without it, the text `measure` of the language of the page: "Measure" in English.',table:{category:`Settings`,type:{summary:`string`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The highest value, the outer ring. Left out, the next clean number above the highest value.`,table:{category:`Settings`,type:{summary:`number`}}},series:{control:`object`,name:`series`,description:`The series to draw, each with its name and the key of its values in each row.`,table:{category:`Settings`,type:{summary:`RadarSeries[]`,detail:`export interface RadarSeries {
  key: string;
  label: string;
  slot?: number;
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-radar-chart event cf-point-focus":{name:`cf-point-focus`,description:`When an axis becomes the active reading, by pointer or keyboard. detail: { index, label, values }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; label: string | undefined; values: Readonly<Record<string, number | null | undefined>> | undefined; }`}}},"cf-radar-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A chart that plots up to 2 series on up to 6 axes that share one scale, drawn as filled shapes around a center. `series` is \\[{ key, label }]. `data` is \\[{ label, values: { \\[key]: number } }], one row for each axis. `max` sets the outer ring (default: the next clean number above the highest value). A chart with more than 6 axes or 2 series draws a note that names the better form; its data table still lists every value.\n\n`<cf-radar-chart>`"}},confection:{guidance:'## When to use\n\nUse a radar chart only when all of these are true:\n\n- There are at most 2 series.\n- There are 3 to 6 axes.\n- Every axis uses the same scale and the same unit.\n- The reader needs the overall shape of the profile more than any exact value.\n\nExample: a security posture score for 2 accounts across 5 domains, each scored from 0 to 100.\n\n## When not to use\n\n- Comparing values across categories: use [`grouped-bar-chart`](?path=/docs/components-data-visualization-grouped-bar-chart--docs). Bars on a common baseline are easier to compare than points around a circle, and the area of a radar shape changes with the order of the axes.\n- More than 2 series, or a comparison where each series needs its own reading: use small multiples. Draw 1 small [`bar-chart`](?path=/docs/components-data-visualization-bar-chart--docs) for each series, or 1 [`chart-card`](?path=/docs/components-data-visualization-chart-card--docs) for each series in a `cf-grid`.\n- More than 6 axes, or fewer than 3: use [`bar-chart`](?path=/docs/components-data-visualization-bar-chart--docs) or [`grouped-bar-chart`](?path=/docs/components-data-visualization-grouped-bar-chart--docs). The component draws a note instead of the chart.\n- Axes with different units or different scales.\n- Exact values: use [`bar-chart`](?path=/docs/components-data-visualization-bar-chart--docs). The radar chart has no value labels on the plot.\n- Change over time: use [`line-chart`](?path=/docs/components-data-visualization-line-chart--docs).\n- Parts of a whole: use [`stacked-bar-chart`](?path=/docs/components-data-visualization-stacked-bar-chart--docs), [`donut-chart`](?path=/docs/components-data-visualization-donut-chart--docs), or [`treemap`](?path=/docs/components-data-visualization-treemap--docs).\n\n## Content rules\n\n1. The title of the chart or the `label` states what is scored and the scale: "Security posture score, 0 to 100".\n2. The `summary` is one sentence with a figure: "Harbor Supply Company scores 20 points lower than Ridgeline Outfitters on logging."\n3. Axis names are short nouns that fit on 2 lines. Name the axes the same way in the table.\n4. Series names are the names people use: "Ridgeline Outfitters". Do not shorten them in the legend and spell them differently in the table.\n5. Text never takes a series color. The line key and the vertices carry the identity.\n6. Keep the axes in a fixed order that readers can learn, and use the same order in every chart that is compared.\n\n## Accessibility\n\n- 1.1.1 Non-text content: the plot is `aria-hidden`. The `summary` states the finding, and the data table holds every value.\n- 1.3.1 Info and relationships: the chart is a `figure`. The plot is a labelled group that is described by the summary.\n- 1.4.1 Use of color: with 2 series, each is named in the legend and in the tooltip and the table. The two series colors differ in hue and in the vertex position.\n- 1.4.11 Non-text contrast: each series color has at least 3:1 contrast with the surface in both modes.\n- 2.1.1 Keyboard: every axis and every series value can be read with the arrow keys.\n- 2.4.7 Focus visible: the plot shows the focus ring.\n- 2.5.8 Target size (minimum): the table disclosure is at least 24 px tall.\n- 4.1.3 Status messages: the live region announces each axis reading with every series.\n- ARIA pattern: None. The plot is a `group` with a name, and the live region announces readings.\n\n## Related items\n\n- [`grouped-bar-chart`](?path=/docs/components-data-visualization-grouped-bar-chart--docs): the form to use first for comparing series across categories.\n- [`bar-chart`](?path=/docs/components-data-visualization-bar-chart--docs): 1 small chart for each series, for small multiples, and exact values.\n- [`chart-card`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds the chart, its title, takeaway, and freshness line. One for each series in small multiples.\n- [`chart-with-table-fallback`](?path=/docs/components-data-visualization-chart-with-table-fallback--docs): the rules for the summary and the data table.\n- [`chart-axis`](?path=/docs/components-data-visualization-chart-axis--docs), [`chart-tooltip`](?path=/docs/components-data-visualization-chart-tooltip--docs), [`chart-data-table`](?path=/docs/components-data-visualization-chart-data-table--docs), [`legend`](?path=/docs/components-data-display-legend--docs): the parts it reuses.\n- [`line-chart`](?path=/docs/components-data-visualization-line-chart--docs): change over time.',components:{"cf-radar-chart":{attributes:{categoryLabel:`category-label`,format:`format`,hideTable:`hide-table`,label:`label`,max:`max`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`},defaults:{data:[],format:`number`,hideTable:!1,label:``,series:[],size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},cd={name:`Two teams across five domains`,args:{data:[{label:`Identity and access`,values:{storefront:86,billing:72}},{label:`Network security`,values:{storefront:78,billing:81}},{label:`Data protection`,values:{storefront:91,billing:64}},{label:`Logging and monitoring`,values:{storefront:69,billing:77}},{label:`Policy compliance`,values:{storefront:82,billing:58}}],format:`number`,hideTable:!1,label:`Security posture score by domain, October 2026`,series:[{key:`storefront`,label:`Storefront`},{key:`billing`,label:`Billing`}],size:`md`,skeletonActive:!1,summary:`Storefront scores higher on 3 of 5 domains. Billing leads on network security and logging.`,unit:``,max:100,categoryLabel:`Domain`,innerHTML:``},parameters:{confection:{tag:`cf-radar-chart`}}},ld={name:`One team, small`,args:{data:[{label:`Identity and access`,values:{storefront:86}},{label:`Network security`,values:{storefront:78}},{label:`Data protection`,values:{storefront:91}},{label:`Logging and monitoring`,values:{storefront:69}},{label:`Policy compliance`,values:{storefront:82}}],format:`number`,hideTable:!1,label:`Security posture score by domain, October 2026`,series:[{key:`storefront`,label:`Storefront`}],size:`sm`,skeletonActive:!1,summary:`Storefront scores lowest on logging and monitoring, 69 out of 100.`,unit:``,max:100,categoryLabel:`Domain`,innerHTML:``},parameters:{confection:{tag:`cf-radar-chart`}}},ud={name:`Six domains, large`,args:{data:[{label:`Identity`,values:{score:58}},{label:`Network`,values:{score:64}},{label:`Data`,values:{score:70}},{label:`Logging`,values:{score:76}},{label:`Compliance`,values:{score:82}},{label:`Backup`,values:{score:88}}],format:`number`,hideTable:!1,label:`Control score by domain, October 2026`,series:[{key:`score`,label:`Score`}],size:`lg`,skeletonActive:!1,summary:`Scores rise from 58 for identity to 88 for backup.`,unit:``,max:100,categoryLabel:`Domain`,innerHTML:``},parameters:{confection:{tag:`cf-radar-chart`}}},dd=[`Sample1`,`Sample2`,`Sample3`],cd.parameters={...cd.parameters,docs:{...cd.parameters?.docs,source:{originalSource:`{
  "name": "Two teams across five domains",
  "args": {
    "data": [
      {
        "label": "Identity and access",
        "values": {
          "storefront": 86,
          "billing": 72
        }
      },
      {
        "label": "Network security",
        "values": {
          "storefront": 78,
          "billing": 81
        }
      },
      {
        "label": "Data protection",
        "values": {
          "storefront": 91,
          "billing": 64
        }
      },
      {
        "label": "Logging and monitoring",
        "values": {
          "storefront": 69,
          "billing": 77
        }
      },
      {
        "label": "Policy compliance",
        "values": {
          "storefront": 82,
          "billing": 58
        }
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Security posture score by domain, October 2026",
    "series": [
      {
        "key": "storefront",
        "label": "Storefront"
      },
      {
        "key": "billing",
        "label": "Billing"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "summary": "Storefront scores higher on 3 of 5 domains. Billing leads on network security and logging.",
    "unit": "",
    "max": 100,
    "categoryLabel": "Domain",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-radar-chart"
    }
  }
}`,...cd.parameters?.docs?.source}}},ld.parameters={...ld.parameters,docs:{...ld.parameters?.docs,source:{originalSource:`{
  "name": "One team, small",
  "args": {
    "data": [
      {
        "label": "Identity and access",
        "values": {
          "storefront": 86
        }
      },
      {
        "label": "Network security",
        "values": {
          "storefront": 78
        }
      },
      {
        "label": "Data protection",
        "values": {
          "storefront": 91
        }
      },
      {
        "label": "Logging and monitoring",
        "values": {
          "storefront": 69
        }
      },
      {
        "label": "Policy compliance",
        "values": {
          "storefront": 82
        }
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Security posture score by domain, October 2026",
    "series": [
      {
        "key": "storefront",
        "label": "Storefront"
      }
    ],
    "size": "sm",
    "skeletonActive": false,
    "summary": "Storefront scores lowest on logging and monitoring, 69 out of 100.",
    "unit": "",
    "max": 100,
    "categoryLabel": "Domain",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-radar-chart"
    }
  }
}`,...ld.parameters?.docs?.source}}},ud.parameters={...ud.parameters,docs:{...ud.parameters?.docs,source:{originalSource:`{
  "name": "Six domains, large",
  "args": {
    "data": [
      {
        "label": "Identity",
        "values": {
          "score": 58
        }
      },
      {
        "label": "Network",
        "values": {
          "score": 64
        }
      },
      {
        "label": "Data",
        "values": {
          "score": 70
        }
      },
      {
        "label": "Logging",
        "values": {
          "score": 76
        }
      },
      {
        "label": "Compliance",
        "values": {
          "score": 82
        }
      },
      {
        "label": "Backup",
        "values": {
          "score": 88
        }
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Control score by domain, October 2026",
    "series": [
      {
        "key": "score",
        "label": "Score"
      }
    ],
    "size": "lg",
    "skeletonActive": false,
    "summary": "Scores rise from 58 for identity to 88 for backup.",
    "unit": "",
    "max": 100,
    "categoryLabel": "Domain",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-radar-chart"
    }
  }
}`,...ud.parameters?.docs?.source}}}})))()}var pd=t({Sample1:()=>hd,Sample2:()=>gd,Sample3:()=>_d,__namedExportsOrder:()=>ef,default:()=>md}),md,hd,gd,_d,ef;function tf(){return(tf=e((()=>{n(),md={render:r,title:`Components/Data visualization/Radial bar chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the column of categories in the table of the data. Without it, the text `category` of the language of the page: "Category" in English.',table:{category:`Settings`,type:{summary:`string`}}},color:{control:`number`,name:`color`,description:`The categorical color of the bars, from 1 to 8.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:'The name of the column of values in the table of the data. Without it, the text `value` of the language of the page: "Value" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-radial-bar-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a category becomes the active reading, by pointer or keyboard. detail: { index, label, value }.`,control:!1,table:{category:`Events`,type:{summary:`RadialBarPointFocus`}}},"cf-radial-bar-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:'A chart of one value for each part of a cycle, such as the hours of a day or the months of a year, with bars that go outward from an inner circle. The first category is at the top, and the others follow clockwise. `data` is \\[{ label, value }]. A category without a value has no bar and reads "No data".\n\n`<cf-radial-bar-chart>`'}},confection:{guidance:`## When to use

- Show one value for each part of a cycle, where the end meets the start: the hours of a day, the days of a week, or the months of a year.
- The reader needs the shape of the cycle, such as when it is busy and when it is quiet, more than exact values.
- There are 7 to 24 parts.

## When not to use

- The categories are not a cycle: use [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs) or [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs).
- The reader must compare close values: use [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs). Bars on one straight line are easier to compare than bars around a circle.
- One cycle is compared with another, such as this year with last year: use [\`radial-line-chart\`](?path=/docs/components-data-visualization-radial-line-chart--docs).
- The data covers many cycles, such as ten years: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs).
- A value can be below zero: use [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs). A bar here cannot go inward.
- The parts add up to a whole, and the shares matter: use [\`donut-chart\`](?path=/docs/components-data-visualization-donut-chart--docs).

## Content rules

1. Name the chart for the value and the cycle: "Calls by hour of the day". When the values have a unit, name it too, as in "Energy use by month, in MWh", because the rings show only numbers. The chart also writes the unit once, in its upper left corner, where there is room for it.
2. Write the summary as one sentence that names the main finding: "Most calls come between 08:00 and 16:00."
3. Give the parts in the order of the cycle, with its usual start first: 00:00, Monday, January. The first one is at the top.
4. Give every part of the cycle, also one that has no value. Its place stays empty, and it reads "No data".
5. Use names of up to 9 characters, such as "Jan" or "08:00". Longer names are cut on a narrow screen. When names have no room, some are left out at even steps, and the reading and the table still give every one.
6. Give all parts the same length. A month with 28 days and one with 31 are close enough. A week beside a month is not.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds every value.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: the chart has one color. The place around the circle and the name tell the categories apart.
- 1.4.3 Contrast (minimum): names, the numbers of the rings, and the summary meet 4.5:1 and use text tokens. Numbers over a bar have an edge in the color of the surface.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container.
- 1.4.11 Non-text contrast: the bars meet 3:1 against the surface in both modes, with a space between them.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats what the reading and the table also give.
- 2.1.1 Keyboard: every category is reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing in the chart is animated.
- 2.4.7 Focus visible: the plot shows the focus ring, and the bar that is read has an outline.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- Forced colors: bars draw in \`CanvasText\`, and the bar that is read has an outline in \`Highlight\`.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its categories.

## Related items

- [\`chart-card\`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds the chart, its title, takeaway, and freshness line.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs): the parts it reuses.
- [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs): the same values on one straight line, for close comparison.
- [\`radial-line-chart\`](?path=/docs/components-data-visualization-radial-line-chart--docs): one cycle compared with another.
- [\`heatmap\`](?path=/docs/components-data-visualization-heatmap--docs): two cycles at once, such as hours by day of the week.`,components:{"cf-radial-bar-chart":{attributes:{categoryLabel:`category-label`,color:`color`,format:`format`,hideTable:`hide-table`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`,valueLabel:`value-label`},defaults:{color:1,data:[],format:`number`,hideTable:!1,label:``,size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},hd={name:`Bookings by month`,args:{color:1,data:[{label:`Jan`,value:42},{label:`Feb`,value:48},{label:`Mar`,value:71},{label:`Apr`,value:96},{label:`May`,value:128},{label:`Jun`,value:151},{label:`Jul`,value:164},{label:`Aug`,value:158},{label:`Sep`,value:117},{label:`Oct`,value:84},{label:`Nov`,value:55},{label:`Dec`,value:61}],format:`number`,hideTable:!1,label:`Bookings by month`,size:`md`,skeletonActive:!1,summary:`Bookings are highest in July, four times the number of January.`,unit:``,categoryLabel:`Month`,valueLabel:`Bookings`,innerHTML:``},parameters:{confection:{tag:`cf-radial-bar-chart`}}},gd={name:`Calls by hour of the day, large`,args:{color:4,data:[{label:`00:00`,value:12},{label:`01:00`,value:8},{label:`02:00`,value:5},{label:`03:00`,value:4},{label:`04:00`,value:6},{label:`05:00`,value:14},{label:`06:00`,value:38},{label:`07:00`,value:82},{label:`08:00`,value:140},{label:`09:00`,value:162},{label:`10:00`,value:171},{label:`11:00`,value:158},{label:`12:00`,value:133},{label:`13:00`,value:149},{label:`14:00`,value:155},{label:`15:00`,value:147},{label:`16:00`,value:126},{label:`17:00`,value:98},{label:`18:00`,value:72},{label:`19:00`,value:54},{label:`20:00`,value:41},{label:`21:00`,value:33},{label:`22:00`,value:25},{label:`23:00`,value:17}],format:`number`,hideTable:!1,label:`Calls by hour of the day`,size:`lg`,skeletonActive:!1,summary:`Most calls come between 08:00 and 16:00.`,unit:``,categoryLabel:`Hour`,valueLabel:`Calls`,innerHTML:``},parameters:{confection:{tag:`cf-radial-bar-chart`}}},_d={name:`Visits by day of the week, one day with no data, small`,args:{color:2,data:[{label:`Monday`,value:3200},{label:`Tuesday`,value:3900},{label:`Wednesday`,value:4100},{label:`Thursday`,value:3700},{label:`Friday`,value:2800},{label:`Saturday`,value:1100},{label:`Sunday`,value:null}],format:`number`,hideTable:!1,label:`Visits by day of the week`,size:`sm`,skeletonActive:!1,summary:`Visits are highest on Wednesday. Sunday has no data.`,unit:``,categoryLabel:`Day`,valueLabel:`Visits`,innerHTML:``},parameters:{confection:{tag:`cf-radial-bar-chart`}}},ef=[`Sample1`,`Sample2`,`Sample3`],hd.parameters={...hd.parameters,docs:{...hd.parameters?.docs,source:{originalSource:`{
  "name": "Bookings by month",
  "args": {
    "color": 1,
    "data": [
      {
        "label": "Jan",
        "value": 42
      },
      {
        "label": "Feb",
        "value": 48
      },
      {
        "label": "Mar",
        "value": 71
      },
      {
        "label": "Apr",
        "value": 96
      },
      {
        "label": "May",
        "value": 128
      },
      {
        "label": "Jun",
        "value": 151
      },
      {
        "label": "Jul",
        "value": 164
      },
      {
        "label": "Aug",
        "value": 158
      },
      {
        "label": "Sep",
        "value": 117
      },
      {
        "label": "Oct",
        "value": 84
      },
      {
        "label": "Nov",
        "value": 55
      },
      {
        "label": "Dec",
        "value": 61
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Bookings by month",
    "size": "md",
    "skeletonActive": false,
    "summary": "Bookings are highest in July, four times the number of January.",
    "unit": "",
    "categoryLabel": "Month",
    "valueLabel": "Bookings",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-radial-bar-chart"
    }
  }
}`,...hd.parameters?.docs?.source}}},gd.parameters={...gd.parameters,docs:{...gd.parameters?.docs,source:{originalSource:`{
  "name": "Calls by hour of the day, large",
  "args": {
    "color": 4,
    "data": [
      {
        "label": "00:00",
        "value": 12
      },
      {
        "label": "01:00",
        "value": 8
      },
      {
        "label": "02:00",
        "value": 5
      },
      {
        "label": "03:00",
        "value": 4
      },
      {
        "label": "04:00",
        "value": 6
      },
      {
        "label": "05:00",
        "value": 14
      },
      {
        "label": "06:00",
        "value": 38
      },
      {
        "label": "07:00",
        "value": 82
      },
      {
        "label": "08:00",
        "value": 140
      },
      {
        "label": "09:00",
        "value": 162
      },
      {
        "label": "10:00",
        "value": 171
      },
      {
        "label": "11:00",
        "value": 158
      },
      {
        "label": "12:00",
        "value": 133
      },
      {
        "label": "13:00",
        "value": 149
      },
      {
        "label": "14:00",
        "value": 155
      },
      {
        "label": "15:00",
        "value": 147
      },
      {
        "label": "16:00",
        "value": 126
      },
      {
        "label": "17:00",
        "value": 98
      },
      {
        "label": "18:00",
        "value": 72
      },
      {
        "label": "19:00",
        "value": 54
      },
      {
        "label": "20:00",
        "value": 41
      },
      {
        "label": "21:00",
        "value": 33
      },
      {
        "label": "22:00",
        "value": 25
      },
      {
        "label": "23:00",
        "value": 17
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Calls by hour of the day",
    "size": "lg",
    "skeletonActive": false,
    "summary": "Most calls come between 08:00 and 16:00.",
    "unit": "",
    "categoryLabel": "Hour",
    "valueLabel": "Calls",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-radial-bar-chart"
    }
  }
}`,...gd.parameters?.docs?.source}}},_d.parameters={..._d.parameters,docs:{..._d.parameters?.docs,source:{originalSource:`{
  "name": "Visits by day of the week, one day with no data, small",
  "args": {
    "color": 2,
    "data": [
      {
        "label": "Monday",
        "value": 3200
      },
      {
        "label": "Tuesday",
        "value": 3900
      },
      {
        "label": "Wednesday",
        "value": 4100
      },
      {
        "label": "Thursday",
        "value": 3700
      },
      {
        "label": "Friday",
        "value": 2800
      },
      {
        "label": "Saturday",
        "value": 1100
      },
      {
        "label": "Sunday",
        "value": null
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Visits by day of the week",
    "size": "sm",
    "skeletonActive": false,
    "summary": "Visits are highest on Wednesday. Sunday has no data.",
    "unit": "",
    "categoryLabel": "Day",
    "valueLabel": "Visits",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-radial-bar-chart"
    }
  }
}`,..._d.parameters?.docs?.source}}}})))()}var nf=t({Sample1:()=>af,Sample2:()=>of,Sample3:()=>sf,__namedExportsOrder:()=>cf,default:()=>rf}),rf,af,of,sf,cf;function lf(){return(lf=e((()=>{n(),rf={render:r,title:`Components/Data visualization/Radial line chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the column of categories in the table of the data. Without it, the text `category` of the language of the page: "Category" in English.',table:{category:`Settings`,type:{summary:`string`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},series:{control:`object`,name:`series`,description:`The lines to draw, each with its name and the key of its values in each row.`,table:{category:`Settings`,type:{summary:`RadialLineSeries[]`,detail:`export interface RadialLineSeries {
  readonly key: string;
  readonly label: string;
  readonly slot?: number;
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-radial-line-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a category becomes the active reading, by pointer or keyboard. detail: { index, label, values }.`,control:!1,table:{category:`Events`,type:{summary:`RadialLinePointFocus`}}},"cf-radial-line-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A chart that compares cycles, such as the months of this year and of last year, with one closed line for each around a circle. The first category is at the top, and the others follow clockwise. `series` is \\[{ key, label }], and `data` is \\[{ label, values: { \\[key]: number } }], one row for each category. A line is broken where a value is missing.\n\n`<cf-radial-line-chart>`"}},confection:{guidance:`## When to use

- Compare the same cycle two or three times, where the end meets the start: the months of this year and of last year, or the hours of a weekday and of a Sunday.
- The reader needs to see when the cycles differ, such as a busy season that starts earlier.
- There are 7 to 24 parts in the cycle.

## When not to use

- The categories are not a cycle: use [\`multi-series-line-chart\`](?path=/docs/components-data-visualization-multi-series-line-chart--docs), or [\`radar-chart\`](?path=/docs/components-data-visualization-radar-chart--docs) for a profile of 3 to 6 measures.
- There is one cycle, and no value is below zero: use [\`radial-bar-chart\`](?path=/docs/components-data-visualization-radial-bar-chart--docs).
- The reader must read exact changes from one part to the next: use [\`multi-series-line-chart\`](?path=/docs/components-data-visualization-multi-series-line-chart--docs). A slope is harder to judge around a circle than on a straight line.
- There are more than 3 cycles: use [\`heatmap\`](?path=/docs/components-data-visualization-heatmap--docs), with one row for each cycle.

## Content rules

1. Name the chart for the value and the cycle: "Energy use by month". When the values have a unit, name it too, as in "Energy use by month, in MWh", because the rings show only numbers. The chart also writes the unit once, in its upper left corner, where there is room for it.
2. Write the summary as one sentence that names the main finding: "Every month of this year so far used more energy than the same month of last year."
3. Give the parts in the order of the cycle, with its usual start first: 00:00, Monday, January. The first one is at the top.
4. Give every part of the cycle, also one that has no value yet. The line is broken there, and the part reads "No data".
5. Put the cycle the reader cares about most first. Its line is solid. The second is dashed, and the third is dotted.
6. Name each line for its cycle: "This year", not "Series 1".
7. Use names of up to 9 characters for the parts, such as "Jan" or "08:00". Longer names are cut on a narrow screen. When names have no room, some are left out at even steps, and the reading and the table still give every one.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds every value.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: each line has its own pattern as well as its own color, and the legend shows both beside the name.
- 1.4.3 Contrast (minimum): names, the numbers of the rings, and the summary meet 4.5:1 and use text tokens. Numbers over a line have an edge in the color of the surface.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and the legend wraps.
- 1.4.11 Non-text contrast: the lines meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats what the reading and the table also give.
- 2.1.1 Keyboard: every category is reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing in the chart is animated.
- 2.4.7 Focus visible: the plot shows the focus ring, and the category that is read has a dot on each line.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- Forced colors: lines draw in \`CanvasText\`, and their patterns tell them apart.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its categories.

## Related items

- [\`chart-card\`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds the chart, its title, takeaway, and freshness line.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs), [\`legend\`](?path=/docs/components-data-display-legend--docs): the parts it reuses.
- [\`radial-bar-chart\`](?path=/docs/components-data-visualization-radial-bar-chart--docs): the values of one cycle.
- [\`multi-series-line-chart\`](?path=/docs/components-data-visualization-multi-series-line-chart--docs): the same lines on a straight axis, for exact changes.
- [\`radar-chart\`](?path=/docs/components-data-visualization-radar-chart--docs): a profile of 3 to 6 measures that are not a cycle.`,components:{"cf-radial-line-chart":{attributes:{categoryLabel:`category-label`,format:`format`,hideTable:`hide-table`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`},defaults:{data:[],format:`number`,hideTable:!1,label:``,series:[],size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},af={name:`Energy use by month, this year so far and last year`,args:{data:[{label:`Jan`,values:{now:328,before:310}},{label:`Feb`,values:{now:320,before:295}},{label:`Mar`,values:{now:361,before:340}},{label:`Apr`,values:{now:410,before:372}},{label:`May`,values:{now:472,before:418}},{label:`Jun`,values:{now:548,before:466}},{label:`Jul`,values:{now:603,before:512}},{label:`Aug`,values:{now:581,before:498}},{label:`Sep`,values:{now:null,before:431}},{label:`Oct`,values:{now:null,before:380}},{label:`Nov`,values:{now:null,before:335}},{label:`Dec`,values:{now:null,before:322}}],format:`number`,hideTable:!1,label:`Energy use by month, in MWh`,series:[{key:`now`,label:`This year`},{key:`before`,label:`Last year`}],size:`md`,skeletonActive:!1,summary:`Every month of this year so far used more energy than the same month of last year.`,unit:`MWh`,categoryLabel:`Month`,innerHTML:``},parameters:{confection:{tag:`cf-radial-line-chart`}}},of={name:`Calls by hour of the day, three kinds of day, large`,args:{data:[{label:`00:00`,values:{weekday:12,saturday:24,sunday:31}},{label:`01:00`,values:{weekday:8,saturday:19,sunday:27}},{label:`02:00`,values:{weekday:5,saturday:14,sunday:20}},{label:`03:00`,values:{weekday:4,saturday:9,sunday:13}},{label:`04:00`,values:{weekday:6,saturday:7,sunday:9}},{label:`05:00`,values:{weekday:14,saturday:8,sunday:7}},{label:`06:00`,values:{weekday:38,saturday:12,sunday:9}},{label:`07:00`,values:{weekday:82,saturday:21,sunday:13}},{label:`08:00`,values:{weekday:140,saturday:38,sunday:22}},{label:`09:00`,values:{weekday:162,saturday:57,sunday:35}},{label:`10:00`,values:{weekday:171,saturday:74,sunday:47}},{label:`11:00`,values:{weekday:158,saturday:88,sunday:58}},{label:`12:00`,values:{weekday:133,saturday:96,sunday:66}},{label:`13:00`,values:{weekday:149,saturday:92,sunday:64}},{label:`14:00`,values:{weekday:155,saturday:84,sunday:59}},{label:`15:00`,values:{weekday:147,saturday:78,sunday:54}},{label:`16:00`,values:{weekday:126,saturday:71,sunday:50}},{label:`17:00`,values:{weekday:98,saturday:66,sunday:47}},{label:`18:00`,values:{weekday:72,saturday:62,sunday:45}},{label:`19:00`,values:{weekday:54,saturday:58,sunday:43}},{label:`20:00`,values:{weekday:41,saturday:55,sunday:38}},{label:`21:00`,values:{weekday:33,saturday:49,sunday:30}},{label:`22:00`,values:{weekday:25,saturday:41,sunday:22}},{label:`23:00`,values:{weekday:17,saturday:33,sunday:16}}],format:`number`,hideTable:!1,label:`Calls by hour of the day`,series:[{key:`weekday`,label:`Weekdays`},{key:`saturday`,label:`Saturday`},{key:`sunday`,label:`Sunday`}],size:`lg`,skeletonActive:!1,summary:`Weekday calls start at 07:00. Weekend calls start later and last into the evening.`,unit:``,categoryLabel:`Hour`,innerHTML:``},parameters:{confection:{tag:`cf-radial-line-chart`}}},sf={name:`One line with values below zero, small`,args:{data:[{label:`Jan`,values:{temperature:-4}},{label:`Feb`,values:{temperature:-2}},{label:`Mar`,values:{temperature:3}},{label:`Apr`,values:{temperature:8}},{label:`May`,values:{temperature:14}},{label:`Jun`,values:{temperature:19}},{label:`Jul`,values:{temperature:22}},{label:`Aug`,values:{temperature:21}},{label:`Sep`,values:{temperature:16}},{label:`Oct`,values:{temperature:9}},{label:`Nov`,values:{temperature:3}},{label:`Dec`,values:{temperature:-2}}],format:`number`,hideTable:!1,label:`Average temperature by month, in degrees Celsius`,series:[{key:`temperature`,label:`Temperature`,slot:4}],size:`sm`,skeletonActive:!1,summary:`The average is below zero from December to February, and highest in July.`,unit:`degrees Celsius`,categoryLabel:`Month`,innerHTML:``},parameters:{confection:{tag:`cf-radial-line-chart`}}},cf=[`Sample1`,`Sample2`,`Sample3`],af.parameters={...af.parameters,docs:{...af.parameters?.docs,source:{originalSource:`{
  "name": "Energy use by month, this year so far and last year",
  "args": {
    "data": [
      {
        "label": "Jan",
        "values": {
          "now": 328,
          "before": 310
        }
      },
      {
        "label": "Feb",
        "values": {
          "now": 320,
          "before": 295
        }
      },
      {
        "label": "Mar",
        "values": {
          "now": 361,
          "before": 340
        }
      },
      {
        "label": "Apr",
        "values": {
          "now": 410,
          "before": 372
        }
      },
      {
        "label": "May",
        "values": {
          "now": 472,
          "before": 418
        }
      },
      {
        "label": "Jun",
        "values": {
          "now": 548,
          "before": 466
        }
      },
      {
        "label": "Jul",
        "values": {
          "now": 603,
          "before": 512
        }
      },
      {
        "label": "Aug",
        "values": {
          "now": 581,
          "before": 498
        }
      },
      {
        "label": "Sep",
        "values": {
          "now": null,
          "before": 431
        }
      },
      {
        "label": "Oct",
        "values": {
          "now": null,
          "before": 380
        }
      },
      {
        "label": "Nov",
        "values": {
          "now": null,
          "before": 335
        }
      },
      {
        "label": "Dec",
        "values": {
          "now": null,
          "before": 322
        }
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Energy use by month, in MWh",
    "series": [
      {
        "key": "now",
        "label": "This year"
      },
      {
        "key": "before",
        "label": "Last year"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "summary": "Every month of this year so far used more energy than the same month of last year.",
    "unit": "MWh",
    "categoryLabel": "Month",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-radial-line-chart"
    }
  }
}`,...af.parameters?.docs?.source}}},of.parameters={...of.parameters,docs:{...of.parameters?.docs,source:{originalSource:`{
  "name": "Calls by hour of the day, three kinds of day, large",
  "args": {
    "data": [
      {
        "label": "00:00",
        "values": {
          "weekday": 12,
          "saturday": 24,
          "sunday": 31
        }
      },
      {
        "label": "01:00",
        "values": {
          "weekday": 8,
          "saturday": 19,
          "sunday": 27
        }
      },
      {
        "label": "02:00",
        "values": {
          "weekday": 5,
          "saturday": 14,
          "sunday": 20
        }
      },
      {
        "label": "03:00",
        "values": {
          "weekday": 4,
          "saturday": 9,
          "sunday": 13
        }
      },
      {
        "label": "04:00",
        "values": {
          "weekday": 6,
          "saturday": 7,
          "sunday": 9
        }
      },
      {
        "label": "05:00",
        "values": {
          "weekday": 14,
          "saturday": 8,
          "sunday": 7
        }
      },
      {
        "label": "06:00",
        "values": {
          "weekday": 38,
          "saturday": 12,
          "sunday": 9
        }
      },
      {
        "label": "07:00",
        "values": {
          "weekday": 82,
          "saturday": 21,
          "sunday": 13
        }
      },
      {
        "label": "08:00",
        "values": {
          "weekday": 140,
          "saturday": 38,
          "sunday": 22
        }
      },
      {
        "label": "09:00",
        "values": {
          "weekday": 162,
          "saturday": 57,
          "sunday": 35
        }
      },
      {
        "label": "10:00",
        "values": {
          "weekday": 171,
          "saturday": 74,
          "sunday": 47
        }
      },
      {
        "label": "11:00",
        "values": {
          "weekday": 158,
          "saturday": 88,
          "sunday": 58
        }
      },
      {
        "label": "12:00",
        "values": {
          "weekday": 133,
          "saturday": 96,
          "sunday": 66
        }
      },
      {
        "label": "13:00",
        "values": {
          "weekday": 149,
          "saturday": 92,
          "sunday": 64
        }
      },
      {
        "label": "14:00",
        "values": {
          "weekday": 155,
          "saturday": 84,
          "sunday": 59
        }
      },
      {
        "label": "15:00",
        "values": {
          "weekday": 147,
          "saturday": 78,
          "sunday": 54
        }
      },
      {
        "label": "16:00",
        "values": {
          "weekday": 126,
          "saturday": 71,
          "sunday": 50
        }
      },
      {
        "label": "17:00",
        "values": {
          "weekday": 98,
          "saturday": 66,
          "sunday": 47
        }
      },
      {
        "label": "18:00",
        "values": {
          "weekday": 72,
          "saturday": 62,
          "sunday": 45
        }
      },
      {
        "label": "19:00",
        "values": {
          "weekday": 54,
          "saturday": 58,
          "sunday": 43
        }
      },
      {
        "label": "20:00",
        "values": {
          "weekday": 41,
          "saturday": 55,
          "sunday": 38
        }
      },
      {
        "label": "21:00",
        "values": {
          "weekday": 33,
          "saturday": 49,
          "sunday": 30
        }
      },
      {
        "label": "22:00",
        "values": {
          "weekday": 25,
          "saturday": 41,
          "sunday": 22
        }
      },
      {
        "label": "23:00",
        "values": {
          "weekday": 17,
          "saturday": 33,
          "sunday": 16
        }
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Calls by hour of the day",
    "series": [
      {
        "key": "weekday",
        "label": "Weekdays"
      },
      {
        "key": "saturday",
        "label": "Saturday"
      },
      {
        "key": "sunday",
        "label": "Sunday"
      }
    ],
    "size": "lg",
    "skeletonActive": false,
    "summary": "Weekday calls start at 07:00. Weekend calls start later and last into the evening.",
    "unit": "",
    "categoryLabel": "Hour",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-radial-line-chart"
    }
  }
}`,...of.parameters?.docs?.source}}},sf.parameters={...sf.parameters,docs:{...sf.parameters?.docs,source:{originalSource:`{
  "name": "One line with values below zero, small",
  "args": {
    "data": [
      {
        "label": "Jan",
        "values": {
          "temperature": -4
        }
      },
      {
        "label": "Feb",
        "values": {
          "temperature": -2
        }
      },
      {
        "label": "Mar",
        "values": {
          "temperature": 3
        }
      },
      {
        "label": "Apr",
        "values": {
          "temperature": 8
        }
      },
      {
        "label": "May",
        "values": {
          "temperature": 14
        }
      },
      {
        "label": "Jun",
        "values": {
          "temperature": 19
        }
      },
      {
        "label": "Jul",
        "values": {
          "temperature": 22
        }
      },
      {
        "label": "Aug",
        "values": {
          "temperature": 21
        }
      },
      {
        "label": "Sep",
        "values": {
          "temperature": 16
        }
      },
      {
        "label": "Oct",
        "values": {
          "temperature": 9
        }
      },
      {
        "label": "Nov",
        "values": {
          "temperature": 3
        }
      },
      {
        "label": "Dec",
        "values": {
          "temperature": -2
        }
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Average temperature by month, in degrees Celsius",
    "series": [
      {
        "key": "temperature",
        "label": "Temperature",
        "slot": 4
      }
    ],
    "size": "sm",
    "skeletonActive": false,
    "summary": "The average is below zero from December to February, and highest in July.",
    "unit": "degrees Celsius",
    "categoryLabel": "Month",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-radial-line-chart"
    }
  }
}`,...sf.parameters?.docs?.source}}}})))()}var uf=t({Sample1:()=>ff,Sample2:()=>pf,Sample3:()=>mf,__namedExportsOrder:()=>hf,default:()=>df}),df,ff,pf,mf,hf;function gf(){return(gf=e((()=>{n(),df={render:r,title:`Components/Data visualization/Range bar chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the category column in the table of the data. Without it, the text `category` of the language of the page: "Category" in English.',table:{category:`Settings`,type:{summary:`string`}}},color:{control:`number`,name:`color`,description:`The categorical color of the bars, from 1 to 8.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},highLabel:{control:`text`,name:`highLabel`,description:'The name of the column of high values in the table of the data. Without it, the text `high` of the language of the page: "High" in English.',table:{category:`Settings`,type:{summary:`string`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},lowLabel:{control:`text`,name:`lowLabel`,description:'The name of the column of low values in the table of the data. Without it, the text `low` of the language of the page: "Low" in English.',table:{category:`Settings`,type:{summary:`string`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-range-bar-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, from, to }.`,control:!1,table:{category:`Events`,type:{summary:`RangePointFocus`}}},"cf-range-bar-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:'A chart that shows a low and a high value for each category, as a bar that runs from one to the other. `data` is \\[{ label, from, to }]. A row without both values has no bar and reads "No data".\n\n`<cf-range-bar-chart>`'}},confection:{guidance:`## When to use

- Show the lowest and the highest value of each category, such as the salary range of each role.
- Compare how wide the ranges are and where they overlap, such as the response times of 6 services.
- Show a value that moves between 2 limits in each period, such as the coldest and the warmest temperature of each month.

## When not to use

- Each category has one value: use [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs).
- The reader needs to see how many values fall in each part of the range: use [\`histogram\`](?path=/docs/components-data-visualization-histogram--docs).
- The 2 values are a start and an end date: use [\`gantt-chart\`](?path=/docs/components-data-visualization-gantt-chart--docs).
- The 2 values are steps of a running total: use [\`waterfall-chart\`](?path=/docs/components-data-visualization-waterfall-chart--docs).
- The 2 values are separate measures that each need a name: use [\`grouped-bar-chart\`](?path=/docs/components-data-visualization-grouped-bar-chart--docs).

## Content rules

1. Name the chart for the values and the categories: "Salary range by role".
2. Write the summary as one sentence that states the widest range or the furthest end: "Developer has the widest salary range, from $82,000 to $148,000."
3. Say in \`lowLabel\` and \`highLabel\` what the 2 ends are, such as "Coldest night" and "Warmest day".
4. Give both ends of every range. A row without both reads "No data".
5. Put the rows in an order that the reader can follow: by the low value, by the high value, or by time.
6. Use 15 rows or fewer. For more rows, use a [\`table\`](?path=/docs/components-data-display-table--docs).
7. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds every range.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: the bars have one color. The place of a bar and the values at its ends carry the meaning.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1 and use text tokens.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container.
- 1.4.11 Non-text contrast: bars meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats values that the reading and the table also give.
- 2.1.1 Keyboard: every range is reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing animates on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- Forced colors: the bars draw in \`CanvasText\`.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- [\`chart-card\`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds the chart, its title, takeaway, and freshness line.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs): the parts it reuses.
- [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs): one value for each category.
- [\`histogram\`](?path=/docs/components-data-visualization-histogram--docs): how many values fall in each part of a range.
- [\`grouped-bar-chart\`](?path=/docs/components-data-visualization-grouped-bar-chart--docs): 2 or more named values for each category.`,components:{"cf-range-bar-chart":{attributes:{categoryLabel:`category-label`,color:`color`,format:`format`,hideTable:`hide-table`,highLabel:`high-label`,label:`label`,lowLabel:`low-label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`},defaults:{color:1,data:[],format:`number`,hideTable:!1,label:``,size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},ff={name:`Salary range by role`,args:{color:1,data:[{label:`Support agent`,from:42e3,to:58e3},{label:`Designer`,from:68e3,to:104e3},{label:`Developer`,from:82e3,to:148e3},{label:`Product manager`,from:91e3,to:139e3},{label:`Director`,from:135e3,to:188e3}],format:`currency`,hideTable:!1,label:`Salary range by role`,size:`md`,skeletonActive:!1,summary:`Developer has the widest salary range, from $82,000 to $148,000.`,unit:``,categoryLabel:`Role`,lowLabel:`Lowest salary`,highLabel:`Highest salary`,innerHTML:``},parameters:{confection:{tag:`cf-range-bar-chart`}}},pf={name:`Temperature range by month, below and above zero, color 2`,args:{color:2,data:[{label:`January`,from:-12,to:6},{label:`February`,from:-9,to:9},{label:`March`,from:-4,to:14},{label:`April`,from:1,to:19},{label:`May`,from:6,to:24},{label:`June`,from:11,to:30}],format:`number`,hideTable:!1,label:`Temperature range by month`,size:`sm`,skeletonActive:!1,summary:`January had the coldest night, -12 C, and June had the warmest day, 30 C.`,unit:`C`,categoryLabel:`Month`,lowLabel:`Coldest night`,highLabel:`Warmest day`,innerHTML:``},parameters:{confection:{tag:`cf-range-bar-chart`}}},mf={name:`Response time by service, one with no data, large`,args:{color:4,data:[{label:`Search`,from:120,to:480},{label:`Checkout`,from:210,to:390},{label:`Reports`,from:null,to:null},{label:`Sign in`,from:90,to:160}],format:`number`,hideTable:!1,label:`Response time by service`,size:`lg`,skeletonActive:!1,summary:`Search has the slowest response, 480 ms. Reports has no data for this period.`,unit:`ms`,categoryLabel:`Service`,lowLabel:`Fastest response`,highLabel:`Slowest response`,innerHTML:``},parameters:{confection:{tag:`cf-range-bar-chart`}}},hf=[`Sample1`,`Sample2`,`Sample3`],ff.parameters={...ff.parameters,docs:{...ff.parameters?.docs,source:{originalSource:`{
  "name": "Salary range by role",
  "args": {
    "color": 1,
    "data": [
      {
        "label": "Support agent",
        "from": 42000,
        "to": 58000
      },
      {
        "label": "Designer",
        "from": 68000,
        "to": 104000
      },
      {
        "label": "Developer",
        "from": 82000,
        "to": 148000
      },
      {
        "label": "Product manager",
        "from": 91000,
        "to": 139000
      },
      {
        "label": "Director",
        "from": 135000,
        "to": 188000
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Salary range by role",
    "size": "md",
    "skeletonActive": false,
    "summary": "Developer has the widest salary range, from $82,000 to $148,000.",
    "unit": "",
    "categoryLabel": "Role",
    "lowLabel": "Lowest salary",
    "highLabel": "Highest salary",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-range-bar-chart"
    }
  }
}`,...ff.parameters?.docs?.source}}},pf.parameters={...pf.parameters,docs:{...pf.parameters?.docs,source:{originalSource:`{
  "name": "Temperature range by month, below and above zero, color 2",
  "args": {
    "color": 2,
    "data": [
      {
        "label": "January",
        "from": -12,
        "to": 6
      },
      {
        "label": "February",
        "from": -9,
        "to": 9
      },
      {
        "label": "March",
        "from": -4,
        "to": 14
      },
      {
        "label": "April",
        "from": 1,
        "to": 19
      },
      {
        "label": "May",
        "from": 6,
        "to": 24
      },
      {
        "label": "June",
        "from": 11,
        "to": 30
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Temperature range by month",
    "size": "sm",
    "skeletonActive": false,
    "summary": "January had the coldest night, -12 C, and June had the warmest day, 30 C.",
    "unit": "C",
    "categoryLabel": "Month",
    "lowLabel": "Coldest night",
    "highLabel": "Warmest day",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-range-bar-chart"
    }
  }
}`,...pf.parameters?.docs?.source}}},mf.parameters={...mf.parameters,docs:{...mf.parameters?.docs,source:{originalSource:`{
  "name": "Response time by service, one with no data, large",
  "args": {
    "color": 4,
    "data": [
      {
        "label": "Search",
        "from": 120,
        "to": 480
      },
      {
        "label": "Checkout",
        "from": 210,
        "to": 390
      },
      {
        "label": "Reports",
        "from": null,
        "to": null
      },
      {
        "label": "Sign in",
        "from": 90,
        "to": 160
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Response time by service",
    "size": "lg",
    "skeletonActive": false,
    "summary": "Search has the slowest response, 480 ms. Reports has no data for this period.",
    "unit": "ms",
    "categoryLabel": "Service",
    "lowLabel": "Fastest response",
    "highLabel": "Slowest response",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-range-bar-chart"
    }
  }
}`,...mf.parameters?.docs?.source}}}})))()}var _f=t({Sample1:()=>tp,Sample2:()=>np,Sample3:()=>rp,__namedExportsOrder:()=>ip,default:()=>ep}),ep,tp,np,rp,ip;function ap(){return(ap=e((()=>{n(),ep={render:r,title:`Components/Data visualization/Reference line`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A reference line marks one fixed value or one date across a chart, such as a budget, a limit, or today, so a reader sees how the data compares with it.`}},confection:{guidance:`## When to use

- A target the data should reach, such as a daily budget or a compliance floor.
- A limit the data should stay under, such as a maximum number of open findings.
- The current date on a chart with a date axis, such as a plan or a schedule.

## When not to use

- A range of acceptable values: describe the range in the \`summary\` and use two lines with their own labels.
- A value that is different for each category: use a second series in a line chart.
- A comparison with a previous period: use a second series with its own legend entry.
- More than 2 reference lines in one chart. A third line makes the chart hard to read.

## Content rules

1. The label names the line and gives the value: "Daily budget, $2,600" and "Finding limit, 25".
2. Use the same number format as the axis. Currency shows whole dollars.
3. Today's label is "Today". Do not print the date in the chip; the axis shows it.
4. Name what the line is, not what it means: "Compliance floor, 90%" and not "Good".

## Accessibility

- 1.1.1 Non-text content: the line is inside the \`aria-hidden\` plot. The chart's \`summary\` and data table state the reference value, such as "No account passed the $2,600 daily budget".
- 1.4.1 Use of color: the line is never read by color. The label states the name and the value, and the line style (solid or dashed) separates a target from a threshold.
- 1.4.11 Non-text contrast: the line colors have at least 3:1 contrast with the surface in both modes.
- 1.4.3 Contrast (minimum): the label text and the chip text have at least 4.5:1 contrast.
- ARIA pattern: None. The line is part of a drawing that is \`aria-hidden\`.

## Related items

- [\`scatter-plot\`](?path=/docs/components-data-visualization-scatter-plot--docs), [\`bubble-chart\`](?path=/docs/components-data-visualization-bubble-chart--docs): charts that take \`references\`.
- [\`gantt-chart\`](?path=/docs/components-data-visualization-gantt-chart--docs), [\`roadmap-chart\`](?path=/docs/components-data-visualization-roadmap-chart--docs): charts that draw a today line.
- [\`chart-annotation\`](?path=/docs/components-data-visualization-chart-annotation--docs): a label attached to a point.
- [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs): has its own \`reference\` property for a limit line.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs): the axis the line crosses.`,components:{},events:[]}}},tp={name:`Target line`,args:{innerHTML:`<svg width="360" height="120" viewBox="0 0 360 120" role="img" aria-label="Spend target, $5,000"><g class="cf-reference-line"><line class="cf-reference-line__line cf-reference-line__line--target" x1="20" y1="60" x2="340" y2="60"></line><text class="cf-reference-line__label" x="340" y="44" text-anchor="end">Spend target, $5,000</text></g></svg>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},np={name:`Threshold line, dashed`,args:{innerHTML:`<svg width="360" height="120" viewBox="0 0 360 120" role="img" aria-label="Finding limit, 25"><g class="cf-reference-line"><line class="cf-reference-line__line cf-reference-line__line--threshold" x1="20" y1="60" x2="340" y2="60"></line><text class="cf-reference-line__label" x="340" y="44" text-anchor="end">Finding limit, 25</text></g></svg>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},rp={name:`Today line with a label chip`,args:{innerHTML:`<svg width="360" height="120" viewBox="0 0 360 120" role="img" aria-label="Today, October 31"><g class="cf-reference-line"><line class="cf-reference-line__line cf-reference-line__line--today" x1="180" y1="30" x2="180" y2="110"></line><rect class="cf-reference-line__chip" x="150" y="8" width="60" height="20" rx="4"></rect><text class="cf-reference-line__chip-text" x="180" y="18" dy="0.32em" text-anchor="middle">Today</text></g></svg>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ip=[`Sample1`,`Sample2`,`Sample3`],tp.parameters={...tp.parameters,docs:{...tp.parameters?.docs,source:{originalSource:`{
  "name": "Target line",
  "args": {
    "innerHTML": "<svg width=\\"360\\" height=\\"120\\" viewBox=\\"0 0 360 120\\" role=\\"img\\" aria-label=\\"Spend target, $5,000\\"><g class=\\"cf-reference-line\\"><line class=\\"cf-reference-line__line cf-reference-line__line--target\\" x1=\\"20\\" y1=\\"60\\" x2=\\"340\\" y2=\\"60\\"></line><text class=\\"cf-reference-line__label\\" x=\\"340\\" y=\\"44\\" text-anchor=\\"end\\">Spend target, $5,000</text></g></svg>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...tp.parameters?.docs?.source}}},np.parameters={...np.parameters,docs:{...np.parameters?.docs,source:{originalSource:`{
  "name": "Threshold line, dashed",
  "args": {
    "innerHTML": "<svg width=\\"360\\" height=\\"120\\" viewBox=\\"0 0 360 120\\" role=\\"img\\" aria-label=\\"Finding limit, 25\\"><g class=\\"cf-reference-line\\"><line class=\\"cf-reference-line__line cf-reference-line__line--threshold\\" x1=\\"20\\" y1=\\"60\\" x2=\\"340\\" y2=\\"60\\"></line><text class=\\"cf-reference-line__label\\" x=\\"340\\" y=\\"44\\" text-anchor=\\"end\\">Finding limit, 25</text></g></svg>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...np.parameters?.docs?.source}}},rp.parameters={...rp.parameters,docs:{...rp.parameters?.docs,source:{originalSource:`{
  "name": "Today line with a label chip",
  "args": {
    "innerHTML": "<svg width=\\"360\\" height=\\"120\\" viewBox=\\"0 0 360 120\\" role=\\"img\\" aria-label=\\"Today, October 31\\"><g class=\\"cf-reference-line\\"><line class=\\"cf-reference-line__line cf-reference-line__line--today\\" x1=\\"180\\" y1=\\"30\\" x2=\\"180\\" y2=\\"110\\"></line><rect class=\\"cf-reference-line__chip\\" x=\\"150\\" y=\\"8\\" width=\\"60\\" height=\\"20\\" rx=\\"4\\"></rect><text class=\\"cf-reference-line__chip-text\\" x=\\"180\\" y=\\"18\\" dy=\\"0.32em\\" text-anchor=\\"middle\\">Today</text></g></svg>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...rp.parameters?.docs?.source}}}})))()}var op=t({Sample1:()=>cp,Sample2:()=>lp,Sample3:()=>up,__namedExportsOrder:()=>dp,default:()=>sp}),sp,cp,lp,up,dp;function fp(){return(fp=e((()=>{n(),sp={render:r,title:`Components/Data visualization/Ring progress`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},caption:{control:`text`,name:`caption`,description:`The amounts behind the percent, such as "41 of 50 systems".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},color:{control:`number`,name:`color`,description:`The color slot of the ring, from 1 to 8.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},label:{control:`text`,name:`label`,description:`The name of the measure, shown under the ring.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The whole. The ring is full when the value reaches it.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`100`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The size of the ring: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},value:{control:`number`,name:`value`,description:`The part of the whole that is done, in the same unit as max.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}}},parameters:{docs:{description:{component:`One value of a whole as a ring that fills clockwise from the top, with the percent in the center and the name of the measure under it.

\`<cf-ring-progress>\``}},confection:{guidance:`## When to use

- Show how much of one goal is done, such as systems with a tested backup or servers patched.
- Show several rings side by side in a summary, each with its own name and amounts.
- Show a result that has a natural whole of 100%, where the reader needs the percent and not a comparison.

## When not to use

- The task is running and the reader waits for it: use [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs), or [\`spinner\`](?path=/docs/components-feedback-spinner--docs) when the length is not known.
- The value is measured against a target or a limit that is not the whole: use [\`meter-and-progress-chart\`](?path=/docs/components-data-visualization-meter-and-progress-chart--docs).
- There are several values to compare with each other: use [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs), because bars compare better than rings.
- The value splits into parts: use [\`proportion-bar\`](?path=/docs/components-data-visualization-proportion-bar--docs) or [\`donut-chart\`](?path=/docs/components-data-visualization-donut-chart--docs).
- The number alone says everything and needs no picture: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs).

## Content rules

1. Name the measure with a noun phrase that says what is counted: "Systems with a tested backup".
2. Write the caption as the amounts behind the percent: "41 of 50 systems".
3. Use sentence case and no final period on the name or the caption.
4. Do not repeat the percent in the name or the caption.

## Accessibility

- 1.1.1 Non-text content: the ring has role \`progressbar\` with a name, and its value text states the percent and the amounts.
- 1.3.1 Info and relationships: the name and the amounts are real text under the ring.
- 1.4.1 Use of color: the percent is written as text in the center, and the arc color carries no status.
- 1.4.3 Contrast (minimum): the percent, the name, and the amounts use text tokens and meet 4.5:1.
- 1.4.11 Non-text contrast: the arc meets 3:1 against the surface in both modes.
- 1.4.4 Resize text and 1.4.10 Reflow: text keeps its size, and the container wraps rings that do not fit.
- 2.3.3 Animation from interactions: the ring does not animate.
- 4.1.2 Name, role, value: \`progressbar\` with \`aria-valuemin\` 0, \`aria-valuemax\` 100, \`aria-valuenow\`, and \`aria- valuetext\`.
- ARIA pattern: no APG pattern covers a ring. The WAI-ARIA progressbar role gives it a name and a value.

## Related items

- [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs): the same task as a bar, for work that is running.
- [\`meter-and-progress-chart\`](?path=/docs/components-data-visualization-meter-and-progress-chart--docs): progress toward a target, with the target marked.
- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs): the number alone.
- [\`proportion-bar\`](?path=/docs/components-data-visualization-proportion-bar--docs): one whole split into parts.`,components:{"cf-ring-progress":{attributes:{caption:`caption`,color:`color`,label:`label`,max:`max`,size:`size`,value:`value`},defaults:{caption:``,color:1,label:``,max:100,size:`md`,value:0}}},events:[]}}},cp={name:`Backups tested, medium`,args:{caption:`41 of 50 systems`,color:1,label:`Systems with a tested backup`,max:50,size:`md`,value:41,innerHTML:``},parameters:{confection:{tag:`cf-ring-progress`}}},lp={name:`Servers patched, large`,args:{caption:`1,180 of 1,342 servers`,color:2,label:`Servers patched`,max:1342,size:`lg`,value:1180,innerHTML:``},parameters:{confection:{tag:`cf-ring-progress`}}},up={name:`Not started, small`,args:{caption:`0 of 12 projects`,color:3,label:`Not started`,max:12,size:`sm`,value:0,innerHTML:``},parameters:{confection:{tag:`cf-ring-progress`}}},dp=[`Sample1`,`Sample2`,`Sample3`],cp.parameters={...cp.parameters,docs:{...cp.parameters?.docs,source:{originalSource:`{
  "name": "Backups tested, medium",
  "args": {
    "caption": "41 of 50 systems",
    "color": 1,
    "label": "Systems with a tested backup",
    "max": 50,
    "size": "md",
    "value": 41,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-ring-progress"
    }
  }
}`,...cp.parameters?.docs?.source}}},lp.parameters={...lp.parameters,docs:{...lp.parameters?.docs,source:{originalSource:`{
  "name": "Servers patched, large",
  "args": {
    "caption": "1,180 of 1,342 servers",
    "color": 2,
    "label": "Servers patched",
    "max": 1342,
    "size": "lg",
    "value": 1180,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-ring-progress"
    }
  }
}`,...lp.parameters?.docs?.source}}},up.parameters={...up.parameters,docs:{...up.parameters?.docs,source:{originalSource:`{
  "name": "Not started, small",
  "args": {
    "caption": "0 of 12 projects",
    "color": 3,
    "label": "Not started",
    "max": 12,
    "size": "sm",
    "value": 0,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-ring-progress"
    }
  }
}`,...up.parameters?.docs?.source}}}})))()}var pp=t({Sample1:()=>hp,Sample2:()=>gp,Sample3:()=>_p,__namedExportsOrder:()=>em,default:()=>mp}),mp,hp,gp,_p,em;function tm(){return(tm=e((()=>{n(),mp={render:r,title:`Components/Data visualization/Roadmap chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},emptyHeading:{control:`text`,name:`emptyHeading`,description:'The heading shown when there is nothing to show. Without it, the text `noInitiatives` of the language of the page: "No initiatives on the roadmap" in English.',table:{category:`Settings`,type:{summary:`string`}}},emptyText:{control:`text`,name:`emptyText`,description:`The text shown when there is nothing to show.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},from:{control:`text`,name:`from`,description:`The first quarter shown, such as 2026-Q4. The default is the earliest start.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},initiatives:{control:`object`,name:`initiatives`,description:`The bars of the roadmap, each with an id, a label, a lane, a start, an end, and a status.`,table:{category:`Settings`,type:{summary:`RoadmapInitiative[]`,detail:`export interface RoadmapInitiative {
  id: string;
  label: string;
  lane: string;
  start: string;
  end: string;
  status?: RoadmapStatus;
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},lanes:{control:`object`,name:`lanes`,description:`The rows that group the bars, each with a key and a label.`,table:{category:`Settings`,type:{summary:`RoadmapLane[]`,detail:`export interface RoadmapLane {
  key: string;
  label: string;
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},to:{control:`text`,name:`to`,description:`The last quarter shown, such as 2027-Q1. The default is the latest end.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},today:{control:`text`,name:`today`,description:`The date that Today marks, as YYYY-MM-DD. The default is the current date.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-roadmap-chart event cf-point-focus":{name:`cf-point-focus`,description:`When an initiative becomes the active reading, by pointer or keyboard. detail: { index, ...initiative }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; } & Partial<RoadmapInitiative>`}}},"cf-roadmap-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A quarter-based view of initiatives in lanes, such as the work of a platform team across 6 quarters. `lanes` is \\[{ key, label }]. `initiatives` is \\[{ id, label, lane, start, end, status }], with `start` and `end` as quarters such as `2026-Q4` and `status` as `planned`, `in-progress`, or `done`. Status shows as a shape, the bar style, and a word. A narrow container turns the lanes into sections and puts each name above its bar.\n\n`<cf-roadmap-chart>`"}},confection:{guidance:`## When to use

- A plan for 4 to 12 quarters with 5 to 20 initiatives, such as the platform roadmap of the Example Company support team.
- Initiatives that belong to themes or teams, which become the lanes.
- A report that says what is planned, in progress, and done at a given date.

## When not to use

- Tasks with exact start and end dates, progress, and dependencies: use [\`gantt-chart\`](?path=/docs/components-data-visualization-gantt-chart--docs).
- A short list of dated events: use an ordered list or [\`timeline-slide\`](?path=/docs/components-slides-timeline-slide--docs).
- More than 20 initiatives: show one roadmap chart for each group of lanes.
- A plan for less than 2 quarters: use [\`gantt-chart\`](?path=/docs/components-data-visualization-gantt-chart--docs).

## Content rules

1. The \`label\` states the plan and the period: "Platform roadmap, Q3 2026 to Q4 2027".
2. Initiative names name the outcome: "Container image compliance", "Single sign-on for every account". Keep them under 40 characters.
3. Lane names are themes or teams: "Security", "Account onboarding".
4. Status words are Planned, In progress, and Done. Do not add "On track" or "At risk" to this chart; use [\`status-pill\`](?path=/docs/components-status-status-pill--docs) elsewhere for health.
5. The \`summary\` is one sentence with counts: "2 initiatives are done, 6 are in progress, and 5 are planned for 2027."

## Accessibility

- 1.1.1 Non-text content: the plot is \`aria-hidden\`. The \`summary\` states the finding, and the data table holds every initiative with its lane, quarters, and status as text.
- 1.3.1 Info and relationships: the chart is a \`figure\`. The plot is a labelled group that is described by the summary.
- 1.4.1 Use of color: status is carried by the bar style, a shape, and a word. The bars share one color.
- 1.4.3 Contrast (minimum): text on a done bar uses the on-solid text token, and text on the other bars is the primary text color, each at 4.5:1 or more.
- 1.4.11 Non-text contrast: the outlines and the solid bar have at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every initiative can be read with the arrow keys.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): the table disclosure is at least 24 px tall. Bars are read by hover and focus only.
- 4.1.3 Status messages: the live region announces each reading.
- ARIA pattern: None. The plot is a \`group\` with a name, and the live region announces readings.

## Related items

- [\`gantt-chart\`](?path=/docs/components-data-visualization-gantt-chart--docs): tasks with dates, progress, and dependencies.
- [\`reference-line\`](?path=/docs/components-data-visualization-reference-line--docs): the today line.
- [\`chart-empty-state\`](?path=/docs/components-data-visualization-chart-empty-state--docs): the display when there are no initiatives.
- [\`status-pill\`](?path=/docs/components-status-status-pill--docs), [\`legend\`](?path=/docs/components-data-display-legend--docs): the status words and the key.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs): the parts it reuses.
- [\`phased-plan-sequence\`](?path=/docs/components-slides-phased-plan-sequence--docs): the layout that places a plan next to its phases.`,components:{"cf-roadmap-chart":{attributes:{emptyHeading:`empty-heading`,emptyText:`empty-text`,format:`format`,from:`from`,hideTable:`hide-table`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,to:`to`,today:`today`,unit:`unit`},defaults:{data:[],emptyText:``,format:`number`,from:``,hideTable:!1,initiatives:[],label:``,lanes:[],size:`md`,skeletonActive:!1,summary:``,to:``,today:``,unit:``}}},events:[`cf-point-focus`]}}},hp={name:`Platform roadmap, five lanes`,args:{data:[],emptyText:``,format:`number`,from:``,hideTable:!1,initiatives:[{id:`scan`,lane:`security`,label:`Vulnerability scanning for all teams`,start:`2026-Q3`,end:`2026-Q3`,status:`done`},{id:`images`,lane:`security`,label:`Container image compliance`,start:`2026-Q4`,end:`2027-Q1`,status:`in-progress`},{id:`binauth`,lane:`security`,label:`Block unsigned images`,start:`2027-Q2`,end:`2027-Q3`,status:`planned`},{id:`vpn`,lane:`network`,label:`Hub VPN capacity upgrade`,start:`2026-Q3`,end:`2026-Q4`,status:`in-progress`},{id:`private`,lane:`network`,label:`Private link to on-premises systems`,start:`2027-Q1`,end:`2027-Q2`,status:`planned`},{id:`export`,lane:`data`,label:`Billing export to analytics`,start:`2026-Q3`,end:`2026-Q3`,status:`done`},{id:`lake`,lane:`data`,label:`Team data lake template`,start:`2026-Q4`,end:`2027-Q2`,status:`in-progress`},{id:`share`,lane:`data`,label:`Sharing data between teams`,start:`2027-Q3`,end:`2027-Q4`,status:`planned`},{id:`sso`,lane:`identity`,label:`Single sign-on for every team`,start:`2026-Q3`,end:`2026-Q4`,status:`in-progress`},{id:`reviews`,lane:`identity`,label:`Group-based access reviews`,start:`2027-Q1`,end:`2027-Q2`,status:`planned`},{id:`storefront`,lane:`onboarding`,label:`Storefront workloads`,start:`2026-Q3`,end:`2027-Q1`,status:`in-progress`},{id:`records`,lane:`onboarding`,label:`Records team workloads`,start:`2027-Q1`,end:`2027-Q3`,status:`planned`},{id:`booking`,lane:`onboarding`,label:`Booking workloads`,start:`2027-Q2`,end:`2027-Q4`,status:`planned`}],label:`Platform roadmap, Q3 2026 to Q4 2027`,lanes:[{key:`security`,label:`Security`},{key:`network`,label:`Networking`},{key:`data`,label:`Data platform`},{key:`identity`,label:`Identity and access`},{key:`onboarding`,label:`Team onboarding`}],size:`md`,skeletonActive:!1,summary:`The roadmap has 5 lanes and 13 initiatives. 2 are done, 5 are in progress, and 6 are planned.`,to:``,today:`2026-10-31`,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-roadmap-chart`}}},gp={name:`Two lanes`,args:{data:[],emptyText:``,format:`number`,from:``,hideTable:!1,initiatives:[{id:`scan`,lane:`security`,label:`Vulnerability scanning for all teams`,start:`2026-Q3`,end:`2026-Q3`,status:`done`},{id:`images`,lane:`security`,label:`Container image compliance`,start:`2026-Q4`,end:`2027-Q1`,status:`in-progress`},{id:`binauth`,lane:`security`,label:`Block unsigned images`,start:`2027-Q2`,end:`2027-Q3`,status:`planned`},{id:`vpn`,lane:`network`,label:`Hub VPN capacity upgrade`,start:`2026-Q3`,end:`2026-Q4`,status:`in-progress`},{id:`private`,lane:`network`,label:`Private link to on-premises systems`,start:`2027-Q1`,end:`2027-Q2`,status:`planned`}],label:`Security and networking roadmap`,lanes:[{key:`security`,label:`Security`},{key:`network`,label:`Networking`}],size:`md`,skeletonActive:!1,summary:`Security and Networking have 5 initiatives between them. 1 is done, 2 are in progress, and 2 are planned.`,to:``,today:`2026-10-31`,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-roadmap-chart`}}},_p={name:`Limited to four quarters`,args:{data:[],emptyText:``,format:`number`,from:`2026-Q4`,hideTable:!1,initiatives:[{id:`lake`,lane:`data`,label:`Team data lake template`,start:`2026-Q4`,end:`2027-Q2`,status:`in-progress`},{id:`reviews`,lane:`identity`,label:`Group-based access reviews`,start:`2027-Q1`,end:`2027-Q2`,status:`planned`}],label:`Data platform and identity roadmap, Q4 2026 to Q3 2027`,lanes:[{key:`data`,label:`Data platform`},{key:`identity`,label:`Identity and access`}],size:`md`,skeletonActive:!1,summary:`Data platform and Identity and access have 2 initiatives shown.`,to:`2027-Q3`,today:`2026-10-31`,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-roadmap-chart`}}},em=[`Sample1`,`Sample2`,`Sample3`],hp.parameters={...hp.parameters,docs:{...hp.parameters?.docs,source:{originalSource:`{
  "name": "Platform roadmap, five lanes",
  "args": {
    "data": [],
    "emptyText": "",
    "format": "number",
    "from": "",
    "hideTable": false,
    "initiatives": [
      {
        "id": "scan",
        "lane": "security",
        "label": "Vulnerability scanning for all teams",
        "start": "2026-Q3",
        "end": "2026-Q3",
        "status": "done"
      },
      {
        "id": "images",
        "lane": "security",
        "label": "Container image compliance",
        "start": "2026-Q4",
        "end": "2027-Q1",
        "status": "in-progress"
      },
      {
        "id": "binauth",
        "lane": "security",
        "label": "Block unsigned images",
        "start": "2027-Q2",
        "end": "2027-Q3",
        "status": "planned"
      },
      {
        "id": "vpn",
        "lane": "network",
        "label": "Hub VPN capacity upgrade",
        "start": "2026-Q3",
        "end": "2026-Q4",
        "status": "in-progress"
      },
      {
        "id": "private",
        "lane": "network",
        "label": "Private link to on-premises systems",
        "start": "2027-Q1",
        "end": "2027-Q2",
        "status": "planned"
      },
      {
        "id": "export",
        "lane": "data",
        "label": "Billing export to analytics",
        "start": "2026-Q3",
        "end": "2026-Q3",
        "status": "done"
      },
      {
        "id": "lake",
        "lane": "data",
        "label": "Team data lake template",
        "start": "2026-Q4",
        "end": "2027-Q2",
        "status": "in-progress"
      },
      {
        "id": "share",
        "lane": "data",
        "label": "Sharing data between teams",
        "start": "2027-Q3",
        "end": "2027-Q4",
        "status": "planned"
      },
      {
        "id": "sso",
        "lane": "identity",
        "label": "Single sign-on for every team",
        "start": "2026-Q3",
        "end": "2026-Q4",
        "status": "in-progress"
      },
      {
        "id": "reviews",
        "lane": "identity",
        "label": "Group-based access reviews",
        "start": "2027-Q1",
        "end": "2027-Q2",
        "status": "planned"
      },
      {
        "id": "storefront",
        "lane": "onboarding",
        "label": "Storefront workloads",
        "start": "2026-Q3",
        "end": "2027-Q1",
        "status": "in-progress"
      },
      {
        "id": "records",
        "lane": "onboarding",
        "label": "Records team workloads",
        "start": "2027-Q1",
        "end": "2027-Q3",
        "status": "planned"
      },
      {
        "id": "booking",
        "lane": "onboarding",
        "label": "Booking workloads",
        "start": "2027-Q2",
        "end": "2027-Q4",
        "status": "planned"
      }
    ],
    "label": "Platform roadmap, Q3 2026 to Q4 2027",
    "lanes": [
      {
        "key": "security",
        "label": "Security"
      },
      {
        "key": "network",
        "label": "Networking"
      },
      {
        "key": "data",
        "label": "Data platform"
      },
      {
        "key": "identity",
        "label": "Identity and access"
      },
      {
        "key": "onboarding",
        "label": "Team onboarding"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "summary": "The roadmap has 5 lanes and 13 initiatives. 2 are done, 5 are in progress, and 6 are planned.",
    "to": "",
    "today": "2026-10-31",
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-roadmap-chart"
    }
  }
}`,...hp.parameters?.docs?.source}}},gp.parameters={...gp.parameters,docs:{...gp.parameters?.docs,source:{originalSource:`{
  "name": "Two lanes",
  "args": {
    "data": [],
    "emptyText": "",
    "format": "number",
    "from": "",
    "hideTable": false,
    "initiatives": [
      {
        "id": "scan",
        "lane": "security",
        "label": "Vulnerability scanning for all teams",
        "start": "2026-Q3",
        "end": "2026-Q3",
        "status": "done"
      },
      {
        "id": "images",
        "lane": "security",
        "label": "Container image compliance",
        "start": "2026-Q4",
        "end": "2027-Q1",
        "status": "in-progress"
      },
      {
        "id": "binauth",
        "lane": "security",
        "label": "Block unsigned images",
        "start": "2027-Q2",
        "end": "2027-Q3",
        "status": "planned"
      },
      {
        "id": "vpn",
        "lane": "network",
        "label": "Hub VPN capacity upgrade",
        "start": "2026-Q3",
        "end": "2026-Q4",
        "status": "in-progress"
      },
      {
        "id": "private",
        "lane": "network",
        "label": "Private link to on-premises systems",
        "start": "2027-Q1",
        "end": "2027-Q2",
        "status": "planned"
      }
    ],
    "label": "Security and networking roadmap",
    "lanes": [
      {
        "key": "security",
        "label": "Security"
      },
      {
        "key": "network",
        "label": "Networking"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "summary": "Security and Networking have 5 initiatives between them. 1 is done, 2 are in progress, and 2 are planned.",
    "to": "",
    "today": "2026-10-31",
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-roadmap-chart"
    }
  }
}`,...gp.parameters?.docs?.source}}},_p.parameters={..._p.parameters,docs:{..._p.parameters?.docs,source:{originalSource:`{
  "name": "Limited to four quarters",
  "args": {
    "data": [],
    "emptyText": "",
    "format": "number",
    "from": "2026-Q4",
    "hideTable": false,
    "initiatives": [
      {
        "id": "lake",
        "lane": "data",
        "label": "Team data lake template",
        "start": "2026-Q4",
        "end": "2027-Q2",
        "status": "in-progress"
      },
      {
        "id": "reviews",
        "lane": "identity",
        "label": "Group-based access reviews",
        "start": "2027-Q1",
        "end": "2027-Q2",
        "status": "planned"
      }
    ],
    "label": "Data platform and identity roadmap, Q4 2026 to Q3 2027",
    "lanes": [
      {
        "key": "data",
        "label": "Data platform"
      },
      {
        "key": "identity",
        "label": "Identity and access"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "summary": "Data platform and Identity and access have 2 initiatives shown.",
    "to": "2027-Q3",
    "today": "2026-10-31",
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-roadmap-chart"
    }
  }
}`,..._p.parameters?.docs?.source}}}})))()}var nm=t({Sample1:()=>im,Sample2:()=>am,Sample3:()=>om,__namedExportsOrder:()=>sm,default:()=>rm}),rm,im,am,om,sm;function cm(){return(cm=e((()=>{n(),rm={render:r,title:`Components/Data visualization/Scatter plot`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},annotations:{control:`object`,name:`annotations`,description:`Notes to place on the chart, each at a data point.`,table:{category:`Settings`,type:{summary:`ScatterNote[]`,detail:`export interface ScatterNote {
  id: ChartRow[string];
  text: string;
}`},defaultValue:{summary:`[]`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},emptyHeading:{control:`text`,name:`emptyHeading`,description:'The heading shown when there is nothing to show. Without it, the text `noDataForPeriod` of the language of the page: "No data for this period" in English.',table:{category:`Settings`,type:{summary:`string`}}},emptyText:{control:`text`,name:`emptyText`,description:`The text shown when there is nothing to show.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},groupLabel:{control:`text`,name:`groupLabel`,description:'The name of the group column in the table of the data. Without it, the text `group` of the language of the page: "Group" in English.',table:{category:`Settings`,type:{summary:`string`}}},groups:{control:`object`,name:`groups`,description:`The groups of marks, each with a key, a label, and a categorical color. At most 3 are drawn apart.`,table:{category:`Settings`,type:{summary:`ScatterGroupInput[]`,detail:`export interface ScatterGroupInput {
  key: string;
  label: string;
  slot?: number;
}`},defaultValue:{summary:`[]`}}},hidden:{control:`object`,name:`hidden`,description:`The keys of the groups that are switched off.`,table:{category:`Settings`,type:{summary:`string[]`},defaultValue:{summary:`[]`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},interactiveLegend:{control:`boolean`,name:`interactiveLegend`,description:`Lets the reader show and hide groups through the legend.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},nameLabel:{control:`text`,name:`nameLabel`,description:'The name of the column of point names in the table of the data. Without it, the text `name` of the language of the page: "Name" in English.',table:{category:`Settings`,type:{summary:`string`}}},references:{control:`object`,name:`references`,description:`Reference lines to draw across the chart, each with a value and a label.`,table:{category:`Settings`,type:{summary:`ScatterReference[]`,detail:`export interface ScatterReference extends ChartReference {
  axis?: 'x' | 'y';
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},xFormat:{control:`select`,options:[`number`,`percent`,`currency`],name:`xFormat`,description:`How a value of the horizontal axis is written.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},xLabel:{control:`text`,name:`xLabel`,description:'The name of the horizontal axis. Without it, the text `xAxis` of the language of the page: "X" in English.',table:{category:`Settings`,type:{summary:`string`}}},xUnit:{control:`text`,name:`xUnit`,description:`The unit written after a value of the horizontal axis.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},yLabel:{control:`text`,name:`yLabel`,description:'The name of the vertical axis. Without it, the text `yAxis` of the language of the page: "Y" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-scatter-plot event cf-point-focus":{name:`cf-point-focus`,description:`When a mark becomes the active reading, by pointer or keyboard. detail: { index, ...item }, the data item with its index.`,control:!1,table:{category:`Events`,type:{summary:`RowFocus`}}},"cf-scatter-plot method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:'A chart that plots each item by two numbers. `data` is \\[{ id, label, x, y, group }]. `groups` is \\[{ key, label, slot }], at most 3: each takes a color and a marker shape (circle, square, triangle). A 4th group and every group after it is drawn together as "Other" in the neutral color with a diamond. Marks that share a group share a color and a shape.\n\n`<cf-scatter-plot>`'}},confection:{guidance:`## When to use

- Two measures of the same items, such as open findings and monthly spend for each service project.
- A search for outliers, such as a project that has far more findings than its spend predicts.
- 10 to 200 items. Fewer than 10 items read better as a bar chart.

## When not to use

- Values for categories with one measure: use [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs) or [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs).
- Values over time: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs).
- A third measure that sets the size of each item: use [\`bubble-chart\`](?path=/docs/components-data-visualization-bubble-chart--docs).
- More than 3 groups that need to be told apart: filter to 3 groups, or show one scatter plot for each group.

## Content rules

1. The \`label\` states what is plotted and the period: "Open findings and monthly spend by project, October 2026".
2. Axis titles name the measure and carry the unit through the format: "Monthly spend" with dollar tick labels.
3. The \`summary\` is one sentence with a finding: "Projects with more than $5,000 of spend have 10 or more open findings."
4. Item names are the names people use. Do not shorten them in the tooltip and spell them differently in the table.
5. Text never takes a series color. The marker carries the identity.

## Accessibility

- 1.1.1 Non-text content: the plot is \`aria-hidden\`. The \`summary\` states the finding, and the data table holds every value.
- 1.3.1 Info and relationships: the chart is a \`figure\`. The plot is a labelled group that is described by the summary.
- 1.4.1 Use of color: each group has its own marker shape as well as its color, and the group name is in the legend, the tooltip, and the table.
- 1.4.11 Non-text contrast: each series color has at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every mark can be read with the arrow keys.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): each mark has a target of at least 24 px; the table disclosure is at least 24 px tall.
- 4.1.3 Status messages: the live region announces each reading.
- ARIA pattern: None. The plot is a \`group\` with a name, and the live region announces readings.

## Related items

- [\`bubble-chart\`](?path=/docs/components-data-visualization-bubble-chart--docs): the same plot with a third value that sets the mark size.
- [\`reference-line\`](?path=/docs/components-data-visualization-reference-line--docs), [\`chart-annotation\`](?path=/docs/components-data-visualization-chart-annotation--docs): the parts it reuses.
- [\`interactive-legend\`](?path=/docs/components-data-visualization-interactive-legend--docs): the legend that switches groups.
- [\`chart-empty-state\`](?path=/docs/components-data-visualization-chart-empty-state--docs): the display when there is no data.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs), [\`legend\`](?path=/docs/components-data-display-legend--docs): the parts it reuses.
- [\`chart-with-table-fallback\`](?path=/docs/components-data-visualization-chart-with-table-fallback--docs): the rules for the summary and the data table.`,components:{"cf-scatter-plot":{attributes:{emptyHeading:`empty-heading`,emptyText:`empty-text`,format:`format`,groupLabel:`group-label`,hideTable:`hide-table`,interactiveLegend:`interactive-legend`,label:`label`,nameLabel:`name-label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`,xFormat:`x-format`,xLabel:`x-label`,xUnit:`x-unit`,yLabel:`y-label`},defaults:{annotations:[],data:[],emptyText:``,format:`number`,groups:[],hidden:[],hideTable:!1,interactiveLegend:!1,label:``,references:[],size:`md`,skeletonActive:!1,summary:``,unit:``,xFormat:`number`,xUnit:``}}},events:[`cf-point-focus`]}}},im={name:`Three teams with a limit and a note`,args:{annotations:[{id:`storefront-app1-dev`,text:`storefront-app1-dev: 7 findings`}],data:[{id:`storefront-app1-dev`,label:`storefront-app1-dev`,x:2340,y:7,group:`storefront`},{id:`storefront-app1-test`,label:`storefront-app1-test`,x:4160,y:11,group:`storefront`},{id:`storefront-app1-prod`,label:`storefront-app1-prod`,x:8320,y:23,group:`storefront`},{id:`storefront-app2-dev`,label:`storefront-app2-dev`,x:1400,y:7,group:`storefront`},{id:`storefront-app2-test`,label:`storefront-app2-test`,x:2480,y:9,group:`storefront`},{id:`storefront-app2-prod`,label:`storefront-app2-prod`,x:4960,y:16,group:`storefront`},{id:`storefront-app3-dev`,label:`storefront-app3-dev`,x:2880,y:13,group:`storefront`},{id:`storefront-app3-test`,label:`storefront-app3-test`,x:5120,y:17,group:`storefront`},{id:`storefront-app3-prod`,label:`storefront-app3-prod`,x:10240,y:24,group:`storefront`},{id:`records-app1-dev`,label:`records-app1-dev`,x:1850,y:8,group:`records`},{id:`records-app1-test`,label:`records-app1-test`,x:3280,y:11,group:`records`},{id:`records-app1-prod`,label:`records-app1-prod`,x:6560,y:20,group:`records`},{id:`records-app2-dev`,label:`records-app2-dev`,x:1260,y:8,group:`records`},{id:`records-app2-test`,label:`records-app2-test`,x:2240,y:10,group:`records`},{id:`records-app2-prod`,label:`records-app2-prod`,x:4480,y:9,group:`records`},{id:`records-app3-dev`,label:`records-app3-dev`,x:2660,y:14,group:`records`},{id:`records-app3-test`,label:`records-app3-test`,x:4720,y:10,group:`records`},{id:`records-app3-prod`,label:`records-app3-prod`,x:9440,y:24,group:`records`},{id:`billing-app1-dev`,label:`billing-app1-dev`,x:1490,y:9,group:`billing`},{id:`billing-app1-test`,label:`billing-app1-test`,x:2640,y:11,group:`billing`},{id:`billing-app1-prod`,label:`billing-app1-prod`,x:5280,y:11,group:`billing`},{id:`billing-app2-dev`,label:`billing-app2-dev`,x:860,y:9,group:`billing`},{id:`billing-app2-test`,label:`billing-app2-test`,x:1520,y:2,group:`billing`},{id:`billing-app2-prod`,label:`billing-app2-prod`,x:3040,y:7,group:`billing`},{id:`billing-app3-dev`,label:`billing-app3-dev`,x:3200,y:9,group:`billing`},{id:`billing-app3-test`,label:`billing-app3-test`,x:5680,y:15,group:`billing`},{id:`billing-app3-prod`,label:`billing-app3-prod`,x:11360,y:31,group:`billing`}],emptyText:``,format:`number`,groups:[{key:`storefront`,label:`Storefront`},{key:`records`,label:`Records team`},{key:`billing`,label:`Billing`}],hidden:[],hideTable:!1,interactiveLegend:!1,label:`Open findings and monthly spend by project, October 2026`,references:[{axis:`y`,value:25,label:`Finding limit, 25`,variant:`threshold`}],size:`md`,skeletonActive:!1,summary:`Projects with more spend tend to have more open findings.`,unit:``,xFormat:`currency`,xUnit:``,xLabel:`Monthly spend`,yLabel:`Open findings`,nameLabel:`Project`,groupLabel:`Team`,innerHTML:``},parameters:{confection:{tag:`cf-scatter-plot`}}},am={name:`Two teams, small, with a legend that switches groups`,args:{annotations:[],data:[{id:`storefront-app1-dev`,label:`storefront-app1-dev`,x:2340,y:7,group:`storefront`},{id:`storefront-app1-test`,label:`storefront-app1-test`,x:4160,y:11,group:`storefront`},{id:`storefront-app1-prod`,label:`storefront-app1-prod`,x:8320,y:23,group:`storefront`},{id:`storefront-app2-dev`,label:`storefront-app2-dev`,x:1400,y:7,group:`storefront`},{id:`storefront-app2-test`,label:`storefront-app2-test`,x:2480,y:9,group:`storefront`},{id:`storefront-app2-prod`,label:`storefront-app2-prod`,x:4960,y:16,group:`storefront`},{id:`storefront-app3-dev`,label:`storefront-app3-dev`,x:2880,y:13,group:`storefront`},{id:`storefront-app3-test`,label:`storefront-app3-test`,x:5120,y:17,group:`storefront`},{id:`storefront-app3-prod`,label:`storefront-app3-prod`,x:10240,y:24,group:`storefront`},{id:`billing-app1-dev`,label:`billing-app1-dev`,x:1490,y:7,group:`billing`},{id:`billing-app1-test`,label:`billing-app1-test`,x:2640,y:9,group:`billing`},{id:`billing-app1-prod`,label:`billing-app1-prod`,x:5280,y:17,group:`billing`},{id:`billing-app2-dev`,label:`billing-app2-dev`,x:860,y:7,group:`billing`},{id:`billing-app2-test`,label:`billing-app2-test`,x:1520,y:8,group:`billing`},{id:`billing-app2-prod`,label:`billing-app2-prod`,x:3040,y:5,group:`billing`},{id:`billing-app3-dev`,label:`billing-app3-dev`,x:3200,y:15,group:`billing`},{id:`billing-app3-test`,label:`billing-app3-test`,x:5680,y:13,group:`billing`},{id:`billing-app3-prod`,label:`billing-app3-prod`,x:11360,y:29,group:`billing`}],emptyText:``,format:`number`,groups:[{key:`storefront`,label:`Storefront`},{key:`billing`,label:`Billing`}],hidden:[],hideTable:!1,interactiveLegend:!0,label:`Open findings and monthly spend by project, October 2026`,references:[],size:`sm`,skeletonActive:!1,summary:`In both teams, projects with more spend have more open findings.`,unit:``,xFormat:`currency`,xUnit:``,xLabel:`Monthly spend`,yLabel:`Open findings`,nameLabel:`Project`,groupLabel:`Team`,innerHTML:``},parameters:{confection:{tag:`cf-scatter-plot`}}},om={name:`Five teams, large, extra teams grouped as Other`,args:{annotations:[],data:[{id:`storefront-app1-dev`,label:`storefront-app1-dev`,x:2340,y:7,group:`storefront`},{id:`storefront-app1-test`,label:`storefront-app1-test`,x:4160,y:11,group:`storefront`},{id:`storefront-app1-prod`,label:`storefront-app1-prod`,x:8320,y:23,group:`storefront`},{id:`storefront-app2-dev`,label:`storefront-app2-dev`,x:1400,y:7,group:`storefront`},{id:`storefront-app2-test`,label:`storefront-app2-test`,x:2480,y:9,group:`storefront`},{id:`storefront-app2-prod`,label:`storefront-app2-prod`,x:4960,y:16,group:`storefront`},{id:`storefront-app3-dev`,label:`storefront-app3-dev`,x:2880,y:13,group:`storefront`},{id:`storefront-app3-test`,label:`storefront-app3-test`,x:5120,y:17,group:`storefront`},{id:`storefront-app3-prod`,label:`storefront-app3-prod`,x:10240,y:24,group:`storefront`},{id:`records-app1-dev`,label:`records-app1-dev`,x:1850,y:8,group:`records`},{id:`records-app1-test`,label:`records-app1-test`,x:3280,y:11,group:`records`},{id:`records-app1-prod`,label:`records-app1-prod`,x:6560,y:20,group:`records`},{id:`records-app2-dev`,label:`records-app2-dev`,x:1260,y:8,group:`records`},{id:`records-app2-test`,label:`records-app2-test`,x:2240,y:10,group:`records`},{id:`records-app2-prod`,label:`records-app2-prod`,x:4480,y:9,group:`records`},{id:`records-app3-dev`,label:`records-app3-dev`,x:2660,y:14,group:`records`},{id:`records-app3-test`,label:`records-app3-test`,x:4720,y:10,group:`records`},{id:`records-app3-prod`,label:`records-app3-prod`,x:9440,y:24,group:`records`},{id:`billing-app1-dev`,label:`billing-app1-dev`,x:1490,y:9,group:`billing`},{id:`billing-app1-test`,label:`billing-app1-test`,x:2640,y:11,group:`billing`},{id:`billing-app1-prod`,label:`billing-app1-prod`,x:5280,y:11,group:`billing`},{id:`billing-app2-dev`,label:`billing-app2-dev`,x:860,y:9,group:`billing`},{id:`billing-app2-test`,label:`billing-app2-test`,x:1520,y:2,group:`billing`},{id:`billing-app2-prod`,label:`billing-app2-prod`,x:3040,y:7,group:`billing`},{id:`billing-app3-dev`,label:`billing-app3-dev`,x:3200,y:9,group:`billing`},{id:`billing-app3-test`,label:`billing-app3-test`,x:5680,y:15,group:`billing`},{id:`billing-app3-prod`,label:`billing-app3-prod`,x:11360,y:31,group:`billing`},{id:`platform-app1-dev`,label:`platform-app1-dev`,x:1080,y:10,group:`platform`},{id:`platform-app1-test`,label:`platform-app1-test`,x:1920,y:3,group:`platform`},{id:`platform-app1-prod`,label:`platform-app1-prod`,x:3840,y:9,group:`platform`},{id:`platform-app2-dev`,label:`platform-app2-dev`,x:680,y:3,group:`platform`},{id:`platform-app2-test`,label:`platform-app2-test`,x:1200,y:3,group:`platform`},{id:`platform-app2-prod`,label:`platform-app2-prod`,x:2400,y:7,group:`platform`},{id:`platform-app3-dev`,label:`platform-app3-dev`,x:1940,y:8,group:`platform`},{id:`platform-app3-test`,label:`platform-app3-test`,x:3440,y:11,group:`platform`},{id:`platform-app3-prod`,label:`platform-app3-prod`,x:6880,y:21,group:`platform`},{id:`support-app1-dev`,label:`support-app1-dev`,x:630,y:3,group:`support`},{id:`support-app1-test`,label:`support-app1-test`,x:1120,y:3,group:`support`},{id:`support-app1-prod`,label:`support-app1-prod`,x:2240,y:7,group:`support`},{id:`support-app2-dev`,label:`support-app2-dev`,x:410,y:4,group:`support`},{id:`support-app2-test`,label:`support-app2-test`,x:720,y:4,group:`support`},{id:`support-app2-prod`,label:`support-app2-prod`,x:1440,y:7,group:`support`},{id:`support-app3-dev`,label:`support-app3-dev`,x:1170,y:8,group:`support`},{id:`support-app3-test`,label:`support-app3-test`,x:2080,y:9,group:`support`},{id:`support-app3-prod`,label:`support-app3-prod`,x:4160,y:8,group:`support`}],emptyText:``,format:`number`,groups:[{key:`storefront`,label:`Storefront`},{key:`records`,label:`Records team`},{key:`billing`,label:`Billing`},{key:`platform`,label:`Platform`},{key:`support`,label:`Support`}],hidden:[],hideTable:!1,interactiveLegend:!1,label:`Open findings and monthly spend by project, October 2026`,references:[{axis:`x`,value:5e3,label:`Spend target, $5,000`,variant:`target`}],size:`lg`,skeletonActive:!1,summary:`The three largest teams are shown by name. The other two are grouped as Other.`,unit:``,xFormat:`currency`,xUnit:``,xLabel:`Monthly spend`,yLabel:`Open findings`,nameLabel:`Project`,groupLabel:`Team`,innerHTML:``},parameters:{confection:{tag:`cf-scatter-plot`}}},sm=[`Sample1`,`Sample2`,`Sample3`],im.parameters={...im.parameters,docs:{...im.parameters?.docs,source:{originalSource:`{
  "name": "Three teams with a limit and a note",
  "args": {
    "annotations": [
      {
        "id": "storefront-app1-dev",
        "text": "storefront-app1-dev: 7 findings"
      }
    ],
    "data": [
      {
        "id": "storefront-app1-dev",
        "label": "storefront-app1-dev",
        "x": 2340,
        "y": 7,
        "group": "storefront"
      },
      {
        "id": "storefront-app1-test",
        "label": "storefront-app1-test",
        "x": 4160,
        "y": 11,
        "group": "storefront"
      },
      {
        "id": "storefront-app1-prod",
        "label": "storefront-app1-prod",
        "x": 8320,
        "y": 23,
        "group": "storefront"
      },
      {
        "id": "storefront-app2-dev",
        "label": "storefront-app2-dev",
        "x": 1400,
        "y": 7,
        "group": "storefront"
      },
      {
        "id": "storefront-app2-test",
        "label": "storefront-app2-test",
        "x": 2480,
        "y": 9,
        "group": "storefront"
      },
      {
        "id": "storefront-app2-prod",
        "label": "storefront-app2-prod",
        "x": 4960,
        "y": 16,
        "group": "storefront"
      },
      {
        "id": "storefront-app3-dev",
        "label": "storefront-app3-dev",
        "x": 2880,
        "y": 13,
        "group": "storefront"
      },
      {
        "id": "storefront-app3-test",
        "label": "storefront-app3-test",
        "x": 5120,
        "y": 17,
        "group": "storefront"
      },
      {
        "id": "storefront-app3-prod",
        "label": "storefront-app3-prod",
        "x": 10240,
        "y": 24,
        "group": "storefront"
      },
      {
        "id": "records-app1-dev",
        "label": "records-app1-dev",
        "x": 1850,
        "y": 8,
        "group": "records"
      },
      {
        "id": "records-app1-test",
        "label": "records-app1-test",
        "x": 3280,
        "y": 11,
        "group": "records"
      },
      {
        "id": "records-app1-prod",
        "label": "records-app1-prod",
        "x": 6560,
        "y": 20,
        "group": "records"
      },
      {
        "id": "records-app2-dev",
        "label": "records-app2-dev",
        "x": 1260,
        "y": 8,
        "group": "records"
      },
      {
        "id": "records-app2-test",
        "label": "records-app2-test",
        "x": 2240,
        "y": 10,
        "group": "records"
      },
      {
        "id": "records-app2-prod",
        "label": "records-app2-prod",
        "x": 4480,
        "y": 9,
        "group": "records"
      },
      {
        "id": "records-app3-dev",
        "label": "records-app3-dev",
        "x": 2660,
        "y": 14,
        "group": "records"
      },
      {
        "id": "records-app3-test",
        "label": "records-app3-test",
        "x": 4720,
        "y": 10,
        "group": "records"
      },
      {
        "id": "records-app3-prod",
        "label": "records-app3-prod",
        "x": 9440,
        "y": 24,
        "group": "records"
      },
      {
        "id": "billing-app1-dev",
        "label": "billing-app1-dev",
        "x": 1490,
        "y": 9,
        "group": "billing"
      },
      {
        "id": "billing-app1-test",
        "label": "billing-app1-test",
        "x": 2640,
        "y": 11,
        "group": "billing"
      },
      {
        "id": "billing-app1-prod",
        "label": "billing-app1-prod",
        "x": 5280,
        "y": 11,
        "group": "billing"
      },
      {
        "id": "billing-app2-dev",
        "label": "billing-app2-dev",
        "x": 860,
        "y": 9,
        "group": "billing"
      },
      {
        "id": "billing-app2-test",
        "label": "billing-app2-test",
        "x": 1520,
        "y": 2,
        "group": "billing"
      },
      {
        "id": "billing-app2-prod",
        "label": "billing-app2-prod",
        "x": 3040,
        "y": 7,
        "group": "billing"
      },
      {
        "id": "billing-app3-dev",
        "label": "billing-app3-dev",
        "x": 3200,
        "y": 9,
        "group": "billing"
      },
      {
        "id": "billing-app3-test",
        "label": "billing-app3-test",
        "x": 5680,
        "y": 15,
        "group": "billing"
      },
      {
        "id": "billing-app3-prod",
        "label": "billing-app3-prod",
        "x": 11360,
        "y": 31,
        "group": "billing"
      }
    ],
    "emptyText": "",
    "format": "number",
    "groups": [
      {
        "key": "storefront",
        "label": "Storefront"
      },
      {
        "key": "records",
        "label": "Records team"
      },
      {
        "key": "billing",
        "label": "Billing"
      }
    ],
    "hidden": [],
    "hideTable": false,
    "interactiveLegend": false,
    "label": "Open findings and monthly spend by project, October 2026",
    "references": [
      {
        "axis": "y",
        "value": 25,
        "label": "Finding limit, 25",
        "variant": "threshold"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "summary": "Projects with more spend tend to have more open findings.",
    "unit": "",
    "xFormat": "currency",
    "xUnit": "",
    "xLabel": "Monthly spend",
    "yLabel": "Open findings",
    "nameLabel": "Project",
    "groupLabel": "Team",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-scatter-plot"
    }
  }
}`,...im.parameters?.docs?.source}}},am.parameters={...am.parameters,docs:{...am.parameters?.docs,source:{originalSource:`{
  "name": "Two teams, small, with a legend that switches groups",
  "args": {
    "annotations": [],
    "data": [
      {
        "id": "storefront-app1-dev",
        "label": "storefront-app1-dev",
        "x": 2340,
        "y": 7,
        "group": "storefront"
      },
      {
        "id": "storefront-app1-test",
        "label": "storefront-app1-test",
        "x": 4160,
        "y": 11,
        "group": "storefront"
      },
      {
        "id": "storefront-app1-prod",
        "label": "storefront-app1-prod",
        "x": 8320,
        "y": 23,
        "group": "storefront"
      },
      {
        "id": "storefront-app2-dev",
        "label": "storefront-app2-dev",
        "x": 1400,
        "y": 7,
        "group": "storefront"
      },
      {
        "id": "storefront-app2-test",
        "label": "storefront-app2-test",
        "x": 2480,
        "y": 9,
        "group": "storefront"
      },
      {
        "id": "storefront-app2-prod",
        "label": "storefront-app2-prod",
        "x": 4960,
        "y": 16,
        "group": "storefront"
      },
      {
        "id": "storefront-app3-dev",
        "label": "storefront-app3-dev",
        "x": 2880,
        "y": 13,
        "group": "storefront"
      },
      {
        "id": "storefront-app3-test",
        "label": "storefront-app3-test",
        "x": 5120,
        "y": 17,
        "group": "storefront"
      },
      {
        "id": "storefront-app3-prod",
        "label": "storefront-app3-prod",
        "x": 10240,
        "y": 24,
        "group": "storefront"
      },
      {
        "id": "billing-app1-dev",
        "label": "billing-app1-dev",
        "x": 1490,
        "y": 7,
        "group": "billing"
      },
      {
        "id": "billing-app1-test",
        "label": "billing-app1-test",
        "x": 2640,
        "y": 9,
        "group": "billing"
      },
      {
        "id": "billing-app1-prod",
        "label": "billing-app1-prod",
        "x": 5280,
        "y": 17,
        "group": "billing"
      },
      {
        "id": "billing-app2-dev",
        "label": "billing-app2-dev",
        "x": 860,
        "y": 7,
        "group": "billing"
      },
      {
        "id": "billing-app2-test",
        "label": "billing-app2-test",
        "x": 1520,
        "y": 8,
        "group": "billing"
      },
      {
        "id": "billing-app2-prod",
        "label": "billing-app2-prod",
        "x": 3040,
        "y": 5,
        "group": "billing"
      },
      {
        "id": "billing-app3-dev",
        "label": "billing-app3-dev",
        "x": 3200,
        "y": 15,
        "group": "billing"
      },
      {
        "id": "billing-app3-test",
        "label": "billing-app3-test",
        "x": 5680,
        "y": 13,
        "group": "billing"
      },
      {
        "id": "billing-app3-prod",
        "label": "billing-app3-prod",
        "x": 11360,
        "y": 29,
        "group": "billing"
      }
    ],
    "emptyText": "",
    "format": "number",
    "groups": [
      {
        "key": "storefront",
        "label": "Storefront"
      },
      {
        "key": "billing",
        "label": "Billing"
      }
    ],
    "hidden": [],
    "hideTable": false,
    "interactiveLegend": true,
    "label": "Open findings and monthly spend by project, October 2026",
    "references": [],
    "size": "sm",
    "skeletonActive": false,
    "summary": "In both teams, projects with more spend have more open findings.",
    "unit": "",
    "xFormat": "currency",
    "xUnit": "",
    "xLabel": "Monthly spend",
    "yLabel": "Open findings",
    "nameLabel": "Project",
    "groupLabel": "Team",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-scatter-plot"
    }
  }
}`,...am.parameters?.docs?.source}}},om.parameters={...om.parameters,docs:{...om.parameters?.docs,source:{originalSource:`{
  "name": "Five teams, large, extra teams grouped as Other",
  "args": {
    "annotations": [],
    "data": [
      {
        "id": "storefront-app1-dev",
        "label": "storefront-app1-dev",
        "x": 2340,
        "y": 7,
        "group": "storefront"
      },
      {
        "id": "storefront-app1-test",
        "label": "storefront-app1-test",
        "x": 4160,
        "y": 11,
        "group": "storefront"
      },
      {
        "id": "storefront-app1-prod",
        "label": "storefront-app1-prod",
        "x": 8320,
        "y": 23,
        "group": "storefront"
      },
      {
        "id": "storefront-app2-dev",
        "label": "storefront-app2-dev",
        "x": 1400,
        "y": 7,
        "group": "storefront"
      },
      {
        "id": "storefront-app2-test",
        "label": "storefront-app2-test",
        "x": 2480,
        "y": 9,
        "group": "storefront"
      },
      {
        "id": "storefront-app2-prod",
        "label": "storefront-app2-prod",
        "x": 4960,
        "y": 16,
        "group": "storefront"
      },
      {
        "id": "storefront-app3-dev",
        "label": "storefront-app3-dev",
        "x": 2880,
        "y": 13,
        "group": "storefront"
      },
      {
        "id": "storefront-app3-test",
        "label": "storefront-app3-test",
        "x": 5120,
        "y": 17,
        "group": "storefront"
      },
      {
        "id": "storefront-app3-prod",
        "label": "storefront-app3-prod",
        "x": 10240,
        "y": 24,
        "group": "storefront"
      },
      {
        "id": "records-app1-dev",
        "label": "records-app1-dev",
        "x": 1850,
        "y": 8,
        "group": "records"
      },
      {
        "id": "records-app1-test",
        "label": "records-app1-test",
        "x": 3280,
        "y": 11,
        "group": "records"
      },
      {
        "id": "records-app1-prod",
        "label": "records-app1-prod",
        "x": 6560,
        "y": 20,
        "group": "records"
      },
      {
        "id": "records-app2-dev",
        "label": "records-app2-dev",
        "x": 1260,
        "y": 8,
        "group": "records"
      },
      {
        "id": "records-app2-test",
        "label": "records-app2-test",
        "x": 2240,
        "y": 10,
        "group": "records"
      },
      {
        "id": "records-app2-prod",
        "label": "records-app2-prod",
        "x": 4480,
        "y": 9,
        "group": "records"
      },
      {
        "id": "records-app3-dev",
        "label": "records-app3-dev",
        "x": 2660,
        "y": 14,
        "group": "records"
      },
      {
        "id": "records-app3-test",
        "label": "records-app3-test",
        "x": 4720,
        "y": 10,
        "group": "records"
      },
      {
        "id": "records-app3-prod",
        "label": "records-app3-prod",
        "x": 9440,
        "y": 24,
        "group": "records"
      },
      {
        "id": "billing-app1-dev",
        "label": "billing-app1-dev",
        "x": 1490,
        "y": 9,
        "group": "billing"
      },
      {
        "id": "billing-app1-test",
        "label": "billing-app1-test",
        "x": 2640,
        "y": 11,
        "group": "billing"
      },
      {
        "id": "billing-app1-prod",
        "label": "billing-app1-prod",
        "x": 5280,
        "y": 11,
        "group": "billing"
      },
      {
        "id": "billing-app2-dev",
        "label": "billing-app2-dev",
        "x": 860,
        "y": 9,
        "group": "billing"
      },
      {
        "id": "billing-app2-test",
        "label": "billing-app2-test",
        "x": 1520,
        "y": 2,
        "group": "billing"
      },
      {
        "id": "billing-app2-prod",
        "label": "billing-app2-prod",
        "x": 3040,
        "y": 7,
        "group": "billing"
      },
      {
        "id": "billing-app3-dev",
        "label": "billing-app3-dev",
        "x": 3200,
        "y": 9,
        "group": "billing"
      },
      {
        "id": "billing-app3-test",
        "label": "billing-app3-test",
        "x": 5680,
        "y": 15,
        "group": "billing"
      },
      {
        "id": "billing-app3-prod",
        "label": "billing-app3-prod",
        "x": 11360,
        "y": 31,
        "group": "billing"
      },
      {
        "id": "platform-app1-dev",
        "label": "platform-app1-dev",
        "x": 1080,
        "y": 10,
        "group": "platform"
      },
      {
        "id": "platform-app1-test",
        "label": "platform-app1-test",
        "x": 1920,
        "y": 3,
        "group": "platform"
      },
      {
        "id": "platform-app1-prod",
        "label": "platform-app1-prod",
        "x": 3840,
        "y": 9,
        "group": "platform"
      },
      {
        "id": "platform-app2-dev",
        "label": "platform-app2-dev",
        "x": 680,
        "y": 3,
        "group": "platform"
      },
      {
        "id": "platform-app2-test",
        "label": "platform-app2-test",
        "x": 1200,
        "y": 3,
        "group": "platform"
      },
      {
        "id": "platform-app2-prod",
        "label": "platform-app2-prod",
        "x": 2400,
        "y": 7,
        "group": "platform"
      },
      {
        "id": "platform-app3-dev",
        "label": "platform-app3-dev",
        "x": 1940,
        "y": 8,
        "group": "platform"
      },
      {
        "id": "platform-app3-test",
        "label": "platform-app3-test",
        "x": 3440,
        "y": 11,
        "group": "platform"
      },
      {
        "id": "platform-app3-prod",
        "label": "platform-app3-prod",
        "x": 6880,
        "y": 21,
        "group": "platform"
      },
      {
        "id": "support-app1-dev",
        "label": "support-app1-dev",
        "x": 630,
        "y": 3,
        "group": "support"
      },
      {
        "id": "support-app1-test",
        "label": "support-app1-test",
        "x": 1120,
        "y": 3,
        "group": "support"
      },
      {
        "id": "support-app1-prod",
        "label": "support-app1-prod",
        "x": 2240,
        "y": 7,
        "group": "support"
      },
      {
        "id": "support-app2-dev",
        "label": "support-app2-dev",
        "x": 410,
        "y": 4,
        "group": "support"
      },
      {
        "id": "support-app2-test",
        "label": "support-app2-test",
        "x": 720,
        "y": 4,
        "group": "support"
      },
      {
        "id": "support-app2-prod",
        "label": "support-app2-prod",
        "x": 1440,
        "y": 7,
        "group": "support"
      },
      {
        "id": "support-app3-dev",
        "label": "support-app3-dev",
        "x": 1170,
        "y": 8,
        "group": "support"
      },
      {
        "id": "support-app3-test",
        "label": "support-app3-test",
        "x": 2080,
        "y": 9,
        "group": "support"
      },
      {
        "id": "support-app3-prod",
        "label": "support-app3-prod",
        "x": 4160,
        "y": 8,
        "group": "support"
      }
    ],
    "emptyText": "",
    "format": "number",
    "groups": [
      {
        "key": "storefront",
        "label": "Storefront"
      },
      {
        "key": "records",
        "label": "Records team"
      },
      {
        "key": "billing",
        "label": "Billing"
      },
      {
        "key": "platform",
        "label": "Platform"
      },
      {
        "key": "support",
        "label": "Support"
      }
    ],
    "hidden": [],
    "hideTable": false,
    "interactiveLegend": false,
    "label": "Open findings and monthly spend by project, October 2026",
    "references": [
      {
        "axis": "x",
        "value": 5000,
        "label": "Spend target, $5,000",
        "variant": "target"
      }
    ],
    "size": "lg",
    "skeletonActive": false,
    "summary": "The three largest teams are shown by name. The other two are grouped as Other.",
    "unit": "",
    "xFormat": "currency",
    "xUnit": "",
    "xLabel": "Monthly spend",
    "yLabel": "Open findings",
    "nameLabel": "Project",
    "groupLabel": "Team",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-scatter-plot"
    }
  }
}`,...om.parameters?.docs?.source}}}})))()}var lm=t({Sample1:()=>dm,Sample2:()=>fm,Sample3:()=>pm,__namedExportsOrder:()=>mm,default:()=>um}),um,dm,fm,pm,mm;function hm(){return(hm=e((()=>{n(),um={render:r,title:`Components/Data visualization/Sparkline`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},area:{control:`boolean`,name:`area`,description:`Fills the area under the line.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},color:{control:`number`,name:`color`,description:`The categorical color of the line, from 1 to 8.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`SparkValue[]`,detail:`export type SparkValue = number | null | undefined;`},defaultValue:{summary:`[]`}}},decorative:{control:`boolean`,name:`decorative`,description:`Hides the drawing from assistive technology, for a sparkline that sits beside a number that says the same.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-sparkline method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:`A tiny line with no axes that shows a trend beside a number. Its size comes from its container: the height is 1.5em of the text around it, and the width is 6em unless the container sets it.

\`<cf-sparkline>\``}},confection:{guidance:`## When to use

- Beside a number in a tile, a table cell, or a sentence, to show which way it moved: "$1,980" with the last 30 days.
- A row of many small trends that the reader compares by shape, such as spend per project.

## When not to use

- The reader needs to read a value or a date from the line: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs).
- The data has fewer than 5 points. State the numbers in text.
- The trend is the main content of a page or a card: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs).

## Content rules

1. The \`label\` names the measure and the period: "Spend, last 30 days".
2. The number beside the sparkline states the latest value. The sparkline does not repeat it.
3. Use the same \`color\` slot for the same measure everywhere in an application.
4. Do not use a sparkline to show a value that needs a scale. Link to the [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs) instead.

## Accessibility

- 1.1.1 Non-text content: the sparkline has a text alternative that gives the first, last, lowest, and highest values.
- 1.4.1 Use of color: the shape of the line carries the trend. The name carries the values.
- 1.4.11 Non-text contrast: the series color has at least 3:1 contrast with the surface in both modes.
- 1.3.1 Info and relationships: the drawing has \`role="img"\`, or is hidden when decorative.
- ARIA pattern: None.

## Related items

- [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs): the full chart with axes, tooltip, and table.
- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs), [\`metric-card\`](?path=/docs/components-cards-metric-card--docs): tiles that hold a number and a sparkline.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): a sparkline may sit in a table cell.`,components:{"cf-sparkline":{attributes:{area:`area`,color:`color`,decorative:`decorative`,format:`format`,label:`label`,skeletonActive:`skeleton-active`,unit:`unit`},defaults:{area:!1,color:1,data:[],decorative:!1,format:`number`,label:``,skeletonActive:!1,unit:``}}},events:[]}}},dm={name:`Spend as a line`,args:{area:!1,color:1,data:[1210,1274,1240,1349,1328,1293,1395,1384,1470,1413,1487,1540,1503,1554,1574,1638,1604,1713,1692,1657,1759,1748,1834,1777,1851,1904,1867,1918,1938,2002],decorative:!1,format:`currency`,label:`Spend, last 30 days`,skeletonActive:!1,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-sparkline`}}},fm={name:`Open findings as an area`,args:{area:!0,color:2,data:[98,89,78,89,81,90,75,82,85,73,76,74,79,67,80,71,59,71,63,72,57,64,67,55,58,56,61,49,62,53],decorative:!1,format:`number`,label:`Open findings, last 30 days`,skeletonActive:!1,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-sparkline`}}},pm={name:`Uptime with a gap`,args:{area:!1,color:3,data:[99.63,99.9,99.75,99.54,99.8,99.67,99.87,99.6,99.76,99.85,99.64,99.72,null,null,null,99.9,99.75,99.54,99.8,99.67,99.87,99.6,99.76,99.85,99.64,99.72,99.7,99.83,99.63,99.9],decorative:!1,format:`percent`,label:`Uptime, last 30 days`,skeletonActive:!1,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-sparkline`}}},mm=[`Sample1`,`Sample2`,`Sample3`],dm.parameters={...dm.parameters,docs:{...dm.parameters?.docs,source:{originalSource:`{
  "name": "Spend as a line",
  "args": {
    "area": false,
    "color": 1,
    "data": [
      1210,
      1274,
      1240,
      1349,
      1328,
      1293,
      1395,
      1384,
      1470,
      1413,
      1487,
      1540,
      1503,
      1554,
      1574,
      1638,
      1604,
      1713,
      1692,
      1657,
      1759,
      1748,
      1834,
      1777,
      1851,
      1904,
      1867,
      1918,
      1938,
      2002
    ],
    "decorative": false,
    "format": "currency",
    "label": "Spend, last 30 days",
    "skeletonActive": false,
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-sparkline"
    }
  }
}`,...dm.parameters?.docs?.source}}},fm.parameters={...fm.parameters,docs:{...fm.parameters?.docs,source:{originalSource:`{
  "name": "Open findings as an area",
  "args": {
    "area": true,
    "color": 2,
    "data": [
      98,
      89,
      78,
      89,
      81,
      90,
      75,
      82,
      85,
      73,
      76,
      74,
      79,
      67,
      80,
      71,
      59,
      71,
      63,
      72,
      57,
      64,
      67,
      55,
      58,
      56,
      61,
      49,
      62,
      53
    ],
    "decorative": false,
    "format": "number",
    "label": "Open findings, last 30 days",
    "skeletonActive": false,
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-sparkline"
    }
  }
}`,...fm.parameters?.docs?.source}}},pm.parameters={...pm.parameters,docs:{...pm.parameters?.docs,source:{originalSource:`{
  "name": "Uptime with a gap",
  "args": {
    "area": false,
    "color": 3,
    "data": [
      99.63,
      99.9,
      99.75,
      99.54,
      99.8,
      99.67,
      99.87,
      99.6,
      99.76,
      99.85,
      99.64,
      99.72,
      null,
      null,
      null,
      99.9,
      99.75,
      99.54,
      99.8,
      99.67,
      99.87,
      99.6,
      99.76,
      99.85,
      99.64,
      99.72,
      99.7,
      99.83,
      99.63,
      99.9
    ],
    "decorative": false,
    "format": "percent",
    "label": "Uptime, last 30 days",
    "skeletonActive": false,
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-sparkline"
    }
  }
}`,...pm.parameters?.docs?.source}}}})))()}var gm=t({Sample1:()=>eh,Sample2:()=>th,Sample3:()=>nh,__namedExportsOrder:()=>rh,default:()=>_m}),_m,eh,th,nh,rh;function ih(){return(ih=e((()=>{n(),_m={render:r,title:`Components/Data visualization/Stacked area chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},annotations:{control:`object`,name:`annotations`,description:`Notes to place on the chart, each at a data point.`,table:{category:`Settings`,type:{summary:`DateNote[]`,detail:`export interface DateNote {
  date: string;
  series?: string;
  text: string;
}`},defaultValue:{summary:`[]`}}},area:{control:`boolean`,name:`area`,description:`Fills the area under the line.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},dateLabel:{control:`text`,name:`dateLabel`,description:'The name of the date column in the table of the data. Without it, the text `date` of the language of the page: "Date" in English.',table:{category:`Settings`,type:{summary:`string`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideLegend:{control:`boolean`,name:`hideLegend`,description:`Leaves out the legend.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The highest value of the value axis.`,table:{category:`Settings`,type:{summary:`number`}}},min:{control:`number`,name:`min`,description:`The lowest value of the value axis.`,table:{category:`Settings`,type:{summary:`number`}}},reference:{control:`object`,name:`reference`,description:`One reference line, with a value and a label, such as a budget limit.`,table:{category:`Settings`,type:{summary:`ChartReference | null`,detail:`export interface ChartReference {
  value: number;
  label: string;
  variant?: 'target' | 'threshold' | 'today';
}`}}},references:{control:`object`,name:`references`,description:`Reference lines to draw across the chart, each with a value and a label.`,table:{category:`Settings`,type:{summary:`ChartReference[]`,detail:`export interface ChartReference {
  value: number;
  label: string;
  variant?: 'target' | 'threshold' | 'today';
}`},defaultValue:{summary:`[]`}}},series:{control:`object`,name:`series`,description:`The series to draw, each with its name and values.`,table:{category:`Settings`,type:{summary:`LineSeries[]`,detail:`export interface LineSeries {
  key: string;
  label: string;
  slot?: number;
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-stacked-area-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a date becomes the active reading, by pointer or keyboard. detail: { index, date, values }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; date: string | undefined; values: Readonly<Record<string, number | null | undefined>> | undefined; }`}}},"cf-stacked-area-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A chart that shows how parts of a total change over time. Each series is a band stacked on the one before it, the first series at the bottom. `series` is \\[{ key, label, slot? }]. `data` is \\[{ date: '2026-10-01', values: { \\[key]: number } }], in date order. A missing value counts as 0.\n\n`<cf-stacked-area-chart>`"}},confection:{guidance:`## When to use

- Show how daily spend splits across services, and how the total moves.
- Show how sessions split by device over a month.
- Show a total over time with the make-up of the total, with up to 5 parts, for a measure that is continuous.

## When not to use

- The reader compares the paths of the parts with each other: use [\`multi-series-line-chart\`](?path=/docs/components-data-visualization-multi-series-line-chart--docs), because every band but the first sits on a moving baseline.
- The measure is counted per period, such as findings per month: use [\`stacked-column-chart\`](?path=/docs/components-data-visualization-stacked-column-chart--docs).
- There is 1 part: use [\`area-chart\`](?path=/docs/components-data-visualization-area-chart--docs).
- There are more than 5 parts: group the smallest as "Other", or use [\`data-table\`](?path=/docs/components-data-display-data-table--docs).
- The values can be negative: use [\`grouped-bar-chart\`](?path=/docs/components-data-visualization-grouped-bar-chart--docs).

## Content rules

1. Name the chart for what it measures and for which period: "Daily service spend by service, October 2026".
2. Name each part with a noun: "Compute", "Storage". Keep part names under 16 characters.
3. Limit the chart to 5 parts. Group the smallest into "Other" and put "Other" last.
4. Write the summary as one sentence that states the finding.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each row.
- 1.4.1 Use of color: the values are written as text (tooltip, reading, and table), and every part is named in text in the legend. Bands are told apart by their order and by the line along each top edge.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1. They use text tokens, never a series color.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and text keeps its size.
- 1.4.11 Non-text contrast: marks meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip, and it stays until the pointer leaves or focus moves. The tooltip repeats values that the arrow-key reading and the data table also give, and it does not take the pointer.
- 2.1.1 Keyboard: every value is reachable with the arrow keys, and the data table opens with Enter or Space.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- [\`area-chart\`](?path=/docs/components-data-visualization-area-chart--docs): one series filled from zero.
- [\`stacked-column-chart\`](?path=/docs/components-data-visualization-stacked-column-chart--docs): the same parts as columns, for measures counted per period.
- [\`multi-series-line-chart\`](?path=/docs/components-data-visualization-multi-series-line-chart--docs): the paths of the parts on one scale.
- [\`legend\`](?path=/docs/components-data-display-legend--docs): names the parts.
- \`chart-axis, chart-tooltip, chart-data-table\`: the parts every chart shares.`,components:{"cf-stacked-area-chart":{attributes:{area:`area`,dateLabel:`date-label`,format:`format`,hideLegend:`hide-legend`,hideTable:`hide-table`,label:`label`,max:`max`,min:`min`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`},defaults:{annotations:[],area:!1,data:[],format:`number`,hideLegend:!1,hideTable:!1,label:``,references:[],series:[],size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},eh={name:`Daily spend by service`,args:{annotations:[],area:!1,data:[{date:`2026-10-01`,values:{compute:980,analytics:345,storage:345,network:188}},{date:`2026-10-02`,values:{compute:1025,analytics:374,storage:326,network:203}},{date:`2026-10-03`,values:{compute:972,analytics:392,storage:354,network:182}},{date:`2026-10-04`,values:{compute:1062,analytics:366,storage:343,network:194}},{date:`2026-10-05`,values:{compute:1022,analytics:383,storage:365,network:201}},{date:`2026-10-06`,values:{compute:968,analytics:385,storage:340,network:185}},{date:`2026-10-07`,values:{compute:1051,analytics:409,storage:358,network:192}},{date:`2026-10-08`,values:{compute:1021,analytics:384,storage:369,network:190}},{date:`2026-10-09`,values:{compute:1088,analytics:431,storage:350,network:200}},{date:`2026-10-10`,values:{compute:1012,analytics:412,storage:360,network:185}},{date:`2026-10-11`,values:{compute:1067,analytics:387,storage:360,network:205}},{date:`2026-10-12`,values:{compute:1101,analytics:430,storage:375,network:194}},{date:`2026-10-13`,values:{compute:1045,analytics:416,storage:357,network:178}},{date:`2026-10-14`,values:{compute:1077,analytics:451,storage:386,network:197}},{date:`2026-10-15`,values:{compute:1078,analytics:415,storage:373,network:188}},{date:`2026-10-16`,values:{compute:1123,analytics:444,storage:354,network:203}},{date:`2026-10-17`,values:{compute:1070,analytics:462,storage:382,network:182}},{date:`2026-10-18`,values:{compute:1160,analytics:436,storage:371,network:194}},{date:`2026-10-19`,values:{compute:1120,analytics:453,storage:393,network:201}},{date:`2026-10-20`,values:{compute:1066,analytics:455,storage:368,network:185}},{date:`2026-10-21`,values:{compute:1149,analytics:479,storage:386,network:192}},{date:`2026-10-22`,values:{compute:1119,analytics:454,storage:397,network:190}},{date:`2026-10-23`,values:{compute:1186,analytics:501,storage:378,network:200}},{date:`2026-10-24`,values:{compute:1110,analytics:482,storage:388,network:185}},{date:`2026-10-25`,values:{compute:1165,analytics:457,storage:388,network:205}},{date:`2026-10-26`,values:{compute:1199,analytics:500,storage:403,network:194}},{date:`2026-10-27`,values:{compute:1143,analytics:486,storage:385,network:178}},{date:`2026-10-28`,values:{compute:1175,analytics:521,storage:414,network:197}},{date:`2026-10-29`,values:{compute:1176,analytics:485,storage:401,network:188}},{date:`2026-10-30`,values:{compute:1221,analytics:514,storage:382,network:203}}],format:`currency`,hideLegend:!1,hideTable:!1,label:`Daily spend by service, October 2026`,references:[],series:[{key:`compute`,label:`Compute`},{key:`analytics`,label:`Analytics`},{key:`storage`,label:`Storage`},{key:`network`,label:`Networking`}],size:`md`,skeletonActive:!1,summary:`Compute is the largest service every day and total spend rises through October.`,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-stacked-area-chart`}}},th={name:`Sessions by device, small`,args:{annotations:[{date:`2026-10-24`,text:`Weekend`}],area:!1,data:[{date:`2026-10-17`,values:{desktop:1600,phone:1144,tablet:438}},{date:`2026-10-18`,values:{desktop:1904,phone:956,tablet:364}},{date:`2026-10-19`,values:{desktop:3124,phone:1312,tablet:484}},{date:`2026-10-20`,values:{desktop:3788,phone:1616,tablet:318}},{date:`2026-10-21`,values:{desktop:3412,phone:1468,tablet:414}},{date:`2026-10-22`,values:{desktop:2924,phone:1708,tablet:468}},{date:`2026-10-23`,values:{desktop:3532,phone:1376,tablet:342}},{date:`2026-10-24`,values:{desktop:1536,phone:968,tablet:392}},{date:`2026-10-25`,values:{desktop:2016,phone:1076,tablet:380}},{date:`2026-10-26`,values:{desktop:3052,phone:1424,tablet:456}},{date:`2026-10-27`,values:{desktop:3436,phone:1524,tablet:336}},{date:`2026-10-28`,values:{desktop:3652,phone:1500,tablet:502}},{date:`2026-10-29`,values:{desktop:3148,phone:1652,tablet:408}},{date:`2026-10-30`,values:{desktop:3348,phone:1412,tablet:286}}],format:`number`,hideLegend:!1,hideTable:!1,label:`Signed-in sessions by device, last 14 days`,references:[],series:[{key:`desktop`,label:`Desktop`},{key:`phone`,label:`Phone`},{key:`tablet`,label:`Tablet`}],size:`sm`,skeletonActive:!1,summary:`Sessions drop on weekends, most of all on desktop.`,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-stacked-area-chart`}}},nh={name:`With a missing value, large`,args:{annotations:[],area:!1,data:[{date:`2026-10-01`,values:{compute:1e3,analytics:380,storage:340}},{date:`2026-10-02`,values:{compute:1012,analytics:386,storage:342}},{date:`2026-10-03`,values:{compute:1024,analytics:392,storage:344}},{date:`2026-10-04`,values:{compute:1036,analytics:398,storage:346}},{date:`2026-10-05`,values:{compute:1048,analytics:404,storage:348}},{date:`2026-10-06`,values:{compute:1060,analytics:null,storage:350}},{date:`2026-10-07`,values:{compute:1072,analytics:416,storage:352}},{date:`2026-10-08`,values:{compute:1084,analytics:422,storage:354}},{date:`2026-10-09`,values:{compute:1096,analytics:428,storage:356}},{date:`2026-10-10`,values:{compute:1108,analytics:434,storage:358}},{date:`2026-10-11`,values:{compute:1120,analytics:440,storage:360}},{date:`2026-10-12`,values:{compute:1132,analytics:446,storage:362}}],format:`currency`,hideLegend:!1,hideTable:!1,label:`Daily spend by service, October 2026`,references:[],series:[{key:`compute`,label:`Compute`},{key:`analytics`,label:`Analytics`},{key:`storage`,label:`Storage`}],size:`lg`,skeletonActive:!1,summary:`Analytics has no value on October 6.`,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-stacked-area-chart`}}},rh=[`Sample1`,`Sample2`,`Sample3`],eh.parameters={...eh.parameters,docs:{...eh.parameters?.docs,source:{originalSource:`{
  "name": "Daily spend by service",
  "args": {
    "annotations": [],
    "area": false,
    "data": [
      {
        "date": "2026-10-01",
        "values": {
          "compute": 980,
          "analytics": 345,
          "storage": 345,
          "network": 188
        }
      },
      {
        "date": "2026-10-02",
        "values": {
          "compute": 1025,
          "analytics": 374,
          "storage": 326,
          "network": 203
        }
      },
      {
        "date": "2026-10-03",
        "values": {
          "compute": 972,
          "analytics": 392,
          "storage": 354,
          "network": 182
        }
      },
      {
        "date": "2026-10-04",
        "values": {
          "compute": 1062,
          "analytics": 366,
          "storage": 343,
          "network": 194
        }
      },
      {
        "date": "2026-10-05",
        "values": {
          "compute": 1022,
          "analytics": 383,
          "storage": 365,
          "network": 201
        }
      },
      {
        "date": "2026-10-06",
        "values": {
          "compute": 968,
          "analytics": 385,
          "storage": 340,
          "network": 185
        }
      },
      {
        "date": "2026-10-07",
        "values": {
          "compute": 1051,
          "analytics": 409,
          "storage": 358,
          "network": 192
        }
      },
      {
        "date": "2026-10-08",
        "values": {
          "compute": 1021,
          "analytics": 384,
          "storage": 369,
          "network": 190
        }
      },
      {
        "date": "2026-10-09",
        "values": {
          "compute": 1088,
          "analytics": 431,
          "storage": 350,
          "network": 200
        }
      },
      {
        "date": "2026-10-10",
        "values": {
          "compute": 1012,
          "analytics": 412,
          "storage": 360,
          "network": 185
        }
      },
      {
        "date": "2026-10-11",
        "values": {
          "compute": 1067,
          "analytics": 387,
          "storage": 360,
          "network": 205
        }
      },
      {
        "date": "2026-10-12",
        "values": {
          "compute": 1101,
          "analytics": 430,
          "storage": 375,
          "network": 194
        }
      },
      {
        "date": "2026-10-13",
        "values": {
          "compute": 1045,
          "analytics": 416,
          "storage": 357,
          "network": 178
        }
      },
      {
        "date": "2026-10-14",
        "values": {
          "compute": 1077,
          "analytics": 451,
          "storage": 386,
          "network": 197
        }
      },
      {
        "date": "2026-10-15",
        "values": {
          "compute": 1078,
          "analytics": 415,
          "storage": 373,
          "network": 188
        }
      },
      {
        "date": "2026-10-16",
        "values": {
          "compute": 1123,
          "analytics": 444,
          "storage": 354,
          "network": 203
        }
      },
      {
        "date": "2026-10-17",
        "values": {
          "compute": 1070,
          "analytics": 462,
          "storage": 382,
          "network": 182
        }
      },
      {
        "date": "2026-10-18",
        "values": {
          "compute": 1160,
          "analytics": 436,
          "storage": 371,
          "network": 194
        }
      },
      {
        "date": "2026-10-19",
        "values": {
          "compute": 1120,
          "analytics": 453,
          "storage": 393,
          "network": 201
        }
      },
      {
        "date": "2026-10-20",
        "values": {
          "compute": 1066,
          "analytics": 455,
          "storage": 368,
          "network": 185
        }
      },
      {
        "date": "2026-10-21",
        "values": {
          "compute": 1149,
          "analytics": 479,
          "storage": 386,
          "network": 192
        }
      },
      {
        "date": "2026-10-22",
        "values": {
          "compute": 1119,
          "analytics": 454,
          "storage": 397,
          "network": 190
        }
      },
      {
        "date": "2026-10-23",
        "values": {
          "compute": 1186,
          "analytics": 501,
          "storage": 378,
          "network": 200
        }
      },
      {
        "date": "2026-10-24",
        "values": {
          "compute": 1110,
          "analytics": 482,
          "storage": 388,
          "network": 185
        }
      },
      {
        "date": "2026-10-25",
        "values": {
          "compute": 1165,
          "analytics": 457,
          "storage": 388,
          "network": 205
        }
      },
      {
        "date": "2026-10-26",
        "values": {
          "compute": 1199,
          "analytics": 500,
          "storage": 403,
          "network": 194
        }
      },
      {
        "date": "2026-10-27",
        "values": {
          "compute": 1143,
          "analytics": 486,
          "storage": 385,
          "network": 178
        }
      },
      {
        "date": "2026-10-28",
        "values": {
          "compute": 1175,
          "analytics": 521,
          "storage": 414,
          "network": 197
        }
      },
      {
        "date": "2026-10-29",
        "values": {
          "compute": 1176,
          "analytics": 485,
          "storage": 401,
          "network": 188
        }
      },
      {
        "date": "2026-10-30",
        "values": {
          "compute": 1221,
          "analytics": 514,
          "storage": 382,
          "network": 203
        }
      }
    ],
    "format": "currency",
    "hideLegend": false,
    "hideTable": false,
    "label": "Daily spend by service, October 2026",
    "references": [],
    "series": [
      {
        "key": "compute",
        "label": "Compute"
      },
      {
        "key": "analytics",
        "label": "Analytics"
      },
      {
        "key": "storage",
        "label": "Storage"
      },
      {
        "key": "network",
        "label": "Networking"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "summary": "Compute is the largest service every day and total spend rises through October.",
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-stacked-area-chart"
    }
  }
}`,...eh.parameters?.docs?.source}}},th.parameters={...th.parameters,docs:{...th.parameters?.docs,source:{originalSource:`{
  "name": "Sessions by device, small",
  "args": {
    "annotations": [
      {
        "date": "2026-10-24",
        "text": "Weekend"
      }
    ],
    "area": false,
    "data": [
      {
        "date": "2026-10-17",
        "values": {
          "desktop": 1600,
          "phone": 1144,
          "tablet": 438
        }
      },
      {
        "date": "2026-10-18",
        "values": {
          "desktop": 1904,
          "phone": 956,
          "tablet": 364
        }
      },
      {
        "date": "2026-10-19",
        "values": {
          "desktop": 3124,
          "phone": 1312,
          "tablet": 484
        }
      },
      {
        "date": "2026-10-20",
        "values": {
          "desktop": 3788,
          "phone": 1616,
          "tablet": 318
        }
      },
      {
        "date": "2026-10-21",
        "values": {
          "desktop": 3412,
          "phone": 1468,
          "tablet": 414
        }
      },
      {
        "date": "2026-10-22",
        "values": {
          "desktop": 2924,
          "phone": 1708,
          "tablet": 468
        }
      },
      {
        "date": "2026-10-23",
        "values": {
          "desktop": 3532,
          "phone": 1376,
          "tablet": 342
        }
      },
      {
        "date": "2026-10-24",
        "values": {
          "desktop": 1536,
          "phone": 968,
          "tablet": 392
        }
      },
      {
        "date": "2026-10-25",
        "values": {
          "desktop": 2016,
          "phone": 1076,
          "tablet": 380
        }
      },
      {
        "date": "2026-10-26",
        "values": {
          "desktop": 3052,
          "phone": 1424,
          "tablet": 456
        }
      },
      {
        "date": "2026-10-27",
        "values": {
          "desktop": 3436,
          "phone": 1524,
          "tablet": 336
        }
      },
      {
        "date": "2026-10-28",
        "values": {
          "desktop": 3652,
          "phone": 1500,
          "tablet": 502
        }
      },
      {
        "date": "2026-10-29",
        "values": {
          "desktop": 3148,
          "phone": 1652,
          "tablet": 408
        }
      },
      {
        "date": "2026-10-30",
        "values": {
          "desktop": 3348,
          "phone": 1412,
          "tablet": 286
        }
      }
    ],
    "format": "number",
    "hideLegend": false,
    "hideTable": false,
    "label": "Signed-in sessions by device, last 14 days",
    "references": [],
    "series": [
      {
        "key": "desktop",
        "label": "Desktop"
      },
      {
        "key": "phone",
        "label": "Phone"
      },
      {
        "key": "tablet",
        "label": "Tablet"
      }
    ],
    "size": "sm",
    "skeletonActive": false,
    "summary": "Sessions drop on weekends, most of all on desktop.",
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-stacked-area-chart"
    }
  }
}`,...th.parameters?.docs?.source}}},nh.parameters={...nh.parameters,docs:{...nh.parameters?.docs,source:{originalSource:`{
  "name": "With a missing value, large",
  "args": {
    "annotations": [],
    "area": false,
    "data": [
      {
        "date": "2026-10-01",
        "values": {
          "compute": 1000,
          "analytics": 380,
          "storage": 340
        }
      },
      {
        "date": "2026-10-02",
        "values": {
          "compute": 1012,
          "analytics": 386,
          "storage": 342
        }
      },
      {
        "date": "2026-10-03",
        "values": {
          "compute": 1024,
          "analytics": 392,
          "storage": 344
        }
      },
      {
        "date": "2026-10-04",
        "values": {
          "compute": 1036,
          "analytics": 398,
          "storage": 346
        }
      },
      {
        "date": "2026-10-05",
        "values": {
          "compute": 1048,
          "analytics": 404,
          "storage": 348
        }
      },
      {
        "date": "2026-10-06",
        "values": {
          "compute": 1060,
          "analytics": null,
          "storage": 350
        }
      },
      {
        "date": "2026-10-07",
        "values": {
          "compute": 1072,
          "analytics": 416,
          "storage": 352
        }
      },
      {
        "date": "2026-10-08",
        "values": {
          "compute": 1084,
          "analytics": 422,
          "storage": 354
        }
      },
      {
        "date": "2026-10-09",
        "values": {
          "compute": 1096,
          "analytics": 428,
          "storage": 356
        }
      },
      {
        "date": "2026-10-10",
        "values": {
          "compute": 1108,
          "analytics": 434,
          "storage": 358
        }
      },
      {
        "date": "2026-10-11",
        "values": {
          "compute": 1120,
          "analytics": 440,
          "storage": 360
        }
      },
      {
        "date": "2026-10-12",
        "values": {
          "compute": 1132,
          "analytics": 446,
          "storage": 362
        }
      }
    ],
    "format": "currency",
    "hideLegend": false,
    "hideTable": false,
    "label": "Daily spend by service, October 2026",
    "references": [],
    "series": [
      {
        "key": "compute",
        "label": "Compute"
      },
      {
        "key": "analytics",
        "label": "Analytics"
      },
      {
        "key": "storage",
        "label": "Storage"
      }
    ],
    "size": "lg",
    "skeletonActive": false,
    "summary": "Analytics has no value on October 6.",
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-stacked-area-chart"
    }
  }
}`,...nh.parameters?.docs?.source}}}})))()}var ah=t({Sample1:()=>sh,Sample2:()=>ch,Sample3:()=>lh,__namedExportsOrder:()=>uh,default:()=>oh}),oh,sh,ch,lh,uh;function dh(){return(dh=e((()=>{n(),oh={render:r,title:`Components/Data visualization/Stacked bar chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the category column in the table of the data. Without it, the text `category` of the language of the page: "Category" in English.',table:{category:`Settings`,type:{summary:`string`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},series:{control:`object`,name:`series`,description:`The series to draw, each with its name and values.`,table:{category:`Settings`,type:{summary:`StackSeries[]`,detail:`export interface StackSeries {
  key: string;
  label: string;
  color?: number | string;
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},sort:{control:`select`,options:[`total`,`none`],name:`sort`,description:`The order of the bars: total (largest first) or none (the order of the data).`,table:{category:`Settings`,type:{summary:`'total' | 'none'`},defaultValue:{summary:`"total"`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-stacked-bar-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value, values }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; label: string | undefined; value: number | null | undefined; values: Record<string, number | null | undefined>; }`}}},"cf-stacked-bar-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:`A chart that compares totals across categories as horizontal bars split into labeled parts.

\`<cf-stacked-bar-chart>\``}},confection:{guidance:`## When to use

- Show how each account's spend splits across services, such as compute, storage, networking, and BigQuery.
- Compare totals and the make-up of each total at the same time, with up to 5 parts.
- Show categories with long names. The names read in full at the left.
- Compare several wholes on one shared axis.

## When not to use

- The reader compares the parts with each other and not the totals: use [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs) for each part.
- There is one whole: use [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs) to rank the parts, or [\`donut-chart\`](?path=/docs/components-data-visualization-donut-chart--docs) for up to 6 parts.
- There are more than 6 parts in a bar: group the smallest as "Other", or use [\`data-table\`](?path=/docs/components-data-display-data-table--docs).
- The categories are dates: use [\`stacked-column-chart\`](?path=/docs/components-data-visualization-stacked-column-chart--docs).
- The parts are side by side and not one on top of another: use [\`grouped-bar-chart\`](?path=/docs/components-data-visualization-grouped-bar-chart--docs).

## Content rules

1. Name the chart for what it measures and for which period: "Service spend by account and service, October 2026".
2. Name each part with a noun: "Compute", "Storage". Keep part names under 16 characters.
3. Limit a bar to 5 parts. Group the smallest into "Other" and put "Other" last.
4. Write the summary as one sentence that states the finding.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: the values are written as text (tooltip, reading, and table), and every series is named in text.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1. They use text tokens, never a series color.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and text keeps its size.
- 1.4.11 Non-text contrast: marks meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip, and it stays until the pointer leaves or focus moves. The tooltip repeats values that the arrow-key reading and the data table also give, and it does not take the pointer.
- 2.1.1 Keyboard: every value is reachable with the arrow keys, and the data table opens with Enter or Space.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.
- Text inside a block is white, or dark on the gold slot, and meets 4.5:1 against the block. A block with no room for its text has no label.

## Related items

- [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs): the same layout with one value for each bar.
- [\`stacked-column-chart\`](?path=/docs/components-data-visualization-stacked-column-chart--docs): parts stacked over dates.
- [\`legend\`](?path=/docs/components-data-display-legend--docs): names the parts.
- [\`donut-chart\`](?path=/docs/components-data-visualization-donut-chart--docs): the split of one whole.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs): the parts every chart shares.`,components:{"cf-stacked-bar-chart":{attributes:{categoryLabel:`category-label`,format:`format`,hideTable:`hide-table`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,sort:`sort`,summary:`summary`,unit:`unit`},defaults:{data:[],format:`number`,hideTable:!1,label:``,series:[],size:`md`,skeletonActive:!1,sort:`total`,summary:``,unit:``}}},events:[`cf-point-focus`]}}},sh={name:`Spend by service, largest first`,args:{data:[{label:`Storefront`,values:{compute:22400,storage:8100,networking:3900,analytics:19800,other:4080}},{label:`Billing`,values:{compute:17300,storage:6400,networking:2800,analytics:14100,other:2890}},{label:`Records team`,values:{compute:31200,storage:9800,networking:4100,analytics:24600,other:4210}},{label:`Booking`,values:{compute:11900,storage:5200,networking:1900,analytics:8300,other:2590}},{label:`Platform`,values:{compute:9800,storage:4300,networking:2600,analytics:5400,other:1910}}],format:`currency`,hideTable:!1,label:`Spend by team and service, October 2026`,series:[{key:`compute`,label:`Compute`},{key:`storage`,label:`Storage`},{key:`networking`,label:`Networking`},{key:`analytics`,label:`Analytics`},{key:`other`,label:`Other`}],size:`md`,skeletonActive:!1,sort:`total`,summary:`Records team spent the most, $73,910 of $229,580.`,unit:``,categoryLabel:`Team`,innerHTML:``},parameters:{confection:{tag:`cf-stacked-bar-chart`}}},ch={name:`Compute and storage, data order, small`,args:{data:[{label:`Storefront`,values:{compute:22400,storage:8100}},{label:`Billing`,values:{compute:17300,storage:6400}},{label:`Records team`,values:{compute:31200,storage:9800}},{label:`Booking`,values:{compute:11900,storage:5200}},{label:`Platform`,values:{compute:9800,storage:4300}}],format:`currency`,hideTable:!1,label:`Compute and storage spend by team, October 2026`,series:[{key:`compute`,label:`Compute`},{key:`storage`,label:`Storage`}],size:`sm`,skeletonActive:!1,sort:`none`,summary:`Compute is the larger part of the two for every team.`,unit:``,categoryLabel:`Team`,innerHTML:``},parameters:{confection:{tag:`cf-stacked-bar-chart`}}},lh={name:`Spend by service, large`,args:{data:[{label:`Storefront`,values:{compute:22400,storage:8100,networking:3900,analytics:19800,other:4080}},{label:`Billing`,values:{compute:17300,storage:6400,networking:2800,analytics:14100,other:2890}},{label:`Records team`,values:{compute:31200,storage:9800,networking:4100,analytics:24600,other:4210}},{label:`Booking`,values:{compute:11900,storage:5200,networking:1900,analytics:8300,other:2590}},{label:`Platform`,values:{compute:9800,storage:4300,networking:2600,analytics:5400,other:1910}}],format:`currency`,hideTable:!1,label:`Spend by team and service, October 2026`,series:[{key:`compute`,label:`Compute`},{key:`storage`,label:`Storage`},{key:`networking`,label:`Networking`},{key:`analytics`,label:`Analytics`}],size:`lg`,skeletonActive:!1,sort:`total`,summary:`Analytics is the second largest service for most teams.`,unit:``,categoryLabel:`Team`,innerHTML:``},parameters:{confection:{tag:`cf-stacked-bar-chart`}}},uh=[`Sample1`,`Sample2`,`Sample3`],sh.parameters={...sh.parameters,docs:{...sh.parameters?.docs,source:{originalSource:`{
  "name": "Spend by service, largest first",
  "args": {
    "data": [
      {
        "label": "Storefront",
        "values": {
          "compute": 22400,
          "storage": 8100,
          "networking": 3900,
          "analytics": 19800,
          "other": 4080
        }
      },
      {
        "label": "Billing",
        "values": {
          "compute": 17300,
          "storage": 6400,
          "networking": 2800,
          "analytics": 14100,
          "other": 2890
        }
      },
      {
        "label": "Records team",
        "values": {
          "compute": 31200,
          "storage": 9800,
          "networking": 4100,
          "analytics": 24600,
          "other": 4210
        }
      },
      {
        "label": "Booking",
        "values": {
          "compute": 11900,
          "storage": 5200,
          "networking": 1900,
          "analytics": 8300,
          "other": 2590
        }
      },
      {
        "label": "Platform",
        "values": {
          "compute": 9800,
          "storage": 4300,
          "networking": 2600,
          "analytics": 5400,
          "other": 1910
        }
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Spend by team and service, October 2026",
    "series": [
      {
        "key": "compute",
        "label": "Compute"
      },
      {
        "key": "storage",
        "label": "Storage"
      },
      {
        "key": "networking",
        "label": "Networking"
      },
      {
        "key": "analytics",
        "label": "Analytics"
      },
      {
        "key": "other",
        "label": "Other"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "sort": "total",
    "summary": "Records team spent the most, $73,910 of $229,580.",
    "unit": "",
    "categoryLabel": "Team",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-stacked-bar-chart"
    }
  }
}`,...sh.parameters?.docs?.source}}},ch.parameters={...ch.parameters,docs:{...ch.parameters?.docs,source:{originalSource:`{
  "name": "Compute and storage, data order, small",
  "args": {
    "data": [
      {
        "label": "Storefront",
        "values": {
          "compute": 22400,
          "storage": 8100
        }
      },
      {
        "label": "Billing",
        "values": {
          "compute": 17300,
          "storage": 6400
        }
      },
      {
        "label": "Records team",
        "values": {
          "compute": 31200,
          "storage": 9800
        }
      },
      {
        "label": "Booking",
        "values": {
          "compute": 11900,
          "storage": 5200
        }
      },
      {
        "label": "Platform",
        "values": {
          "compute": 9800,
          "storage": 4300
        }
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Compute and storage spend by team, October 2026",
    "series": [
      {
        "key": "compute",
        "label": "Compute"
      },
      {
        "key": "storage",
        "label": "Storage"
      }
    ],
    "size": "sm",
    "skeletonActive": false,
    "sort": "none",
    "summary": "Compute is the larger part of the two for every team.",
    "unit": "",
    "categoryLabel": "Team",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-stacked-bar-chart"
    }
  }
}`,...ch.parameters?.docs?.source}}},lh.parameters={...lh.parameters,docs:{...lh.parameters?.docs,source:{originalSource:`{
  "name": "Spend by service, large",
  "args": {
    "data": [
      {
        "label": "Storefront",
        "values": {
          "compute": 22400,
          "storage": 8100,
          "networking": 3900,
          "analytics": 19800,
          "other": 4080
        }
      },
      {
        "label": "Billing",
        "values": {
          "compute": 17300,
          "storage": 6400,
          "networking": 2800,
          "analytics": 14100,
          "other": 2890
        }
      },
      {
        "label": "Records team",
        "values": {
          "compute": 31200,
          "storage": 9800,
          "networking": 4100,
          "analytics": 24600,
          "other": 4210
        }
      },
      {
        "label": "Booking",
        "values": {
          "compute": 11900,
          "storage": 5200,
          "networking": 1900,
          "analytics": 8300,
          "other": 2590
        }
      },
      {
        "label": "Platform",
        "values": {
          "compute": 9800,
          "storage": 4300,
          "networking": 2600,
          "analytics": 5400,
          "other": 1910
        }
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Spend by team and service, October 2026",
    "series": [
      {
        "key": "compute",
        "label": "Compute"
      },
      {
        "key": "storage",
        "label": "Storage"
      },
      {
        "key": "networking",
        "label": "Networking"
      },
      {
        "key": "analytics",
        "label": "Analytics"
      }
    ],
    "size": "lg",
    "skeletonActive": false,
    "sort": "total",
    "summary": "Analytics is the second largest service for most teams.",
    "unit": "",
    "categoryLabel": "Team",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-stacked-bar-chart"
    }
  }
}`,...lh.parameters?.docs?.source}}}})))()}var fh=t({Sample1:()=>mh,Sample2:()=>hh,Sample3:()=>gh,__namedExportsOrder:()=>_h,default:()=>ph}),ph,mh,hh,gh,_h;function eg(){return(eg=e((()=>{n(),ph={render:r,title:`Components/Data visualization/Stacked column chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the category column in the table of the data. Without it, the text `category` of the language of the page: "Category" in English.',table:{category:`Settings`,type:{summary:`string`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},series:{control:`object`,name:`series`,description:`The series to draw, each with its name and values.`,table:{category:`Settings`,type:{summary:`StackSeries[]`,detail:`export interface StackSeries {
  key: string;
  label: string;
  color?: number | string;
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},sort:{control:`select`,options:[`total`,`none`],name:`sort`,description:`The order of the columns: total (largest first) or none (the order of the data).`,table:{category:`Settings`,type:{summary:`'total' | 'none'`},defaultValue:{summary:`"none"`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-stacked-column-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value, values }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; label: string | undefined; value: number | null | undefined; values: Record<string, number | null | undefined>; }`}}},"cf-stacked-column-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A chart that shows the total for each date or period as a vertical column that splits into labeled parts. `series` is \\[{ key, label, color? }]. `data` is \\[{ label, values: { \\[key]: number } }], in the order to show.\n\n`<cf-stacked-column-chart>`"}},confection:{guidance:`## When to use

- Show how daily or monthly spend splits across services, such as compute, storage, networking, and BigQuery.
- Show how the open findings of each month split by severity.
- Show a total over time and the make-up of each total, with up to 5 parts.

## When not to use

- The reader compares the parts with each other and not the totals: use [\`grouped-bar-chart\`](?path=/docs/components-data-visualization-grouped-bar-chart--docs), or [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs) for a trend of each part.
- The reader needs the shape of the trend more than each total: use [\`stacked-area-chart\`](?path=/docs/components-data-visualization-stacked-area-chart--docs) for a continuous measure.
- The categories are not dates or periods, or the names are long: use [\`stacked-bar-chart\`](?path=/docs/components-data-visualization-stacked-bar-chart--docs).
- There is 1 part: use [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs).
- There are more than 6 parts in a column: group the smallest as "Other", or use [\`data-table\`](?path=/docs/components-data-display-data-table--docs).

## Content rules

1. Name the chart for what it measures and for which period: "Daily service spend by service, October 2026".
2. Name each part with a noun: "Compute", "Storage". Keep part names under 16 characters.
3. Limit a column to 5 parts. Group the smallest into "Other" and put "Other" last.
4. Write the summary as one sentence that states the finding.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each row.
- 1.4.1 Use of color: the values are written as text (tooltip, reading, and table), and every part is named in text in the legend.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1. They use text tokens, never a series color.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and text keeps its size.
- 1.4.11 Non-text contrast: marks meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip, and it stays until the pointer leaves or focus moves. The tooltip repeats values that the arrow-key reading and the data table also give, and it does not take the pointer.
- 2.1.1 Keyboard: every value is reachable with the arrow keys, and the data table opens with Enter or Space.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- [\`stacked-bar-chart\`](?path=/docs/components-data-visualization-stacked-bar-chart--docs): the same parts as horizontal bars, for categories with names.
- [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs): the same columns with 1 series.
- [\`stacked-area-chart\`](?path=/docs/components-data-visualization-stacked-area-chart--docs): the same parts as continuous bands.
- [\`grouped-bar-chart\`](?path=/docs/components-data-visualization-grouped-bar-chart--docs): the parts side by side.
- [\`legend\`](?path=/docs/components-data-display-legend--docs): names the parts.
- \`chart-axis, chart-tooltip, chart-data-table\`: the parts every chart shares.`,components:{"cf-stacked-column-chart":{attributes:{categoryLabel:`category-label`,format:`format`,hideTable:`hide-table`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,sort:`sort`,summary:`summary`,unit:`unit`},defaults:{data:[],format:`number`,hideTable:!1,label:``,series:[],size:`md`,skeletonActive:!1,sort:`none`,summary:``,unit:``}}},events:[`cf-point-focus`]}}},mh={name:`Daily spend by service`,args:{data:[{label:`2026-10-01`,values:{compute:980,storage:345,network:188,analytics:345}},{label:`2026-10-02`,values:{compute:1025,storage:326,network:203,analytics:374}},{label:`2026-10-03`,values:{compute:972,storage:354,network:182,analytics:392}},{label:`2026-10-04`,values:{compute:1062,storage:343,network:194,analytics:366}},{label:`2026-10-05`,values:{compute:1022,storage:365,network:201,analytics:383}},{label:`2026-10-06`,values:{compute:968,storage:340,network:185,analytics:385}},{label:`2026-10-07`,values:{compute:1051,storage:358,network:192,analytics:409}},{label:`2026-10-08`,values:{compute:1021,storage:369,network:190,analytics:384}},{label:`2026-10-09`,values:{compute:1088,storage:350,network:200,analytics:431}},{label:`2026-10-10`,values:{compute:1012,storage:360,network:185,analytics:412}},{label:`2026-10-11`,values:{compute:1067,storage:360,network:205,analytics:387}},{label:`2026-10-12`,values:{compute:1101,storage:375,network:194,analytics:430}},{label:`2026-10-13`,values:{compute:1045,storage:357,network:178,analytics:416}},{label:`2026-10-14`,values:{compute:1077,storage:386,network:197,analytics:451}}],format:`currency`,hideTable:!1,label:`Daily spend by service, October 2026`,series:[{key:`compute`,label:`Compute`},{key:`storage`,label:`Storage`},{key:`network`,label:`Networking`},{key:`analytics`,label:`Analytics`}],size:`md`,skeletonActive:!1,sort:`none`,summary:`Compute is the largest part of the daily spend.`,unit:``,categoryLabel:`Date`,innerHTML:``},parameters:{confection:{tag:`cf-stacked-column-chart`}}},hh={name:`Findings by severity, large`,args:{data:[{label:`Jan`,values:{critical:9,high:31,medium:58,low:72}},{label:`Feb`,values:{critical:8,high:29,medium:57,low:74}},{label:`Mar`,values:{critical:7,high:27,medium:55,low:73}},{label:`Apr`,values:{critical:6,high:25,medium:53,low:72}},{label:`May`,values:{critical:6,high:22,medium:51,low:71}},{label:`Jun`,values:{critical:5,high:20,medium:49,low:70}},{label:`Jul`,values:{critical:4,high:18,medium:47,low:69}},{label:`Aug`,values:{critical:4,high:16,medium:44,low:68}},{label:`Sep`,values:{critical:3,high:15,medium:42,low:67}}],format:`number`,hideTable:!1,label:`Open findings by month`,series:[{key:`critical`,label:`Critical`,color:`severity-critical`},{key:`high`,label:`High`,color:`severity-high`},{key:`medium`,label:`Medium`,color:`severity-medium`},{key:`low`,label:`Low`,color:`severity-low`}],size:`lg`,skeletonActive:!1,sort:`none`,summary:`Open findings fell every month, from 170 in January to 127 in September.`,unit:``,categoryLabel:`Month`,innerHTML:``},parameters:{confection:{tag:`cf-stacked-column-chart`}}},gh={name:`Tickets by week, largest first, small`,args:{data:[{label:`Aug 31`,values:{opened:42,closed:40}},{label:`Sep 7`,values:{opened:48,closed:42}},{label:`Sep 14`,values:{opened:38,closed:39}},{label:`Sep 21`,values:{opened:51,closed:46}},{label:`Sep 28`,values:{opened:45,closed:44}},{label:`Oct 5`,values:{opened:40,closed:41}},{label:`Oct 12`,values:{opened:47,closed:45}},{label:`Oct 19`,values:{opened:43,closed:43}}],format:`number`,hideTable:!1,label:`Tickets opened and closed, last 8 weeks`,series:[{key:`opened`,label:`Opened`},{key:`closed`,label:`Closed`}],size:`sm`,skeletonActive:!1,sort:`total`,summary:`The team closed nearly as many tickets as were opened each week.`,unit:``,categoryLabel:`Week`,innerHTML:``},parameters:{confection:{tag:`cf-stacked-column-chart`}}},_h=[`Sample1`,`Sample2`,`Sample3`],mh.parameters={...mh.parameters,docs:{...mh.parameters?.docs,source:{originalSource:`{
  "name": "Daily spend by service",
  "args": {
    "data": [
      {
        "label": "2026-10-01",
        "values": {
          "compute": 980,
          "storage": 345,
          "network": 188,
          "analytics": 345
        }
      },
      {
        "label": "2026-10-02",
        "values": {
          "compute": 1025,
          "storage": 326,
          "network": 203,
          "analytics": 374
        }
      },
      {
        "label": "2026-10-03",
        "values": {
          "compute": 972,
          "storage": 354,
          "network": 182,
          "analytics": 392
        }
      },
      {
        "label": "2026-10-04",
        "values": {
          "compute": 1062,
          "storage": 343,
          "network": 194,
          "analytics": 366
        }
      },
      {
        "label": "2026-10-05",
        "values": {
          "compute": 1022,
          "storage": 365,
          "network": 201,
          "analytics": 383
        }
      },
      {
        "label": "2026-10-06",
        "values": {
          "compute": 968,
          "storage": 340,
          "network": 185,
          "analytics": 385
        }
      },
      {
        "label": "2026-10-07",
        "values": {
          "compute": 1051,
          "storage": 358,
          "network": 192,
          "analytics": 409
        }
      },
      {
        "label": "2026-10-08",
        "values": {
          "compute": 1021,
          "storage": 369,
          "network": 190,
          "analytics": 384
        }
      },
      {
        "label": "2026-10-09",
        "values": {
          "compute": 1088,
          "storage": 350,
          "network": 200,
          "analytics": 431
        }
      },
      {
        "label": "2026-10-10",
        "values": {
          "compute": 1012,
          "storage": 360,
          "network": 185,
          "analytics": 412
        }
      },
      {
        "label": "2026-10-11",
        "values": {
          "compute": 1067,
          "storage": 360,
          "network": 205,
          "analytics": 387
        }
      },
      {
        "label": "2026-10-12",
        "values": {
          "compute": 1101,
          "storage": 375,
          "network": 194,
          "analytics": 430
        }
      },
      {
        "label": "2026-10-13",
        "values": {
          "compute": 1045,
          "storage": 357,
          "network": 178,
          "analytics": 416
        }
      },
      {
        "label": "2026-10-14",
        "values": {
          "compute": 1077,
          "storage": 386,
          "network": 197,
          "analytics": 451
        }
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Daily spend by service, October 2026",
    "series": [
      {
        "key": "compute",
        "label": "Compute"
      },
      {
        "key": "storage",
        "label": "Storage"
      },
      {
        "key": "network",
        "label": "Networking"
      },
      {
        "key": "analytics",
        "label": "Analytics"
      }
    ],
    "size": "md",
    "skeletonActive": false,
    "sort": "none",
    "summary": "Compute is the largest part of the daily spend.",
    "unit": "",
    "categoryLabel": "Date",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-stacked-column-chart"
    }
  }
}`,...mh.parameters?.docs?.source}}},hh.parameters={...hh.parameters,docs:{...hh.parameters?.docs,source:{originalSource:`{
  "name": "Findings by severity, large",
  "args": {
    "data": [
      {
        "label": "Jan",
        "values": {
          "critical": 9,
          "high": 31,
          "medium": 58,
          "low": 72
        }
      },
      {
        "label": "Feb",
        "values": {
          "critical": 8,
          "high": 29,
          "medium": 57,
          "low": 74
        }
      },
      {
        "label": "Mar",
        "values": {
          "critical": 7,
          "high": 27,
          "medium": 55,
          "low": 73
        }
      },
      {
        "label": "Apr",
        "values": {
          "critical": 6,
          "high": 25,
          "medium": 53,
          "low": 72
        }
      },
      {
        "label": "May",
        "values": {
          "critical": 6,
          "high": 22,
          "medium": 51,
          "low": 71
        }
      },
      {
        "label": "Jun",
        "values": {
          "critical": 5,
          "high": 20,
          "medium": 49,
          "low": 70
        }
      },
      {
        "label": "Jul",
        "values": {
          "critical": 4,
          "high": 18,
          "medium": 47,
          "low": 69
        }
      },
      {
        "label": "Aug",
        "values": {
          "critical": 4,
          "high": 16,
          "medium": 44,
          "low": 68
        }
      },
      {
        "label": "Sep",
        "values": {
          "critical": 3,
          "high": 15,
          "medium": 42,
          "low": 67
        }
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Open findings by month",
    "series": [
      {
        "key": "critical",
        "label": "Critical",
        "color": "severity-critical"
      },
      {
        "key": "high",
        "label": "High",
        "color": "severity-high"
      },
      {
        "key": "medium",
        "label": "Medium",
        "color": "severity-medium"
      },
      {
        "key": "low",
        "label": "Low",
        "color": "severity-low"
      }
    ],
    "size": "lg",
    "skeletonActive": false,
    "sort": "none",
    "summary": "Open findings fell every month, from 170 in January to 127 in September.",
    "unit": "",
    "categoryLabel": "Month",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-stacked-column-chart"
    }
  }
}`,...hh.parameters?.docs?.source}}},gh.parameters={...gh.parameters,docs:{...gh.parameters?.docs,source:{originalSource:`{
  "name": "Tickets by week, largest first, small",
  "args": {
    "data": [
      {
        "label": "Aug 31",
        "values": {
          "opened": 42,
          "closed": 40
        }
      },
      {
        "label": "Sep 7",
        "values": {
          "opened": 48,
          "closed": 42
        }
      },
      {
        "label": "Sep 14",
        "values": {
          "opened": 38,
          "closed": 39
        }
      },
      {
        "label": "Sep 21",
        "values": {
          "opened": 51,
          "closed": 46
        }
      },
      {
        "label": "Sep 28",
        "values": {
          "opened": 45,
          "closed": 44
        }
      },
      {
        "label": "Oct 5",
        "values": {
          "opened": 40,
          "closed": 41
        }
      },
      {
        "label": "Oct 12",
        "values": {
          "opened": 47,
          "closed": 45
        }
      },
      {
        "label": "Oct 19",
        "values": {
          "opened": 43,
          "closed": 43
        }
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Tickets opened and closed, last 8 weeks",
    "series": [
      {
        "key": "opened",
        "label": "Opened"
      },
      {
        "key": "closed",
        "label": "Closed"
      }
    ],
    "size": "sm",
    "skeletonActive": false,
    "sort": "total",
    "summary": "The team closed nearly as many tickets as were opened each week.",
    "unit": "",
    "categoryLabel": "Week",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-stacked-column-chart"
    }
  }
}`,...gh.parameters?.docs?.source}}}})))()}var tg=t({Sample1:()=>rg,Sample2:()=>ig,Sample3:()=>ag,__namedExportsOrder:()=>og,default:()=>ng}),ng,rg,ig,ag,og;function sg(){return(sg=e((()=>{n(),ng={render:r,title:`Components/Data visualization/Status strip`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},emptyHeading:{control:`text`,name:`emptyHeading`,description:'The heading shown when there is nothing to show. Without it, the text `noStatusHistory` of the language of the page: "No status history yet" in English.',table:{category:`Settings`,type:{summary:`string`}}},emptyText:{control:`text`,name:`emptyText`,description:`The text shown when there is nothing to show.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-status-strip event cf-point-focus":{name:`cf-point-focus`,description:`When a day becomes the active reading, by pointer or keyboard. detail: { index, date, status, note }.`,control:!1,table:{category:`Events`,type:{summary:`RowFocus`}}},"cf-status-strip method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A row of small blocks, one for each day, that shows the status of a service over time, such as 90 days of uptime. `data` is \\[{ date: '2026-08-03', status: 'operational' | 'degraded' | 'outage' | 'nodata', note }], in date order. Status shows as a block height and a color. A narrow container wraps the days into equal rows.\n\n`<cf-status-strip>`"}},confection:{guidance:'## When to use\n\n- Daily uptime of a service on a status page, such as the Cloud Run platform or the login service.\n- Any series of 30 to 120 periods where each period has one of a few statuses.\n\n## When not to use\n\n- A measured value for each day: use [`column-chart`](?path=/docs/components-data-visualization-column-chart--docs) or [`line-chart`](?path=/docs/components-data-visualization-line-chart--docs).\n- The status of the service right now: use [`status-pill`](?path=/docs/components-status-status-pill--docs) or [`status-indicator`](?path=/docs/components-feedback-status-indicator--docs).\n- Parts of a whole: use [`proportion-bar`](?path=/docs/components-data-visualization-proportion-bar--docs).\n- Several services in one chart: use one status strip for each service, each with its own heading.\n\n## Content rules\n\n1. The `label` names the service and the period: "Cloud Run platform, status for the last 90 days".\n2. The `summary` counts the days: "The platform was operational on 86 of 90 days. The only outage was September 8, 2026."\n3. A `note` states what happened and when, with times in UTC: "Regional network fault, 02:10 to 04:25 UTC." Notes for operational days are empty.\n4. Status names are Operational, Degraded, Outage, and No data. Do not rename them in one place only.\n\n## Accessibility\n\n- 1.1.1 Non-text content: the strip is `aria-hidden`. The `summary` states the finding, and the data table holds every day with its status and note.\n- 1.3.1 Info and relationships: the chart is a `figure`. The strip is a labelled group that is described by the summary.\n- 1.4.1 Use of color: block height and the legend text carry the status as well as the color.\n- 1.4.11 Non-text contrast: each status color has at least 3:1 contrast with the surface in both modes.\n- 2.1.1 Keyboard: every day can be read with the arrow keys.\n- 2.4.7 Focus visible: the strip shows the focus ring.\n- 2.5.8 Target size (minimum): the table disclosure is at least 24 px tall. The blocks are not activation targets.\n- 4.1.3 Status messages: the live region announces each reading, such as "September 8, 2026: Outage. Regional network fault, 02:10 to 04:25 UTC."\n- ARIA pattern: None. The strip is a `group` with a name, and the live region announces readings.\n\n## Related items\n\n- [`status-pill`](?path=/docs/components-status-status-pill--docs), [`status-indicator`](?path=/docs/components-feedback-status-indicator--docs): the status right now.\n- [`proportion-bar`](?path=/docs/components-data-visualization-proportion-bar--docs): parts of a whole in one bar.\n- [`chart-empty-state`](?path=/docs/components-data-visualization-chart-empty-state--docs): the display when there is no history.\n- [`chart-axis`](?path=/docs/components-data-visualization-chart-axis--docs), [`chart-tooltip`](?path=/docs/components-data-visualization-chart-tooltip--docs), [`chart-data-table`](?path=/docs/components-data-visualization-chart-data-table--docs), [`legend`](?path=/docs/components-data-display-legend--docs): the parts it reuses.',components:{"cf-status-strip":{attributes:{emptyHeading:`empty-heading`,emptyText:`empty-text`,format:`format`,hideTable:`hide-table`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`},defaults:{data:[],emptyText:``,format:`number`,hideTable:!1,label:``,size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},rg={name:`Platform with one outage`,args:{data:[{date:`2026-08-03`,status:`operational`,note:``},{date:`2026-08-04`,status:`operational`,note:``},{date:`2026-08-05`,status:`operational`,note:``},{date:`2026-08-06`,status:`operational`,note:``},{date:`2026-08-07`,status:`operational`,note:``},{date:`2026-08-08`,status:`operational`,note:``},{date:`2026-08-09`,status:`operational`,note:``},{date:`2026-08-10`,status:`operational`,note:``},{date:`2026-08-11`,status:`operational`,note:``},{date:`2026-08-12`,status:`operational`,note:``},{date:`2026-08-13`,status:`operational`,note:``},{date:`2026-08-14`,status:`operational`,note:``},{date:`2026-08-15`,status:`operational`,note:``},{date:`2026-08-16`,status:`operational`,note:``},{date:`2026-08-17`,status:`operational`,note:``},{date:`2026-08-18`,status:`operational`,note:``},{date:`2026-08-19`,status:`degraded`,note:`Slow starts for new instances, 09:40 to 11:05 UTC.`},{date:`2026-08-20`,status:`operational`,note:``},{date:`2026-08-21`,status:`operational`,note:``},{date:`2026-08-22`,status:`operational`,note:``},{date:`2026-08-23`,status:`operational`,note:``},{date:`2026-08-24`,status:`operational`,note:``},{date:`2026-08-25`,status:`operational`,note:``},{date:`2026-08-26`,status:`operational`,note:``},{date:`2026-08-27`,status:`operational`,note:``},{date:`2026-08-28`,status:`operational`,note:``},{date:`2026-08-29`,status:`operational`,note:``},{date:`2026-08-30`,status:`operational`,note:``},{date:`2026-08-31`,status:`operational`,note:``},{date:`2026-09-01`,status:`operational`,note:``},{date:`2026-09-02`,status:`operational`,note:``},{date:`2026-09-03`,status:`operational`,note:``},{date:`2026-09-04`,status:`operational`,note:``},{date:`2026-09-05`,status:`operational`,note:``},{date:`2026-09-06`,status:`operational`,note:``},{date:`2026-09-07`,status:`operational`,note:``},{date:`2026-09-08`,status:`outage`,note:`Regional network fault, 02:10 to 04:25 UTC.`},{date:`2026-09-09`,status:`degraded`,note:`Residual errors for 2 teams, 13:00 to 13:40 UTC.`},{date:`2026-09-10`,status:`operational`,note:``},{date:`2026-09-11`,status:`operational`,note:``},{date:`2026-09-12`,status:`operational`,note:``},{date:`2026-09-13`,status:`operational`,note:``},{date:`2026-09-14`,status:`operational`,note:``},{date:`2026-09-15`,status:`operational`,note:``},{date:`2026-09-16`,status:`operational`,note:``},{date:`2026-09-17`,status:`operational`,note:``},{date:`2026-09-18`,status:`operational`,note:``},{date:`2026-09-19`,status:`operational`,note:``},{date:`2026-09-20`,status:`operational`,note:``},{date:`2026-09-21`,status:`operational`,note:``},{date:`2026-09-22`,status:`operational`,note:``},{date:`2026-09-23`,status:`operational`,note:``},{date:`2026-09-24`,status:`operational`,note:``},{date:`2026-09-25`,status:`operational`,note:``},{date:`2026-09-26`,status:`operational`,note:``},{date:`2026-09-27`,status:`operational`,note:``},{date:`2026-09-28`,status:`operational`,note:``},{date:`2026-09-29`,status:`operational`,note:``},{date:`2026-09-30`,status:`operational`,note:``},{date:`2026-10-01`,status:`operational`,note:``},{date:`2026-10-02`,status:`operational`,note:``},{date:`2026-10-03`,status:`operational`,note:``},{date:`2026-10-04`,status:`operational`,note:``},{date:`2026-10-05`,status:`operational`,note:``},{date:`2026-10-06`,status:`operational`,note:``},{date:`2026-10-07`,status:`operational`,note:``},{date:`2026-10-08`,status:`operational`,note:``},{date:`2026-10-09`,status:`operational`,note:``},{date:`2026-10-10`,status:`operational`,note:``},{date:`2026-10-11`,status:`operational`,note:``},{date:`2026-10-12`,status:`operational`,note:``},{date:`2026-10-13`,status:`operational`,note:``},{date:`2026-10-14`,status:`degraded`,note:`Elevated error rate, 14:05 to 15:20 UTC.`},{date:`2026-10-15`,status:`operational`,note:``},{date:`2026-10-16`,status:`operational`,note:``},{date:`2026-10-17`,status:`operational`,note:``},{date:`2026-10-18`,status:`operational`,note:``},{date:`2026-10-19`,status:`operational`,note:``},{date:`2026-10-20`,status:`operational`,note:``},{date:`2026-10-21`,status:`operational`,note:``},{date:`2026-10-22`,status:`operational`,note:``},{date:`2026-10-23`,status:`operational`,note:``},{date:`2026-10-24`,status:`operational`,note:``},{date:`2026-10-25`,status:`operational`,note:``},{date:`2026-10-26`,status:`operational`,note:``},{date:`2026-10-27`,status:`operational`,note:``},{date:`2026-10-28`,status:`operational`,note:``},{date:`2026-10-29`,status:`operational`,note:``},{date:`2026-10-30`,status:`operational`,note:``},{date:`2026-10-31`,status:`operational`,note:``}],emptyText:``,format:`number`,hideTable:!1,label:`Application platform, status for the last 90 days`,size:`md`,skeletonActive:!1,summary:`The platform was operational on 86 of 90 days. The only outage was September 8, 2026.`,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-status-strip`}}},ig={name:`Login service with gaps in the data`,args:{data:[{date:`2026-08-03`,status:`nodata`,note:`The health check did not report.`},{date:`2026-08-04`,status:`nodata`,note:`The health check did not report.`},{date:`2026-08-05`,status:`nodata`,note:`The health check did not report.`},{date:`2026-08-06`,status:`operational`,note:``},{date:`2026-08-07`,status:`operational`,note:``},{date:`2026-08-08`,status:`operational`,note:``},{date:`2026-08-09`,status:`operational`,note:``},{date:`2026-08-10`,status:`operational`,note:``},{date:`2026-08-11`,status:`operational`,note:``},{date:`2026-08-12`,status:`operational`,note:``},{date:`2026-08-13`,status:`operational`,note:``},{date:`2026-08-14`,status:`operational`,note:``},{date:`2026-08-15`,status:`operational`,note:``},{date:`2026-08-16`,status:`operational`,note:``},{date:`2026-08-17`,status:`operational`,note:``},{date:`2026-08-18`,status:`operational`,note:``},{date:`2026-08-19`,status:`operational`,note:``},{date:`2026-08-20`,status:`operational`,note:``},{date:`2026-08-21`,status:`operational`,note:``},{date:`2026-08-22`,status:`operational`,note:``},{date:`2026-08-23`,status:`operational`,note:``},{date:`2026-08-24`,status:`operational`,note:``},{date:`2026-08-25`,status:`operational`,note:``},{date:`2026-08-26`,status:`degraded`,note:`Sign-in codes delayed, 16:00 to 17:30 UTC.`},{date:`2026-08-27`,status:`operational`,note:``},{date:`2026-08-28`,status:`operational`,note:``},{date:`2026-08-29`,status:`operational`,note:``},{date:`2026-08-30`,status:`operational`,note:``},{date:`2026-08-31`,status:`operational`,note:``},{date:`2026-09-01`,status:`operational`,note:``},{date:`2026-09-02`,status:`operational`,note:``},{date:`2026-09-03`,status:`operational`,note:``},{date:`2026-09-04`,status:`operational`,note:``},{date:`2026-09-05`,status:`operational`,note:``},{date:`2026-09-06`,status:`operational`,note:``},{date:`2026-09-07`,status:`operational`,note:``},{date:`2026-09-08`,status:`operational`,note:``},{date:`2026-09-09`,status:`operational`,note:``},{date:`2026-09-10`,status:`operational`,note:``},{date:`2026-09-11`,status:`operational`,note:``},{date:`2026-09-12`,status:`operational`,note:``},{date:`2026-09-13`,status:`operational`,note:``},{date:`2026-09-14`,status:`operational`,note:``},{date:`2026-09-15`,status:`operational`,note:``},{date:`2026-09-16`,status:`operational`,note:``},{date:`2026-09-17`,status:`operational`,note:``},{date:`2026-09-18`,status:`operational`,note:``},{date:`2026-09-19`,status:`operational`,note:``},{date:`2026-09-20`,status:`operational`,note:``},{date:`2026-09-21`,status:`operational`,note:``},{date:`2026-09-22`,status:`operational`,note:``},{date:`2026-09-23`,status:`outage`,note:`Identity provider certificate expired, 08:15 to 09:05 UTC.`},{date:`2026-09-24`,status:`operational`,note:``},{date:`2026-09-25`,status:`operational`,note:``},{date:`2026-09-26`,status:`operational`,note:``},{date:`2026-09-27`,status:`operational`,note:``},{date:`2026-09-28`,status:`operational`,note:``},{date:`2026-09-29`,status:`operational`,note:``},{date:`2026-09-30`,status:`operational`,note:``},{date:`2026-10-01`,status:`operational`,note:``},{date:`2026-10-02`,status:`operational`,note:``},{date:`2026-10-03`,status:`operational`,note:``},{date:`2026-10-04`,status:`operational`,note:``},{date:`2026-10-05`,status:`operational`,note:``},{date:`2026-10-06`,status:`degraded`,note:`Slow sign-in for some users, 12:20 to 12:50 UTC.`},{date:`2026-10-07`,status:`operational`,note:``},{date:`2026-10-08`,status:`operational`,note:``},{date:`2026-10-09`,status:`operational`,note:``},{date:`2026-10-10`,status:`operational`,note:``},{date:`2026-10-11`,status:`operational`,note:``},{date:`2026-10-12`,status:`operational`,note:``},{date:`2026-10-13`,status:`operational`,note:``},{date:`2026-10-14`,status:`operational`,note:``},{date:`2026-10-15`,status:`operational`,note:``},{date:`2026-10-16`,status:`operational`,note:``},{date:`2026-10-17`,status:`operational`,note:``},{date:`2026-10-18`,status:`operational`,note:``},{date:`2026-10-19`,status:`operational`,note:``},{date:`2026-10-20`,status:`operational`,note:``},{date:`2026-10-21`,status:`operational`,note:``},{date:`2026-10-22`,status:`outage`,note:`Sign-in failed for all users, 19:35 to 20:10 UTC.`},{date:`2026-10-23`,status:`operational`,note:``},{date:`2026-10-24`,status:`operational`,note:``},{date:`2026-10-25`,status:`operational`,note:``},{date:`2026-10-26`,status:`operational`,note:``},{date:`2026-10-27`,status:`operational`,note:``},{date:`2026-10-28`,status:`operational`,note:``},{date:`2026-10-29`,status:`operational`,note:``},{date:`2026-10-30`,status:`operational`,note:``},{date:`2026-10-31`,status:`operational`,note:``}],emptyText:``,format:`number`,hideTable:!1,label:`Login service, status for the last 90 days`,size:`md`,skeletonActive:!1,summary:`The login service had 2 outages in 90 days, on September 23 and October 22, 2026.`,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-status-strip`}}},ag={name:`No incidents`,args:{data:[{date:`2026-08-03`,status:`operational`,note:``},{date:`2026-08-04`,status:`operational`,note:``},{date:`2026-08-05`,status:`operational`,note:``},{date:`2026-08-06`,status:`operational`,note:``},{date:`2026-08-07`,status:`operational`,note:``},{date:`2026-08-08`,status:`operational`,note:``},{date:`2026-08-09`,status:`operational`,note:``},{date:`2026-08-10`,status:`operational`,note:``},{date:`2026-08-11`,status:`operational`,note:``},{date:`2026-08-12`,status:`operational`,note:``},{date:`2026-08-13`,status:`operational`,note:``},{date:`2026-08-14`,status:`operational`,note:``},{date:`2026-08-15`,status:`operational`,note:``},{date:`2026-08-16`,status:`operational`,note:``},{date:`2026-08-17`,status:`operational`,note:``},{date:`2026-08-18`,status:`operational`,note:``},{date:`2026-08-19`,status:`operational`,note:``},{date:`2026-08-20`,status:`operational`,note:``},{date:`2026-08-21`,status:`operational`,note:``},{date:`2026-08-22`,status:`operational`,note:``},{date:`2026-08-23`,status:`operational`,note:``},{date:`2026-08-24`,status:`operational`,note:``},{date:`2026-08-25`,status:`operational`,note:``},{date:`2026-08-26`,status:`operational`,note:``},{date:`2026-08-27`,status:`operational`,note:``},{date:`2026-08-28`,status:`operational`,note:``},{date:`2026-08-29`,status:`operational`,note:``},{date:`2026-08-30`,status:`operational`,note:``},{date:`2026-08-31`,status:`operational`,note:``},{date:`2026-09-01`,status:`operational`,note:``},{date:`2026-09-02`,status:`operational`,note:``},{date:`2026-09-03`,status:`operational`,note:``},{date:`2026-09-04`,status:`operational`,note:``},{date:`2026-09-05`,status:`operational`,note:``},{date:`2026-09-06`,status:`operational`,note:``},{date:`2026-09-07`,status:`operational`,note:``},{date:`2026-09-08`,status:`operational`,note:``},{date:`2026-09-09`,status:`operational`,note:``},{date:`2026-09-10`,status:`operational`,note:``},{date:`2026-09-11`,status:`operational`,note:``},{date:`2026-09-12`,status:`operational`,note:``},{date:`2026-09-13`,status:`operational`,note:``},{date:`2026-09-14`,status:`operational`,note:``},{date:`2026-09-15`,status:`operational`,note:``},{date:`2026-09-16`,status:`operational`,note:``},{date:`2026-09-17`,status:`operational`,note:``},{date:`2026-09-18`,status:`operational`,note:``},{date:`2026-09-19`,status:`operational`,note:``},{date:`2026-09-20`,status:`operational`,note:``},{date:`2026-09-21`,status:`operational`,note:``},{date:`2026-09-22`,status:`operational`,note:``},{date:`2026-09-23`,status:`operational`,note:``},{date:`2026-09-24`,status:`operational`,note:``},{date:`2026-09-25`,status:`operational`,note:``},{date:`2026-09-26`,status:`operational`,note:``},{date:`2026-09-27`,status:`operational`,note:``},{date:`2026-09-28`,status:`operational`,note:``},{date:`2026-09-29`,status:`operational`,note:``},{date:`2026-09-30`,status:`operational`,note:``},{date:`2026-10-01`,status:`operational`,note:``},{date:`2026-10-02`,status:`operational`,note:``},{date:`2026-10-03`,status:`operational`,note:``},{date:`2026-10-04`,status:`operational`,note:``},{date:`2026-10-05`,status:`operational`,note:``},{date:`2026-10-06`,status:`operational`,note:``},{date:`2026-10-07`,status:`operational`,note:``},{date:`2026-10-08`,status:`operational`,note:``},{date:`2026-10-09`,status:`operational`,note:``},{date:`2026-10-10`,status:`operational`,note:``},{date:`2026-10-11`,status:`operational`,note:``},{date:`2026-10-12`,status:`operational`,note:``},{date:`2026-10-13`,status:`operational`,note:``},{date:`2026-10-14`,status:`operational`,note:``},{date:`2026-10-15`,status:`operational`,note:``},{date:`2026-10-16`,status:`operational`,note:``},{date:`2026-10-17`,status:`operational`,note:``},{date:`2026-10-18`,status:`operational`,note:``},{date:`2026-10-19`,status:`operational`,note:``},{date:`2026-10-20`,status:`operational`,note:``},{date:`2026-10-21`,status:`operational`,note:``},{date:`2026-10-22`,status:`operational`,note:``},{date:`2026-10-23`,status:`operational`,note:``},{date:`2026-10-24`,status:`operational`,note:``},{date:`2026-10-25`,status:`operational`,note:``},{date:`2026-10-26`,status:`operational`,note:``},{date:`2026-10-27`,status:`operational`,note:``},{date:`2026-10-28`,status:`operational`,note:``},{date:`2026-10-29`,status:`operational`,note:``},{date:`2026-10-30`,status:`operational`,note:``},{date:`2026-10-31`,status:`operational`,note:``}],emptyText:``,format:`number`,hideTable:!1,label:`Search service, status for the last 90 days`,size:`md`,skeletonActive:!1,summary:`The service was operational on all 90 days.`,unit:``,innerHTML:``},parameters:{confection:{tag:`cf-status-strip`}}},og=[`Sample1`,`Sample2`,`Sample3`],rg.parameters={...rg.parameters,docs:{...rg.parameters?.docs,source:{originalSource:`{
  "name": "Platform with one outage",
  "args": {
    "data": [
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
        "status": "operational",
        "note": ""
      },
      {
        "date": "2026-08-19",
        "status": "degraded",
        "note": "Slow starts for new instances, 09:40 to 11:05 UTC."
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
        "status": "degraded",
        "note": "Residual errors for 2 teams, 13:00 to 13:40 UTC."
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
      },
      {
        "date": "2026-10-31",
        "status": "operational",
        "note": ""
      }
    ],
    "emptyText": "",
    "format": "number",
    "hideTable": false,
    "label": "Application platform, status for the last 90 days",
    "size": "md",
    "skeletonActive": false,
    "summary": "The platform was operational on 86 of 90 days. The only outage was September 8, 2026.",
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-status-strip"
    }
  }
}`,...rg.parameters?.docs?.source}}},ig.parameters={...ig.parameters,docs:{...ig.parameters?.docs,source:{originalSource:`{
  "name": "Login service with gaps in the data",
  "args": {
    "data": [
      {
        "date": "2026-08-03",
        "status": "nodata",
        "note": "The health check did not report."
      },
      {
        "date": "2026-08-04",
        "status": "nodata",
        "note": "The health check did not report."
      },
      {
        "date": "2026-08-05",
        "status": "nodata",
        "note": "The health check did not report."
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
        "status": "operational",
        "note": ""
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
        "status": "degraded",
        "note": "Sign-in codes delayed, 16:00 to 17:30 UTC."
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
        "status": "operational",
        "note": ""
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
        "status": "outage",
        "note": "Identity provider certificate expired, 08:15 to 09:05 UTC."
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
        "status": "degraded",
        "note": "Slow sign-in for some users, 12:20 to 12:50 UTC."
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
        "status": "operational",
        "note": ""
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
        "status": "outage",
        "note": "Sign-in failed for all users, 19:35 to 20:10 UTC."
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
      },
      {
        "date": "2026-10-31",
        "status": "operational",
        "note": ""
      }
    ],
    "emptyText": "",
    "format": "number",
    "hideTable": false,
    "label": "Login service, status for the last 90 days",
    "size": "md",
    "skeletonActive": false,
    "summary": "The login service had 2 outages in 90 days, on September 23 and October 22, 2026.",
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-status-strip"
    }
  }
}`,...ig.parameters?.docs?.source}}},ag.parameters={...ag.parameters,docs:{...ag.parameters?.docs,source:{originalSource:`{
  "name": "No incidents",
  "args": {
    "data": [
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
        "status": "operational",
        "note": ""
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
        "status": "operational",
        "note": ""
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
        "status": "operational",
        "note": ""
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
      },
      {
        "date": "2026-10-31",
        "status": "operational",
        "note": ""
      }
    ],
    "emptyText": "",
    "format": "number",
    "hideTable": false,
    "label": "Search service, status for the last 90 days",
    "size": "md",
    "skeletonActive": false,
    "summary": "The service was operational on all 90 days.",
    "unit": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-status-strip"
    }
  }
}`,...ag.parameters?.docs?.source}}}})))()}var cg=t({Sample1:()=>ug,Sample2:()=>dg,Sample3:()=>fg,__namedExportsOrder:()=>pg,default:()=>lg}),lg,ug,dg,fg,pg;function mg(){return(mg=e((()=>{n(),lg={render:r,title:`Components/Data visualization/Throughput chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},annotations:{control:`object`,name:`annotations`,description:`Notes to place on the chart, each at a data point.`,table:{category:`Settings`,type:{summary:`CategoryNote[]`,detail:`export interface CategoryNote {
  label: string;
  series?: string;
  text: string;
}`},defaultValue:{summary:`[]`}}},averageWeeks:{control:`number`,name:`averageWeeks`,description:`How many weeks the rolling average covers.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`4`}}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the category column in the table of the data. Without it, the text `period` of the language of the page: "Period" in English.',table:{category:`Settings`,type:{summary:`string`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},itemLabel:{control:`text`,name:`itemLabel`,description:'The name of the item column in the table of the data. Without it, the text `itemsCompleted` of the language of the page: "Items completed" in English.',table:{category:`Settings`,type:{summary:`string`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},series:{control:`object`,name:`series`,description:`The series to draw, each with its name and values.`,table:{category:`Settings`,type:{summary:`BarLineSeries[]`,detail:`export interface BarLineSeries {
  key: string;
  label: string;
  type?: 'bar' | 'line';
  slot?: number;
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-throughput-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a category becomes the active reading, by pointer or keyboard. detail: { index, label, values }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; label: string | undefined; values: Readonly<Record<string, number | null | undefined>> | undefined; }`}}},"cf-throughput-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:'A chart that shows the items completed in each week as columns, with a rolling average line on the same scale. `data` is \\[{ label, value }], one row for each week, in date order. A label of the form `2026-09-07` is read as the first day of the week and shown as "Sep 7" on the axis and "Week of September 7, 2026" in the tooltip and table. `averageWeeks` is the number of weeks in the average. The average starts at the week that has that many weeks of data.\n\n`<cf-throughput-chart>`'}},confection:{guidance:`## When to use

- Show how many items a team completes each week, such as tickets closed or stories finished.
- Show whether the pace of a team is steady, rising, or falling, using the rolling average.
- Find a week that is far above or below the average.

## When not to use

- The reader needs the work remaining against an ideal line: use [\`burn-down-chart\`](?path=/docs/components-data-visualization-burn-down-chart--docs).
- The reader needs the work completed against a scope that can grow: use [\`burn-up-chart\`](?path=/docs/components-data-visualization-burn-up-chart--docs).
- The reader needs only the weekly counts with no average: use [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs).
- The reader needs only a trend: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs).
- The values have 2 scales in 1 chart, such as items and days. Show 2 charts. A throughput chart has 1 value axis.

## Content rules

1. The title of the chart or the \`label\` states what is counted and the period: "Tickets closed per week, Q3 2026".
2. The \`summary\` is one sentence with a figure: "The team closed 8.5 tickets a week on average over the last 4 weeks."
3. Give week labels as the ISO date of the Monday (2026-09-07) so that the chart writes them in full in the tooltip and the table.
4. Name the items in \`item-label\`, such as "Tickets closed". Use the same name in the title.
5. Text never takes a series color. The column key and the line key carry the identity.

## Accessibility

- 1.1.1 Non-text content: the plot is \`aria-hidden\`. The \`summary\` states the finding, and the data table holds every value.
- 1.3.1 Info and relationships: the chart is a \`figure\`. The plot is a labelled group that is described by the summary. The data table has a caption, column headers, and a row header for each week.
- 1.4.1 Use of color: the columns and the line differ by shape, both are named in the legend, and both are written as text in the tooltip, the reading, and the table.
- 1.4.11 Non-text contrast: the columns and the line have at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every week and both values can be read with the arrow keys.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): the table disclosure is at least 24 px tall.
- 4.1.3 Status messages: the live region announces each week reading.
- ARIA pattern: None. The plot is a \`group\` with a name, and the live region announces readings.

## Related items

- [\`chart-card\`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds the chart, its title, takeaway, and freshness line.
- [\`combo-chart\`](?path=/docs/components-data-visualization-combo-chart--docs): any other mix of columns and lines on one scale.
- [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs): the weekly counts with no average.
- [\`burn-down-chart\`](?path=/docs/components-data-visualization-burn-down-chart--docs), [\`burn-up-chart\`](?path=/docs/components-data-visualization-burn-up-chart--docs): progress toward a fixed end date.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs), [\`legend\`](?path=/docs/components-data-display-legend--docs): the parts it reuses.`,components:{"cf-throughput-chart":{attributes:{averageWeeks:`average-weeks`,categoryLabel:`category-label`,format:`format`,hideTable:`hide-table`,itemLabel:`item-label`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`},defaults:{annotations:[],averageWeeks:4,data:[],format:`number`,hideTable:!1,label:``,series:[],size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},ug={name:`Fourteen weeks, 4-week average`,args:{annotations:[{label:`2026-09-07`,text:`Labor Day week`}],averageWeeks:4,data:[{label:`2026-07-27`,value:9},{label:`2026-08-03`,value:12},{label:`2026-08-10`,value:7},{label:`2026-08-17`,value:11},{label:`2026-08-24`,value:14},{label:`2026-08-31`,value:10},{label:`2026-09-07`,value:8},{label:`2026-09-14`,value:13},{label:`2026-09-21`,value:15},{label:`2026-09-28`,value:12},{label:`2026-10-05`,value:9},{label:`2026-10-12`,value:16},{label:`2026-10-19`,value:14},{label:`2026-10-26`,value:17}],format:`number`,hideTable:!1,label:`Tickets closed each week, July to October 2026`,series:[],size:`md`,skeletonActive:!1,summary:`The team closed 17 tickets in the week of October 26, its highest week.`,unit:``,itemLabel:`Tickets closed`,innerHTML:``},parameters:{confection:{tag:`cf-throughput-chart`}}},dg={name:`Eight weeks, 2-week average, small`,args:{annotations:[],averageWeeks:2,data:[{label:`2026-09-07`,value:8},{label:`2026-09-14`,value:13},{label:`2026-09-21`,value:15},{label:`2026-09-28`,value:12},{label:`2026-10-05`,value:9},{label:`2026-10-12`,value:16},{label:`2026-10-19`,value:14},{label:`2026-10-26`,value:17}],format:`number`,hideTable:!1,label:`Tickets closed each week, September and October 2026`,series:[],size:`sm`,skeletonActive:!1,summary:`The team closed between 8 and 17 tickets a week since September 7.`,unit:``,itemLabel:`Tickets closed`,innerHTML:``},parameters:{confection:{tag:`cf-throughput-chart`}}},fg={name:`Ten weeks, large`,args:{annotations:[],averageWeeks:4,data:[{label:`2026-08-24`,value:14},{label:`2026-08-31`,value:10},{label:`2026-09-07`,value:8},{label:`2026-09-14`,value:13},{label:`2026-09-21`,value:15},{label:`2026-09-28`,value:12},{label:`2026-10-05`,value:9},{label:`2026-10-12`,value:16},{label:`2026-10-19`,value:14},{label:`2026-10-26`,value:17}],format:`number`,hideTable:!1,label:`Tickets closed each week, August to October 2026`,series:[],size:`lg`,skeletonActive:!1,summary:`Weekly closed tickets rose from 14 to 17 over ten weeks.`,unit:``,itemLabel:`Tickets closed`,innerHTML:``},parameters:{confection:{tag:`cf-throughput-chart`}}},pg=[`Sample1`,`Sample2`,`Sample3`],ug.parameters={...ug.parameters,docs:{...ug.parameters?.docs,source:{originalSource:`{
  "name": "Fourteen weeks, 4-week average",
  "args": {
    "annotations": [
      {
        "label": "2026-09-07",
        "text": "Labor Day week"
      }
    ],
    "averageWeeks": 4,
    "data": [
      {
        "label": "2026-07-27",
        "value": 9
      },
      {
        "label": "2026-08-03",
        "value": 12
      },
      {
        "label": "2026-08-10",
        "value": 7
      },
      {
        "label": "2026-08-17",
        "value": 11
      },
      {
        "label": "2026-08-24",
        "value": 14
      },
      {
        "label": "2026-08-31",
        "value": 10
      },
      {
        "label": "2026-09-07",
        "value": 8
      },
      {
        "label": "2026-09-14",
        "value": 13
      },
      {
        "label": "2026-09-21",
        "value": 15
      },
      {
        "label": "2026-09-28",
        "value": 12
      },
      {
        "label": "2026-10-05",
        "value": 9
      },
      {
        "label": "2026-10-12",
        "value": 16
      },
      {
        "label": "2026-10-19",
        "value": 14
      },
      {
        "label": "2026-10-26",
        "value": 17
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Tickets closed each week, July to October 2026",
    "series": [],
    "size": "md",
    "skeletonActive": false,
    "summary": "The team closed 17 tickets in the week of October 26, its highest week.",
    "unit": "",
    "itemLabel": "Tickets closed",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-throughput-chart"
    }
  }
}`,...ug.parameters?.docs?.source}}},dg.parameters={...dg.parameters,docs:{...dg.parameters?.docs,source:{originalSource:`{
  "name": "Eight weeks, 2-week average, small",
  "args": {
    "annotations": [],
    "averageWeeks": 2,
    "data": [
      {
        "label": "2026-09-07",
        "value": 8
      },
      {
        "label": "2026-09-14",
        "value": 13
      },
      {
        "label": "2026-09-21",
        "value": 15
      },
      {
        "label": "2026-09-28",
        "value": 12
      },
      {
        "label": "2026-10-05",
        "value": 9
      },
      {
        "label": "2026-10-12",
        "value": 16
      },
      {
        "label": "2026-10-19",
        "value": 14
      },
      {
        "label": "2026-10-26",
        "value": 17
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Tickets closed each week, September and October 2026",
    "series": [],
    "size": "sm",
    "skeletonActive": false,
    "summary": "The team closed between 8 and 17 tickets a week since September 7.",
    "unit": "",
    "itemLabel": "Tickets closed",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-throughput-chart"
    }
  }
}`,...dg.parameters?.docs?.source}}},fg.parameters={...fg.parameters,docs:{...fg.parameters?.docs,source:{originalSource:`{
  "name": "Ten weeks, large",
  "args": {
    "annotations": [],
    "averageWeeks": 4,
    "data": [
      {
        "label": "2026-08-24",
        "value": 14
      },
      {
        "label": "2026-08-31",
        "value": 10
      },
      {
        "label": "2026-09-07",
        "value": 8
      },
      {
        "label": "2026-09-14",
        "value": 13
      },
      {
        "label": "2026-09-21",
        "value": 15
      },
      {
        "label": "2026-09-28",
        "value": 12
      },
      {
        "label": "2026-10-05",
        "value": 9
      },
      {
        "label": "2026-10-12",
        "value": 16
      },
      {
        "label": "2026-10-19",
        "value": 14
      },
      {
        "label": "2026-10-26",
        "value": 17
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Tickets closed each week, August to October 2026",
    "series": [],
    "size": "lg",
    "skeletonActive": false,
    "summary": "Weekly closed tickets rose from 14 to 17 over ten weeks.",
    "unit": "",
    "itemLabel": "Tickets closed",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-throughput-chart"
    }
  }
}`,...fg.parameters?.docs?.source}}}})))()}var hg=t({Sample1:()=>_g,Sample2:()=>e_,Sample3:()=>t_,__namedExportsOrder:()=>n_,default:()=>gg}),gg,_g,e_,t_,n_;function r_(){return(r_=e((()=>{n(),gg={render:r,title:`Components/Data visualization/Treemap`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},itemLabel:{control:`text`,name:`itemLabel`,description:'The name of the item column in the table of the data. Without it, the text `item` of the language of the page: "Item" in English.',table:{category:`Settings`,type:{summary:`string`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},valueLabel:{control:`text`,name:`valueLabel`,description:'The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-treemap event cf-point-focus":{name:`cf-point-focus`,description:`When a tile becomes the active reading, by pointer or keyboard. detail: { index, label, group, value, share }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; label: string; group: string | undefined; value: number; share: number; }`}}},"cf-treemap method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:'A chart that shows parts of a whole as nested rectangles, with area in proportion to value. `data` is a list of groups, \\[{ label, children: \\[{ label, value }] }], or a flat list of \\[{ label, value }]. Each group has one color and a legend entry. More than 8 groups are combined: the 7 largest stay and the rest become "Other".\n\n`<cf-treemap>`'}},confection:{guidance:'## When to use\n\n- Show how a total divides into many parts and into groups of parts, such as service spend by account and service.\n- Find the largest parts of a whole, where 20 or more parts would crowd a [`stacked-bar-chart`](?path=/docs/components-data-visualization-stacked-bar-chart--docs) or a [`donut-chart`](?path=/docs/components-data-visualization-donut-chart--docs).\n- Show parts of a whole with 1 level and no groups, such as spend by project.\n\n## When not to use\n\n- Comparing exact values: use [`bar-chart`](?path=/docs/components-data-visualization-bar-chart--docs) or [`horizontal-bar-chart`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs). Area is harder to compare than length.\n- Change over time: use [`line-chart`](?path=/docs/components-data-visualization-line-chart--docs) or [`stacked-area-chart`](?path=/docs/components-data-visualization-stacked-area-chart--docs).\n- More than 2 levels of nesting. The treemap supports groups and the items inside them.\n- Values that are not parts of one whole, such as rates or scores.\n- Negative values. Tiles with a value of zero or less are dropped, so they appear in neither the plot nor the table.\n- Fewer than 5 parts: use [`proportion-bar`](?path=/docs/components-data-visualization-proportion-bar--docs) or [`donut-chart`](?path=/docs/components-data-visualization-donut-chart--docs).\n\n## Content rules\n\n1. The title of the chart or the `label` states what the whole is and the period: "Service spend by account and service, October 2026".\n2. The `summary` is one sentence with a figure: "Compute is 46% of total spend."\n3. Group names are the names people use: "Ridgeline Outfitters". Item names are short because they are cut to fit a tile.\n4. Currency shows whole dollars. Use the same number format in the legend, the tooltip, and the table.\n5. Text never takes a series color. The fill of a tile and the legend swatch carry the group.\n6. A treemap with more than 8 groups states in its summary or title that the smallest groups are combined as "Other".\n\n## Accessibility\n\n- 1.1.1 Non-text content: the plot is `aria-hidden`. The `summary` states the finding, and the data table holds every value with its share of the total.\n- 1.3.1 Info and relationships: the chart is a `figure`. The plot is a labelled group that is described by the summary.\n- 1.4.1 Use of color: every group is named in the legend with its total, and every tile is named in the tooltip and the table.\n- 1.4.3 Contrast (minimum): white labels on the fills and dark labels on the gold slot have at least 4.5:1 contrast.\n- 1.4.11 Non-text contrast: each fill has at least 3:1 contrast with the surface in both modes.\n- 2.1.1 Keyboard: every tile can be read with the arrow keys.\n- 2.4.7 Focus visible: the plot shows the focus ring.\n- 2.5.8 Target size (minimum): the table disclosure is at least 24 px tall.\n- 4.1.3 Status messages: the live region announces each tile reading.\n- ARIA pattern: None. The plot is a `group` with a name, and the live region announces readings.\n\n## Related items\n\n- [`bar-chart`](?path=/docs/components-data-visualization-bar-chart--docs): comparing exact values.\n- [`horizontal-bar-chart`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs): comparing exact values with long names.\n- [`stacked-bar-chart`](?path=/docs/components-data-visualization-stacked-bar-chart--docs): parts of a whole with few parts.\n- [`donut-chart`](?path=/docs/components-data-visualization-donut-chart--docs): parts of a whole with few parts and a total in the center.\n- [`proportion-bar`](?path=/docs/components-data-visualization-proportion-bar--docs): 2 to 4 parts in one bar.\n- [`chart-card`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds the chart, its title, takeaway, and freshness line.\n- [`chart-with-table-fallback`](?path=/docs/components-data-visualization-chart-with-table-fallback--docs): the rules for the summary and the data table.\n- [`chart-axis`](?path=/docs/components-data-visualization-chart-axis--docs), [`chart-tooltip`](?path=/docs/components-data-visualization-chart-tooltip--docs), [`chart-data-table`](?path=/docs/components-data-visualization-chart-data-table--docs), [`legend`](?path=/docs/components-data-display-legend--docs): the parts it reuses.',components:{"cf-treemap":{attributes:{format:`format`,hideTable:`hide-table`,itemLabel:`item-label`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`,valueLabel:`value-label`},defaults:{data:[],format:`number`,hideTable:!1,label:``,size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},_g={name:`Spend by team and service`,args:{data:[{label:`Storefront`,children:[{label:`Virtual machines`,value:31200},{label:`Analytics`,value:22400},{label:`Object storage`,value:11800},{label:`Databases`,value:5600},{label:`Networking`,value:2900}]},{label:`Records team`,children:[{label:`Virtual machines`,value:24100},{label:`Databases`,value:14300},{label:`Analytics`,value:9700},{label:`Containers`,value:6200},{label:`Object storage`,value:3900}]},{label:`Booking`,children:[{label:`Containers`,value:12400},{label:`Object storage`,value:9800},{label:`Analytics`,value:7100},{label:`Virtual machines`,value:4200}]},{label:`Billing`,children:[{label:`Virtual machines`,value:10300},{label:`Databases`,value:6100},{label:`Networking`,value:3200},{label:`Analytics`,value:2400}]},{label:`Platform`,children:[{label:`Networking`,value:7800},{label:`Logging`,value:5400},{label:`Virtual machines`,value:3900},{label:`Security tools`,value:2700}]}],format:`currency`,hideTable:!1,label:`Spend by team and service, October 2026`,size:`md`,skeletonActive:!1,summary:`Storefront spent $73,900 of the $207,400 total.`,unit:``,itemLabel:`Team and service`,valueLabel:`Spend`,innerHTML:``},parameters:{confection:{tag:`cf-treemap`}}},e_={name:`Ten teams, the smallest combined as Other`,args:{data:[{label:`Storefront`,children:[{label:`Virtual machines`,value:31200},{label:`Analytics`,value:22400},{label:`Object storage`,value:11800},{label:`Databases`,value:5600},{label:`Networking`,value:2900}]},{label:`Records team`,children:[{label:`Virtual machines`,value:24100},{label:`Databases`,value:14300},{label:`Analytics`,value:9700},{label:`Containers`,value:6200},{label:`Object storage`,value:3900}]},{label:`Booking`,children:[{label:`Containers`,value:12400},{label:`Object storage`,value:9800},{label:`Analytics`,value:7100},{label:`Virtual machines`,value:4200}]},{label:`Billing`,children:[{label:`Virtual machines`,value:10300},{label:`Databases`,value:6100},{label:`Networking`,value:3200},{label:`Analytics`,value:2400}]},{label:`Platform`,children:[{label:`Networking`,value:7800},{label:`Logging`,value:5400},{label:`Virtual machines`,value:3900},{label:`Security tools`,value:2700}]},{label:`Search`,children:[{label:`Analytics`,value:5200},{label:`Object storage`,value:3100},{label:`Virtual machines`,value:2100}]},{label:`Mobile`,children:[{label:`Virtual machines`,value:4100},{label:`Databases`,value:2300}]},{label:`Support`,children:[{label:`Object storage`,value:3600},{label:`Analytics`,value:1800}]},{label:`Docs`,children:[{label:`Containers`,value:2900},{label:`Object storage`,value:1200}]},{label:`Labs`,children:[{label:`Analytics`,value:1500},{label:`Virtual machines`,value:900}]}],format:`currency`,hideTable:!1,label:`Spend by team and service, October 2026`,size:`lg`,skeletonActive:!1,summary:`The 7 largest teams are shown by name. The smallest are combined as Other.`,unit:``,itemLabel:`Team and service`,valueLabel:`Spend`,innerHTML:``},parameters:{confection:{tag:`cf-treemap`}}},t_={name:`Spend by service, small`,args:{data:[{label:`Virtual machines`,value:73700},{label:`Analytics`,value:41600},{label:`Databases`,value:26e3},{label:`Object storage`,value:25500},{label:`Containers`,value:18600},{label:`Networking`,value:13900},{label:`Logging`,value:5400},{label:`Security tools`,value:2700}],format:`currency`,hideTable:!1,label:`Spend by service, October 2026`,size:`sm`,skeletonActive:!1,summary:`Virtual machines was 35.5% of all spend in October 2026.`,unit:``,itemLabel:`Service`,valueLabel:`Spend`,innerHTML:``},parameters:{confection:{tag:`cf-treemap`}}},n_=[`Sample1`,`Sample2`,`Sample3`],_g.parameters={..._g.parameters,docs:{..._g.parameters?.docs,source:{originalSource:`{
  "name": "Spend by team and service",
  "args": {
    "data": [
      {
        "label": "Storefront",
        "children": [
          {
            "label": "Virtual machines",
            "value": 31200
          },
          {
            "label": "Analytics",
            "value": 22400
          },
          {
            "label": "Object storage",
            "value": 11800
          },
          {
            "label": "Databases",
            "value": 5600
          },
          {
            "label": "Networking",
            "value": 2900
          }
        ]
      },
      {
        "label": "Records team",
        "children": [
          {
            "label": "Virtual machines",
            "value": 24100
          },
          {
            "label": "Databases",
            "value": 14300
          },
          {
            "label": "Analytics",
            "value": 9700
          },
          {
            "label": "Containers",
            "value": 6200
          },
          {
            "label": "Object storage",
            "value": 3900
          }
        ]
      },
      {
        "label": "Booking",
        "children": [
          {
            "label": "Containers",
            "value": 12400
          },
          {
            "label": "Object storage",
            "value": 9800
          },
          {
            "label": "Analytics",
            "value": 7100
          },
          {
            "label": "Virtual machines",
            "value": 4200
          }
        ]
      },
      {
        "label": "Billing",
        "children": [
          {
            "label": "Virtual machines",
            "value": 10300
          },
          {
            "label": "Databases",
            "value": 6100
          },
          {
            "label": "Networking",
            "value": 3200
          },
          {
            "label": "Analytics",
            "value": 2400
          }
        ]
      },
      {
        "label": "Platform",
        "children": [
          {
            "label": "Networking",
            "value": 7800
          },
          {
            "label": "Logging",
            "value": 5400
          },
          {
            "label": "Virtual machines",
            "value": 3900
          },
          {
            "label": "Security tools",
            "value": 2700
          }
        ]
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Spend by team and service, October 2026",
    "size": "md",
    "skeletonActive": false,
    "summary": "Storefront spent $73,900 of the $207,400 total.",
    "unit": "",
    "itemLabel": "Team and service",
    "valueLabel": "Spend",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-treemap"
    }
  }
}`,..._g.parameters?.docs?.source}}},e_.parameters={...e_.parameters,docs:{...e_.parameters?.docs,source:{originalSource:`{
  "name": "Ten teams, the smallest combined as Other",
  "args": {
    "data": [
      {
        "label": "Storefront",
        "children": [
          {
            "label": "Virtual machines",
            "value": 31200
          },
          {
            "label": "Analytics",
            "value": 22400
          },
          {
            "label": "Object storage",
            "value": 11800
          },
          {
            "label": "Databases",
            "value": 5600
          },
          {
            "label": "Networking",
            "value": 2900
          }
        ]
      },
      {
        "label": "Records team",
        "children": [
          {
            "label": "Virtual machines",
            "value": 24100
          },
          {
            "label": "Databases",
            "value": 14300
          },
          {
            "label": "Analytics",
            "value": 9700
          },
          {
            "label": "Containers",
            "value": 6200
          },
          {
            "label": "Object storage",
            "value": 3900
          }
        ]
      },
      {
        "label": "Booking",
        "children": [
          {
            "label": "Containers",
            "value": 12400
          },
          {
            "label": "Object storage",
            "value": 9800
          },
          {
            "label": "Analytics",
            "value": 7100
          },
          {
            "label": "Virtual machines",
            "value": 4200
          }
        ]
      },
      {
        "label": "Billing",
        "children": [
          {
            "label": "Virtual machines",
            "value": 10300
          },
          {
            "label": "Databases",
            "value": 6100
          },
          {
            "label": "Networking",
            "value": 3200
          },
          {
            "label": "Analytics",
            "value": 2400
          }
        ]
      },
      {
        "label": "Platform",
        "children": [
          {
            "label": "Networking",
            "value": 7800
          },
          {
            "label": "Logging",
            "value": 5400
          },
          {
            "label": "Virtual machines",
            "value": 3900
          },
          {
            "label": "Security tools",
            "value": 2700
          }
        ]
      },
      {
        "label": "Search",
        "children": [
          {
            "label": "Analytics",
            "value": 5200
          },
          {
            "label": "Object storage",
            "value": 3100
          },
          {
            "label": "Virtual machines",
            "value": 2100
          }
        ]
      },
      {
        "label": "Mobile",
        "children": [
          {
            "label": "Virtual machines",
            "value": 4100
          },
          {
            "label": "Databases",
            "value": 2300
          }
        ]
      },
      {
        "label": "Support",
        "children": [
          {
            "label": "Object storage",
            "value": 3600
          },
          {
            "label": "Analytics",
            "value": 1800
          }
        ]
      },
      {
        "label": "Docs",
        "children": [
          {
            "label": "Containers",
            "value": 2900
          },
          {
            "label": "Object storage",
            "value": 1200
          }
        ]
      },
      {
        "label": "Labs",
        "children": [
          {
            "label": "Analytics",
            "value": 1500
          },
          {
            "label": "Virtual machines",
            "value": 900
          }
        ]
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Spend by team and service, October 2026",
    "size": "lg",
    "skeletonActive": false,
    "summary": "The 7 largest teams are shown by name. The smallest are combined as Other.",
    "unit": "",
    "itemLabel": "Team and service",
    "valueLabel": "Spend",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-treemap"
    }
  }
}`,...e_.parameters?.docs?.source}}},t_.parameters={...t_.parameters,docs:{...t_.parameters?.docs,source:{originalSource:`{
  "name": "Spend by service, small",
  "args": {
    "data": [
      {
        "label": "Virtual machines",
        "value": 73700
      },
      {
        "label": "Analytics",
        "value": 41600
      },
      {
        "label": "Databases",
        "value": 26000
      },
      {
        "label": "Object storage",
        "value": 25500
      },
      {
        "label": "Containers",
        "value": 18600
      },
      {
        "label": "Networking",
        "value": 13900
      },
      {
        "label": "Logging",
        "value": 5400
      },
      {
        "label": "Security tools",
        "value": 2700
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Spend by service, October 2026",
    "size": "sm",
    "skeletonActive": false,
    "summary": "Virtual machines was 35.5% of all spend in October 2026.",
    "unit": "",
    "itemLabel": "Service",
    "valueLabel": "Spend",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-treemap"
    }
  }
}`,...t_.parameters?.docs?.source}}}})))()}var i_=t({Sample1:()=>o_,Sample2:()=>s_,Sample3:()=>c_,__namedExportsOrder:()=>l_,default:()=>a_}),a_,o_,s_,c_,l_;function u_(){return(u_=e((()=>{n(),a_={render:r,title:`Components/Data visualization/Waterfall chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},annotations:{control:`object`,name:`annotations`,description:`Notes to place on the chart, each at a data point.`,table:{category:`Settings`,type:{summary:`CategoryNote[]`,detail:`export interface CategoryNote {
  label: string;
  series?: string;
  text: string;
}`},defaultValue:{summary:`[]`}}},categoryLabel:{control:`text`,name:`categoryLabel`,description:'The name of the category column in the table of the data. Without it, the text `step` of the language of the page: "Step" in English.',table:{category:`Settings`,type:{summary:`string`}}},data:{control:`object`,name:`data`,description:`The data to draw, as a list of rows.`,table:{category:`Settings`,type:{summary:`ChartRow[]`,detail:`export interface ChartRow {
  label?: string;
  value?: number | null;
  date?: string;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}`},defaultValue:{summary:`[]`}}},format:{control:`select`,options:[`number`,`percent`,`currency`],name:`format`,description:`How a value is written: as a number, a percent, or an amount of money.`,table:{category:`Settings`,type:{summary:`NumberFormat`,detail:`export type NumberFormat = 'number' | 'percent' | 'currency';`},defaultValue:{summary:`"number"`}}},hideTable:{control:`boolean`,name:`hideTable`,description:`Leaves out the table of the data under the chart.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The height of the chart: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},summary:{control:`text`,name:`summary`,description:`One sentence that says what the content shows.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},unit:{control:`text`,name:`unit`,description:`The unit written after a value.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-waterfall-chart event cf-point-focus":{name:`cf-point-focus`,description:`When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value, total }.`,control:!1,table:{category:`Events`,type:{summary:`{ index: number; label: string; value: number; total: number; }`}}},"cf-waterfall-chart method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}}},parameters:{docs:{description:{component:"A chart that shows how a starting value changes to an ending value through increases and decreases. `data` is \\[{ label, value, total }]. An item with `total: true` is a total drawn from zero (its `value` is the level, and when it is left out the running total is used). Every other item is a change that is added to the running total.\n\n`<cf-waterfall-chart>`"}},confection:{guidance:`## When to use

- Explain the gap between a budget and an actual amount, such as budget of $2.4M, then each overrun and saving by account, then actual spend.
- Explain a change in a total between 2 dates, such as open findings at the start of the month, findings opened, findings closed, and open findings at the end.
- Show the steps in a running total in a fixed order, with 10 steps or fewer.

## When not to use

- The values have no running order: use [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs) or [\`horizontal-bar-chart\`](?path=/docs/components-data-visualization-horizontal-bar-chart--docs).
- A value changes over time and the reader needs the trend: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs) or [\`column-chart\`](?path=/docs/components-data-visualization-column-chart--docs).
- The values are parts of a whole: use [\`stacked-bar-chart\`](?path=/docs/components-data-visualization-stacked-bar-chart--docs) or [\`treemap\`](?path=/docs/components-data-visualization-treemap--docs).
- The changes are compared across categories and do not add up to an end value: use [\`diverging-bar-chart\`](?path=/docs/components-data-visualization-diverging-bar-chart--docs).
- There are more than about 10 steps: group the smaller steps as "Other", or split the chart in 2.

## Content rules

1. Name the chart for the start, the end, and the period: "Budget to actual spend, fiscal year 2026".
2. Write the summary as one sentence that states the largest step: "Overruns in Ridgeline Outfitters added $310K, and savings in Juniper Freight removed $120K."
3. Name each step with a short noun phrase of 2 words or fewer where possible, such as "Ridgeline Outfitters". Labels are cut after 2 lines.
4. Use the same number format in the value labels, the tooltip, and the table.
5. Use sentence case and no final period on titles. The summary ends in a period.
6. Do not describe a change as good or bad with color. Say it in the summary.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds every step.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each step.
- 1.4.1 Use of color: every bar kind is named in the legend. Each change carries a sign (+ or -) in its label, the tooltip, and the table, and each total is labelled "total" in the reading and "Total" in the table.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1 and use text tokens.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container.
- 1.4.11 Non-text contrast: bars meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats values that the reading and the table also give.
- 2.1.1 Keyboard: every step is reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing animates on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role \`group\` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- Forced colors: totals draw in \`CanvasText\` and increases in \`Highlight\`, and the sign and the legend keep the difference readable.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- [\`chart-card\`](?path=/docs/components-data-visualization-chart-card--docs): the card that holds the chart, its title, takeaway, and freshness line.
- [\`chart-axis\`](?path=/docs/components-data-visualization-chart-axis--docs), [\`chart-tooltip\`](?path=/docs/components-data-visualization-chart-tooltip--docs), [\`chart-data-table\`](?path=/docs/components-data-visualization-chart-data-table--docs), [\`legend\`](?path=/docs/components-data-display-legend--docs): the parts it reuses.
- [\`bar-chart\`](?path=/docs/components-data-visualization-bar-chart--docs): values with no running order.
- [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs): a trend over time.
- [\`stacked-bar-chart\`](?path=/docs/components-data-visualization-stacked-bar-chart--docs): parts of a whole.
- [\`treemap\`](?path=/docs/components-data-visualization-treemap--docs): parts of a whole with many parts.
- [\`diverging-bar-chart\`](?path=/docs/components-data-visualization-diverging-bar-chart--docs): changes compared across categories.`,components:{"cf-waterfall-chart":{attributes:{categoryLabel:`category-label`,format:`format`,hideTable:`hide-table`,label:`label`,size:`size`,skeletonActive:`skeleton-active`,summary:`summary`,unit:`unit`},defaults:{annotations:[],data:[],format:`number`,hideTable:!1,label:``,size:`md`,skeletonActive:!1,summary:``,unit:``}}},events:[`cf-point-focus`]}}},o_={name:`Budget to actual spend`,args:{annotations:[],data:[{label:`FY2026 budget`,value:42e5,total:!0},{label:`Compute`,value:115e4},{label:`Analytics`,value:26e5},{label:`Storage`,value:-38e4},{label:`Networking`,value:26e4},{label:`Committed use discounts`,value:-97e4},{label:`Actual spend`,total:!0}],format:`currency`,hideTable:!1,label:`Budget to actual spend, FY2026`,size:`md`,skeletonActive:!1,summary:`Actual spend was $6.9 million, $2.7 million over the $4.2 million budget.`,unit:``,categoryLabel:`Step`,innerHTML:``},parameters:{confection:{tag:`cf-waterfall-chart`}}},s_={name:`Findings backlog, small`,args:{annotations:[],data:[{label:`Open on October 1`,value:412,total:!0},{label:`New findings`,value:96},{label:`Fixed`,value:-171},{label:`Accepted risk`,value:-38},{label:`Open on October 31`,total:!0}],format:`number`,hideTable:!1,label:`Open security findings, October 2026`,size:`sm`,skeletonActive:!1,summary:`Open findings fell from 412 to 299 in October.`,unit:``,categoryLabel:`Step`,innerHTML:``},parameters:{confection:{tag:`cf-waterfall-chart`}}},c_={name:`Ticket queue, large`,args:{annotations:[{label:`Opened`,text:`Password change for everyone`}],data:[{label:`Open on September 1`,value:58,total:!0},{label:`Opened`,value:140},{label:`Closed`,value:-127},{label:`Merged`,value:-9},{label:`Open on September 30`,total:!0}],format:`number`,hideTable:!1,label:`Open tickets, September 2026`,size:`lg`,skeletonActive:!1,summary:`The queue grew from 58 to 62 open tickets in September.`,unit:``,categoryLabel:`Step`,innerHTML:``},parameters:{confection:{tag:`cf-waterfall-chart`}}},l_=[`Sample1`,`Sample2`,`Sample3`],o_.parameters={...o_.parameters,docs:{...o_.parameters?.docs,source:{originalSource:`{
  "name": "Budget to actual spend",
  "args": {
    "annotations": [],
    "data": [
      {
        "label": "FY2026 budget",
        "value": 4200000,
        "total": true
      },
      {
        "label": "Compute",
        "value": 1150000
      },
      {
        "label": "Analytics",
        "value": 2600000
      },
      {
        "label": "Storage",
        "value": -380000
      },
      {
        "label": "Networking",
        "value": 260000
      },
      {
        "label": "Committed use discounts",
        "value": -970000
      },
      {
        "label": "Actual spend",
        "total": true
      }
    ],
    "format": "currency",
    "hideTable": false,
    "label": "Budget to actual spend, FY2026",
    "size": "md",
    "skeletonActive": false,
    "summary": "Actual spend was $6.9 million, $2.7 million over the $4.2 million budget.",
    "unit": "",
    "categoryLabel": "Step",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-waterfall-chart"
    }
  }
}`,...o_.parameters?.docs?.source}}},s_.parameters={...s_.parameters,docs:{...s_.parameters?.docs,source:{originalSource:`{
  "name": "Findings backlog, small",
  "args": {
    "annotations": [],
    "data": [
      {
        "label": "Open on October 1",
        "value": 412,
        "total": true
      },
      {
        "label": "New findings",
        "value": 96
      },
      {
        "label": "Fixed",
        "value": -171
      },
      {
        "label": "Accepted risk",
        "value": -38
      },
      {
        "label": "Open on October 31",
        "total": true
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Open security findings, October 2026",
    "size": "sm",
    "skeletonActive": false,
    "summary": "Open findings fell from 412 to 299 in October.",
    "unit": "",
    "categoryLabel": "Step",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-waterfall-chart"
    }
  }
}`,...s_.parameters?.docs?.source}}},c_.parameters={...c_.parameters,docs:{...c_.parameters?.docs,source:{originalSource:`{
  "name": "Ticket queue, large",
  "args": {
    "annotations": [
      {
        "label": "Opened",
        "text": "Password change for everyone"
      }
    ],
    "data": [
      {
        "label": "Open on September 1",
        "value": 58,
        "total": true
      },
      {
        "label": "Opened",
        "value": 140
      },
      {
        "label": "Closed",
        "value": -127
      },
      {
        "label": "Merged",
        "value": -9
      },
      {
        "label": "Open on September 30",
        "total": true
      }
    ],
    "format": "number",
    "hideTable": false,
    "label": "Open tickets, September 2026",
    "size": "lg",
    "skeletonActive": false,
    "summary": "The queue grew from 58 to 62 open tickets in September.",
    "unit": "",
    "categoryLabel": "Step",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-waterfall-chart"
    }
  }
}`,...c_.parameters?.docs?.source}}}})))()}export{ee as area_chart_stories_exports,ae as bar_chart_stories_exports,le as bubble_chart_stories_exports,pe as burn_down_chart_stories_exports,_e as burn_up_chart_stories_exports,rt as candlestick_chart_stories_exports,st as chart_annotation_stories_exports,dt as chart_axis_stories_exports,ht as chart_card_stories_exports,tn as chart_data_table_stories_exports,on as chart_empty_state_stories_exports,un as chart_tooltip_stories_exports,mn as chart_with_table_fallback_stories_exports,er as choropleth_map_stories_exports,ir as column_chart_stories_exports,cr as combo_chart_stories_exports,fr as diverging_bar_chart_stories_exports,gr as donut_chart_stories_exports,ai as echart_stories_exports,fi as funnel_chart_stories_exports,ta as gantt_chart_stories_exports,ca as gauge_stories_exports,ha as grouped_bar_chart_stories_exports,io as heatmap_stories_exports,fo as histogram_stories_exports,ts as horizontal_bar_chart_stories_exports,ie as init_area_chart_stories,ce as init_bar_chart_stories,fe as init_bubble_chart_stories,ge as init_burn_down_chart_stories,nt as init_burn_up_chart_stories,ot as init_candlestick_chart_stories,ut as init_chart_annotation_stories,mt as init_chart_axis_stories,en as init_chart_card_stories,an as init_chart_data_table_stories,ln as init_chart_empty_state_stories,pn as init_chart_tooltip_stories,_n as init_chart_with_table_fallback_stories,rr as init_choropleth_map_stories,sr as init_column_chart_stories,dr as init_combo_chart_stories,hr as init_diverging_bar_chart_stories,ii as init_donut_chart_stories,di as init_echart_stories,ea as init_funnel_chart_stories,sa as init_gantt_chart_stories,ma as init_gauge_stories,ro as init_grouped_bar_chart_stories,uo as init_heatmap_stories,es as init_histogram_stories,ss as init_horizontal_bar_chart_stories,ms as init_interactive_legend_stories,rc as init_line_chart_stories,uc as init_matrix_grid_stories,_c as init_meter_and_progress_chart_stories,ol as init_mini_bars_stories,pl as init_multi_series_line_chart_stories,nu as init_percent_sparkline_stories,lu as init_pie_chart_stories,gu as init_proportion_bar_stories,ad as init_pyramid_chart_stories,fd as init_radar_chart_stories,tf as init_radial_bar_chart_stories,lf as init_radial_line_chart_stories,gf as init_range_bar_chart_stories,ap as init_reference_line_stories,fp as init_ring_progress_stories,tm as init_roadmap_chart_stories,cm as init_scatter_plot_stories,hm as init_sparkline_stories,ih as init_stacked_area_chart_stories,dh as init_stacked_bar_chart_stories,eg as init_stacked_column_chart_stories,sg as init_status_strip_stories,mg as init_throughput_chart_stories,r_ as init_treemap_stories,u_ as init_waterfall_chart_stories,cs as interactive_legend_stories_exports,hs as line_chart_stories_exports,ic as matrix_grid_stories_exports,dc as meter_and_progress_chart_stories_exports,el as mini_bars_stories_exports,sl as multi_series_line_chart_stories_exports,ml as percent_sparkline_stories_exports,ru as pie_chart_stories_exports,uu as proportion_bar_stories_exports,_u as pyramid_chart_stories_exports,od as radar_chart_stories_exports,pd as radial_bar_chart_stories_exports,nf as radial_line_chart_stories_exports,uf as range_bar_chart_stories_exports,_f as reference_line_stories_exports,op as ring_progress_stories_exports,pp as roadmap_chart_stories_exports,nm as scatter_plot_stories_exports,lm as sparkline_stories_exports,gm as stacked_area_chart_stories_exports,ah as stacked_bar_chart_stories_exports,fh as stacked_column_chart_stories_exports,tg as status_strip_stories_exports,cg as throughput_chart_stories_exports,hg as treemap_stories_exports,i_ as waterfall_chart_stories_exports};