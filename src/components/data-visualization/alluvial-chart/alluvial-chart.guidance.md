## When to use

- Show how amounts flow from one stage to the next, such as where the money of a budget comes from, and what it is spent on.
- Show how the members of a few groups move between them over time, such as customers between plans from month to month.
- Find the largest paths through 2 to 5 stages.

## When not to use

- One amount that gets smaller in each step: use `funnel-chart`.
- Parts of a whole with no flow between them: use `treemap` or `chart` with `stacked`.
- Amounts that must be compared exactly: use `chart`. A band is harder to compare than a bar.
- Steps of a process, with no amounts: use `diagram-canvas`.
- A flow that leads back to an earlier stage. The chart cannot show it. It draws nothing and writes the flow to the console.

## Content rules

1. The title of the chart or the `label` states what flows and the period: "Customers by plan, January to March 2026".
2. The `summary` is one sentence with a figure: "Schools take $318,000 of the $910,900, more than any other use."
3. Item names are short, because they stand beside the bands: "Public safety", not "Department of public safety".
4. A stage has at most 8 items. Combine the smallest ones into "Other".
5. The amounts of all flows have the same unit. Flows with a value of zero or less are left out.

### The stages

The stages follow from the flows: an item stands behind everything that flows into it. An item that is in more than one stage, such as a plan in each month, needs
the number of the stage in each flow. The flow then goes from that stage to the next:

```html
<cf-alluvial-chart id="plans" label="Customers by plan, January to March 2026"></cf-alluvial-chart>
<script>
  Object.assign(document.getElementById('plans'), {
    stages: ['January', 'February', 'March'],
    data: [
      { stage: 1, from: 'Free', to: 'Basic', value: 820 },
      { stage: 1, from: 'Basic', to: 'Basic', value: 1650 },
      { stage: 2, from: 'Basic', to: 'Team', value: 380 },
    ],
  });
</script>
```

An item that is in several stages has the same color in all of them. In a chart without such items, each stage has one color. A flow has the color of the item it comes
from.

### The order in each stage

Without the setting `order`, the chart puts the items of a stage next to what they are joined to, so that few bands cross. Items that are in several stages keep the
order in which the data names them.

State the `order` when the reader expects one, such as plans from the smallest to the largest. It is one list of names for each stage, from the top. A stage with an
empty list is left to the chart. A name that is missing from its list comes after the others:

```js
chart.stages = ['Source', 'Fund', 'Use'];
chart.order = [[], ['Projects fund', 'General fund'], ['Schools', 'Parks', 'Roads', 'Public safety', 'Offices']];
```

A stated order can make more bands cross. The colors stay the same.

## Accessibility

- 1.1.1 Non-text content: the plot is `aria-hidden`. The `summary` states the finding, and the data table holds every flow.
- 1.3.1 Info and relationships: the chart is a `figure`. The plot is a labelled group that is described by the summary.
- 1.4.1 Use of color: every item has its name beside it, and every flow is named in the tooltip and the table.
- 1.4.3 Contrast (minimum): names have the text color, over a faint form of the series colors.
- 1.4.11 Non-text contrast: the items have at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every flow can be read with the arrow keys, stage by stage.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.3 Status messages: the live region announces each flow with its value and its share of what leaves the item.
- ARIA pattern: None. The plot is a `group` with a name, and the live region announces readings.

## Related items

- `funnel-chart`: one amount through the steps of a process.
- `treemap`: parts of a whole.
- `chart`: parts of a few wholes.
