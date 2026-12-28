# Elements

One entry for each element of the library, in `elements/`. An element is one whole part that a build delivers: a token group, a font family, the
icons, the base stylesheet, a component, or a layout. Each element is one file or one folder, and has one spec file beside it or in it. The entry
of an element names its place, its spec file and the command that runs it. The spec file is the one list of the tests.

- `spec-support/elements.ts` is the one list of the elements, with the place of each spec file and each entry.
- `spec-support/elements.test.ts` fails when an element has no spec file or no entry, when a spec file or an entry has no element, and when a
  file of one element reaches into the folder of another for more than its types.
- `npm run test:elements` runs every spec file, as many at once as the machine has processors. `npm run test:elements -- <path>` runs the spec files
  under a path. `npm run test:elements:coverage` also measures the coverage and fails when it falls below the floors in `vitest.spec.config.ts`.
- A new element gets its folder, its spec file, and its entry in the same commit.

## The tests of an element

About ten tests for each element, chosen in this order:

1. What has failed before.
2. What is likely to fail.
3. More behavior, until there are ten.

An element with more than ten failures of the first two kinds has a test for each of them. A defect that is fixed gets a test that fails without the
fix. What every element has in common (its parts, slots, settings and style classes) is checked by `spec-support/contract.ts`, not written again in
each spec file.

## Token groups (18)

| Element          | Entry                                                                      |
| ---------------- | -------------------------------------------------------------------------- |
| border           | [elements/tokens/border.md](elements/tokens/border.md)                     |
| breakpoints-grid | [elements/tokens/breakpoints-grid.md](elements/tokens/breakpoints-grid.md) |
| color            | [elements/tokens/color.md](elements/tokens/color.md)                       |
| color-brand      | [elements/tokens/color-brand.md](elements/tokens/color-brand.md)           |
| color-chart      | [elements/tokens/color-chart.md](elements/tokens/color-chart.md)           |
| color-ramps      | [elements/tokens/color-ramps.md](elements/tokens/color-ramps.md)           |
| elevation        | [elements/tokens/elevation.md](elements/tokens/elevation.md)               |
| focus            | [elements/tokens/focus.md](elements/tokens/focus.md)                       |
| font             | [elements/tokens/font.md](elements/tokens/font.md)                         |
| motion           | [elements/tokens/motion.md](elements/tokens/motion.md)                     |
| opacity          | [elements/tokens/opacity.md](elements/tokens/opacity.md)                   |
| radius           | [elements/tokens/radius.md](elements/tokens/radius.md)                     |
| shadow           | [elements/tokens/shadow.md](elements/tokens/shadow.md)                     |
| shape            | [elements/tokens/shape.md](elements/tokens/shape.md)                       |
| size             | [elements/tokens/size.md](elements/tokens/size.md)                         |
| space            | [elements/tokens/space.md](elements/tokens/space.md)                       |
| type             | [elements/tokens/type.md](elements/tokens/type.md)                         |
| z                | [elements/tokens/z.md](elements/tokens/z.md)                               |

## Font families (19)

| Element                    | Entry                                                                                        |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| aleo                       | [elements/fonts/aleo.md](elements/fonts/aleo.md)                                             |
| archivo-narrow             | [elements/fonts/archivo-narrow.md](elements/fonts/archivo-narrow.md)                         |
| atkinson-hyperlegible-mono | [elements/fonts/atkinson-hyperlegible-mono.md](elements/fonts/atkinson-hyperlegible-mono.md) |
| atkinson-hyperlegible-next | [elements/fonts/atkinson-hyperlegible-next.md](elements/fonts/atkinson-hyperlegible-next.md) |
| bodoni-moda                | [elements/fonts/bodoni-moda.md](elements/fonts/bodoni-moda.md)                               |
| cardo                      | [elements/fonts/cardo.md](elements/fonts/cardo.md)                                           |
| courier-prime              | [elements/fonts/courier-prime.md](elements/fonts/courier-prime.md)                           |
| dm-sans                    | [elements/fonts/dm-sans.md](elements/fonts/dm-sans.md)                                       |
| fira-code                  | [elements/fonts/fira-code.md](elements/fonts/fira-code.md)                                   |
| inter                      | [elements/fonts/inter.md](elements/fonts/inter.md)                                           |
| jetbrains-mono             | [elements/fonts/jetbrains-mono.md](elements/fonts/jetbrains-mono.md)                         |
| jost                       | [elements/fonts/jost.md](elements/fonts/jost.md)                                             |
| manrope                    | [elements/fonts/manrope.md](elements/fonts/manrope.md)                                       |
| montserrat                 | [elements/fonts/montserrat.md](elements/fonts/montserrat.md)                                 |
| open-sans                  | [elements/fonts/open-sans.md](elements/fonts/open-sans.md)                                   |
| poppins                    | [elements/fonts/poppins.md](elements/fonts/poppins.md)                                       |
| roboto                     | [elements/fonts/roboto.md](elements/fonts/roboto.md)                                         |
| source-serif-4             | [elements/fonts/source-serif-4.md](elements/fonts/source-serif-4.md)                         |
| work-sans                  | [elements/fonts/work-sans.md](elements/fonts/work-sans.md)                                   |

## Icons (1)

| Element | Entry                                            |
| ------- | ------------------------------------------------ |
| icon    | [elements/icons/icon.md](elements/icons/icon.md) |

## Base stylesheet (1)

| Element | Entry                                          |
| ------- | ---------------------------------------------- |
| base    | [elements/base/base.md](elements/base/base.md) |

## Components and layouts (310)

| Element                                      | Entry                                                                                                                                      |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| actions/button                               | [elements/components/actions/button.md](elements/components/actions/button.md)                                                             |
| actions/button-group                         | [elements/components/actions/button-group.md](elements/components/actions/button-group.md)                                                 |
| actions/combo-button                         | [elements/components/actions/combo-button.md](elements/components/actions/combo-button.md)                                                 |
| actions/floating-button-group                | [elements/components/actions/floating-button-group.md](elements/components/actions/floating-button-group.md)                               |
| actions/link                                 | [elements/components/actions/link.md](elements/components/actions/link.md)                                                                 |
| actions/print-this-page                      | [elements/components/actions/print-this-page.md](elements/components/actions/print-this-page.md)                                           |
| callouts/callout                             | [elements/components/callouts/callout.md](elements/components/callouts/callout.md)                                                         |
| callouts/error-callout                       | [elements/components/callouts/error-callout.md](elements/components/callouts/error-callout.md)                                             |
| callouts/key-insight-box                     | [elements/components/callouts/key-insight-box.md](elements/components/callouts/key-insight-box.md)                                         |
| callouts/recommendation-block                | [elements/components/callouts/recommendation-block.md](elements/components/callouts/recommendation-block.md)                               |
| callouts/restricted-access-notice            | [elements/components/callouts/restricted-access-notice.md](elements/components/callouts/restricted-access-notice.md)                       |
| callouts/source-reference-line               | [elements/components/callouts/source-reference-line.md](elements/components/callouts/source-reference-line.md)                             |
| callouts/success-callout                     | [elements/components/callouts/success-callout.md](elements/components/callouts/success-callout.md)                                         |
| callouts/warning-callout                     | [elements/components/callouts/warning-callout.md](elements/components/callouts/warning-callout.md)                                         |
| cards/card                                   | [elements/components/cards/card.md](elements/components/cards/card.md)                                                                     |
| cards/contact-card                           | [elements/components/cards/contact-card.md](elements/components/cards/contact-card.md)                                                     |
| cards/metric-card                            | [elements/components/cards/metric-card.md](elements/components/cards/metric-card.md)                                                       |
| cards/status-card                            | [elements/components/cards/status-card.md](elements/components/cards/status-card.md)                                                       |
| cards/summary-card                           | [elements/components/cards/summary-card.md](elements/components/cards/summary-card.md)                                                     |
| content/address-block                        | [elements/components/content/address-block.md](elements/components/content/address-block.md)                                               |
| content/block-quote                          | [elements/components/content/block-quote.md](elements/components/content/block-quote.md)                                                   |
| content/citation-reference                   | [elements/components/content/citation-reference.md](elements/components/content/citation-reference.md)                                     |
| content/code-block                           | [elements/components/content/code-block.md](elements/components/content/code-block.md)                                                     |
| content/divider                              | [elements/components/content/divider.md](elements/components/content/divider.md)                                                           |
| content/figure-and-caption                   | [elements/components/content/figure-and-caption.md](elements/components/content/figure-and-caption.md)                                     |
| content/footnote                             | [elements/components/content/footnote.md](elements/components/content/footnote.md)                                                         |
| content/heading                              | [elements/components/content/heading.md](elements/components/content/heading.md)                                                           |
| content/inline-code                          | [elements/components/content/inline-code.md](elements/components/content/inline-code.md)                                                   |
| content/inset-text                           | [elements/components/content/inset-text.md](elements/components/content/inset-text.md)                                                     |
| content/key-value-list                       | [elements/components/content/key-value-list.md](elements/components/content/key-value-list.md)                                             |
| content/keyboard-key                         | [elements/components/content/keyboard-key.md](elements/components/content/keyboard-key.md)                                                 |
| content/link-list                            | [elements/components/content/link-list.md](elements/components/content/link-list.md)                                                       |
| content/ordered-list                         | [elements/components/content/ordered-list.md](elements/components/content/ordered-list.md)                                                 |
| content/paragraph                            | [elements/components/content/paragraph.md](elements/components/content/paragraph.md)                                                       |
| content/plain-text                           | [elements/components/content/plain-text.md](elements/components/content/plain-text.md)                                                     |
| content/process-list                         | [elements/components/content/process-list.md](elements/components/content/process-list.md)                                                 |
| content/pull-quote                           | [elements/components/content/pull-quote.md](elements/components/content/pull-quote.md)                                                     |
| content/section                              | [elements/components/content/section.md](elements/components/content/section.md)                                                           |
| content/table-of-contents                    | [elements/components/content/table-of-contents.md](elements/components/content/table-of-contents.md)                                       |
| content/unordered-list                       | [elements/components/content/unordered-list.md](elements/components/content/unordered-list.md)                                             |
| content/visually-hidden-text                 | [elements/components/content/visually-hidden-text.md](elements/components/content/visually-hidden-text.md)                                 |
| data-display/accordion                       | [elements/components/data-display/accordion.md](elements/components/data-display/accordion.md)                                             |
| data-display/card-collection                 | [elements/components/data-display/card-collection.md](elements/components/data-display/card-collection.md)                                 |
| data-display/column-chooser                  | [elements/components/data-display/column-chooser.md](elements/components/data-display/column-chooser.md)                                   |
| data-display/data-table                      | [elements/components/data-display/data-table.md](elements/components/data-display/data-table.md)                                           |
| data-display/delta-indicator                 | [elements/components/data-display/delta-indicator.md](elements/components/data-display/delta-indicator.md)                                 |
| data-display/disclosure                      | [elements/components/data-display/disclosure.md](elements/components/data-display/disclosure.md)                                           |
| data-display/drill-down                      | [elements/components/data-display/drill-down.md](elements/components/data-display/drill-down.md)                                           |
| data-display/legend                          | [elements/components/data-display/legend.md](elements/components/data-display/legend.md)                                                   |
| data-display/marker                          | [elements/components/data-display/marker.md](elements/components/data-display/marker.md)                                                   |
| data-display/meter-bar                       | [elements/components/data-display/meter-bar.md](elements/components/data-display/meter-bar.md)                                             |
| data-display/metric-strip                    | [elements/components/data-display/metric-strip.md](elements/components/data-display/metric-strip.md)                                       |
| data-display/numeric-cell                    | [elements/components/data-display/numeric-cell.md](elements/components/data-display/numeric-cell.md)                                       |
| data-display/ranked-bar-list                 | [elements/components/data-display/ranked-bar-list.md](elements/components/data-display/ranked-bar-list.md)                                 |
| data-display/selectable-table                | [elements/components/data-display/selectable-table.md](elements/components/data-display/selectable-table.md)                               |
| data-display/stat-block                      | [elements/components/data-display/stat-block.md](elements/components/data-display/stat-block.md)                                           |
| data-display/table                           | [elements/components/data-display/table.md](elements/components/data-display/table.md)                                                     |
| data-display/table-caption                   | [elements/components/data-display/table-caption.md](elements/components/data-display/table-caption.md)                                     |
| data-display/table-totals-row                | [elements/components/data-display/table-totals-row.md](elements/components/data-display/table-totals-row.md)                               |
| data-display/task-list                       | [elements/components/data-display/task-list.md](elements/components/data-display/task-list.md)                                             |
| data-display/timeline                        | [elements/components/data-display/timeline.md](elements/components/data-display/timeline.md)                                               |
| data-display/tree-view                       | [elements/components/data-display/tree-view.md](elements/components/data-display/tree-view.md)                                             |
| data-visualization/area-chart                | [elements/components/data-visualization/area-chart.md](elements/components/data-visualization/area-chart.md)                               |
| data-visualization/bar-chart                 | [elements/components/data-visualization/bar-chart.md](elements/components/data-visualization/bar-chart.md)                                 |
| data-visualization/bubble-chart              | [elements/components/data-visualization/bubble-chart.md](elements/components/data-visualization/bubble-chart.md)                           |
| data-visualization/burn-down-chart           | [elements/components/data-visualization/burn-down-chart.md](elements/components/data-visualization/burn-down-chart.md)                     |
| data-visualization/burn-up-chart             | [elements/components/data-visualization/burn-up-chart.md](elements/components/data-visualization/burn-up-chart.md)                         |
| data-visualization/candlestick-chart         | [elements/components/data-visualization/candlestick-chart.md](elements/components/data-visualization/candlestick-chart.md)                 |
| data-visualization/chart-annotation          | [elements/components/data-visualization/chart-annotation.md](elements/components/data-visualization/chart-annotation.md)                   |
| data-visualization/chart-axis                | [elements/components/data-visualization/chart-axis.md](elements/components/data-visualization/chart-axis.md)                               |
| data-visualization/chart-card                | [elements/components/data-visualization/chart-card.md](elements/components/data-visualization/chart-card.md)                               |
| data-visualization/chart-data-table          | [elements/components/data-visualization/chart-data-table.md](elements/components/data-visualization/chart-data-table.md)                   |
| data-visualization/chart-empty-state         | [elements/components/data-visualization/chart-empty-state.md](elements/components/data-visualization/chart-empty-state.md)                 |
| data-visualization/chart-tooltip             | [elements/components/data-visualization/chart-tooltip.md](elements/components/data-visualization/chart-tooltip.md)                         |
| data-visualization/chart-with-table-fallback | [elements/components/data-visualization/chart-with-table-fallback.md](elements/components/data-visualization/chart-with-table-fallback.md) |
| data-visualization/choropleth-map            | [elements/components/data-visualization/choropleth-map.md](elements/components/data-visualization/choropleth-map.md)                       |
| data-visualization/column-chart              | [elements/components/data-visualization/column-chart.md](elements/components/data-visualization/column-chart.md)                           |
| data-visualization/combo-chart               | [elements/components/data-visualization/combo-chart.md](elements/components/data-visualization/combo-chart.md)                             |
| data-visualization/diverging-bar-chart       | [elements/components/data-visualization/diverging-bar-chart.md](elements/components/data-visualization/diverging-bar-chart.md)             |
| data-visualization/donut-chart               | [elements/components/data-visualization/donut-chart.md](elements/components/data-visualization/donut-chart.md)                             |
| data-visualization/echart                    | [elements/components/data-visualization/echart.md](elements/components/data-visualization/echart.md)                                       |
| data-visualization/funnel-chart              | [elements/components/data-visualization/funnel-chart.md](elements/components/data-visualization/funnel-chart.md)                           |
| data-visualization/gantt-chart               | [elements/components/data-visualization/gantt-chart.md](elements/components/data-visualization/gantt-chart.md)                             |
| data-visualization/gauge                     | [elements/components/data-visualization/gauge.md](elements/components/data-visualization/gauge.md)                                         |
| data-visualization/grouped-bar-chart         | [elements/components/data-visualization/grouped-bar-chart.md](elements/components/data-visualization/grouped-bar-chart.md)                 |
| data-visualization/heatmap                   | [elements/components/data-visualization/heatmap.md](elements/components/data-visualization/heatmap.md)                                     |
| data-visualization/histogram                 | [elements/components/data-visualization/histogram.md](elements/components/data-visualization/histogram.md)                                 |
| data-visualization/horizontal-bar-chart      | [elements/components/data-visualization/horizontal-bar-chart.md](elements/components/data-visualization/horizontal-bar-chart.md)           |
| data-visualization/interactive-legend        | [elements/components/data-visualization/interactive-legend.md](elements/components/data-visualization/interactive-legend.md)               |
| data-visualization/line-chart                | [elements/components/data-visualization/line-chart.md](elements/components/data-visualization/line-chart.md)                               |
| data-visualization/matrix-grid               | [elements/components/data-visualization/matrix-grid.md](elements/components/data-visualization/matrix-grid.md)                             |
| data-visualization/meter-and-progress-chart  | [elements/components/data-visualization/meter-and-progress-chart.md](elements/components/data-visualization/meter-and-progress-chart.md)   |
| data-visualization/mini-bars                 | [elements/components/data-visualization/mini-bars.md](elements/components/data-visualization/mini-bars.md)                                 |
| data-visualization/multi-series-line-chart   | [elements/components/data-visualization/multi-series-line-chart.md](elements/components/data-visualization/multi-series-line-chart.md)     |
| data-visualization/percent-sparkline         | [elements/components/data-visualization/percent-sparkline.md](elements/components/data-visualization/percent-sparkline.md)                 |
| data-visualization/pie-chart                 | [elements/components/data-visualization/pie-chart.md](elements/components/data-visualization/pie-chart.md)                                 |
| data-visualization/proportion-bar            | [elements/components/data-visualization/proportion-bar.md](elements/components/data-visualization/proportion-bar.md)                       |
| data-visualization/pyramid-chart             | [elements/components/data-visualization/pyramid-chart.md](elements/components/data-visualization/pyramid-chart.md)                         |
| data-visualization/radar-chart               | [elements/components/data-visualization/radar-chart.md](elements/components/data-visualization/radar-chart.md)                             |
| data-visualization/radial-bar-chart          | [elements/components/data-visualization/radial-bar-chart.md](elements/components/data-visualization/radial-bar-chart.md)                   |
| data-visualization/radial-line-chart         | [elements/components/data-visualization/radial-line-chart.md](elements/components/data-visualization/radial-line-chart.md)                 |
| data-visualization/range-bar-chart           | [elements/components/data-visualization/range-bar-chart.md](elements/components/data-visualization/range-bar-chart.md)                     |
| data-visualization/region-map                | [elements/components/data-visualization/region-map.md](elements/components/data-visualization/region-map.md)                               |
| data-visualization/reference-line            | [elements/components/data-visualization/reference-line.md](elements/components/data-visualization/reference-line.md)                       |
| data-visualization/ring-progress             | [elements/components/data-visualization/ring-progress.md](elements/components/data-visualization/ring-progress.md)                         |
| data-visualization/roadmap-chart             | [elements/components/data-visualization/roadmap-chart.md](elements/components/data-visualization/roadmap-chart.md)                         |
| data-visualization/scatter-plot              | [elements/components/data-visualization/scatter-plot.md](elements/components/data-visualization/scatter-plot.md)                           |
| data-visualization/sparkline                 | [elements/components/data-visualization/sparkline.md](elements/components/data-visualization/sparkline.md)                                 |
| data-visualization/stacked-area-chart        | [elements/components/data-visualization/stacked-area-chart.md](elements/components/data-visualization/stacked-area-chart.md)               |
| data-visualization/stacked-bar-chart         | [elements/components/data-visualization/stacked-bar-chart.md](elements/components/data-visualization/stacked-bar-chart.md)                 |
| data-visualization/stacked-column-chart      | [elements/components/data-visualization/stacked-column-chart.md](elements/components/data-visualization/stacked-column-chart.md)           |
| data-visualization/status-strip              | [elements/components/data-visualization/status-strip.md](elements/components/data-visualization/status-strip.md)                           |
| data-visualization/throughput-chart          | [elements/components/data-visualization/throughput-chart.md](elements/components/data-visualization/throughput-chart.md)                   |
| data-visualization/treemap                   | [elements/components/data-visualization/treemap.md](elements/components/data-visualization/treemap.md)                                     |
| data-visualization/waterfall-chart           | [elements/components/data-visualization/waterfall-chart.md](elements/components/data-visualization/waterfall-chart.md)                     |
| diagram/connector                            | [elements/components/diagram/connector.md](elements/components/diagram/connector.md)                                                       |
| diagram/diagram-canvas                       | [elements/components/diagram/diagram-canvas.md](elements/components/diagram/diagram-canvas.md)                                             |
| diagram/diagram-group                        | [elements/components/diagram/diagram-group.md](elements/components/diagram/diagram-group.md)                                               |
| diagram/diagram-legend                       | [elements/components/diagram/diagram-legend.md](elements/components/diagram/diagram-legend.md)                                             |
| diagram/diagram-node                         | [elements/components/diagram/diagram-node.md](elements/components/diagram/diagram-node.md)                                                 |
| diagram/drawing-title-block                  | [elements/components/diagram/drawing-title-block.md](elements/components/diagram/drawing-title-block.md)                                   |
| diagram/sequence-diagram                     | [elements/components/diagram/sequence-diagram.md](elements/components/diagram/sequence-diagram.md)                                         |
| document/cover-page                          | [elements/components/document/cover-page.md](elements/components/document/cover-page.md)                                                   |
| document/document-control-block              | [elements/components/document/document-control-block.md](elements/components/document/document-control-block.md)                           |
| document/document-page                       | [elements/components/document/document-page.md](elements/components/document/document-page.md)                                             |
| document/page-break-rule                     | [elements/components/document/page-break-rule.md](elements/components/document/page-break-rule.md)                                         |
| document/page-number                         | [elements/components/document/page-number.md](elements/components/document/page-number.md)                                                 |
| document/running-header-and-footer           | [elements/components/document/running-header-and-footer.md](elements/components/document/running-header-and-footer.md)                     |
| document/signature-block                     | [elements/components/document/signature-block.md](elements/components/document/signature-block.md)                                         |
| feedback/alert-banner                        | [elements/components/feedback/alert-banner.md](elements/components/feedback/alert-banner.md)                                               |
| feedback/empty-state                         | [elements/components/feedback/empty-state.md](elements/components/feedback/empty-state.md)                                                 |
| feedback/feedback-widget                     | [elements/components/feedback/feedback-widget.md](elements/components/feedback/feedback-widget.md)                                         |
| feedback/inline-message                      | [elements/components/feedback/inline-message.md](elements/components/feedback/inline-message.md)                                           |
| feedback/inline-validation-message           | [elements/components/feedback/inline-validation-message.md](elements/components/feedback/inline-validation-message.md)                     |
| feedback/live-region-announcer               | [elements/components/feedback/live-region-announcer.md](elements/components/feedback/live-region-announcer.md)                             |
| feedback/progress-bar                        | [elements/components/feedback/progress-bar.md](elements/components/feedback/progress-bar.md)                                               |
| feedback/skeleton                            | [elements/components/feedback/skeleton.md](elements/components/feedback/skeleton.md)                                                       |
| feedback/spinner                             | [elements/components/feedback/spinner.md](elements/components/feedback/spinner.md)                                                         |
| feedback/toast                               | [elements/components/feedback/toast.md](elements/components/feedback/toast.md)                                                             |
| inputs/address-entry                         | [elements/components/inputs/address-entry.md](elements/components/inputs/address-entry.md)                                                 |
| inputs/calendar                              | [elements/components/inputs/calendar.md](elements/components/inputs/calendar.md)                                                           |
| inputs/checkbox                              | [elements/components/inputs/checkbox.md](elements/components/inputs/checkbox.md)                                                           |
| inputs/checkbox-group                        | [elements/components/inputs/checkbox-group.md](elements/components/inputs/checkbox-group.md)                                               |
| inputs/clock-face                            | [elements/components/inputs/clock-face.md](elements/components/inputs/clock-face.md)                                                       |
| inputs/combobox                              | [elements/components/inputs/combobox.md](elements/components/inputs/combobox.md)                                                           |
| inputs/date-picker                           | [elements/components/inputs/date-picker.md](elements/components/inputs/date-picker.md)                                                     |
| inputs/date-range-picker                     | [elements/components/inputs/date-range-picker.md](elements/components/inputs/date-range-picker.md)                                         |
| inputs/date-time-picker                      | [elements/components/inputs/date-time-picker.md](elements/components/inputs/date-time-picker.md)                                           |
| inputs/fieldset                              | [elements/components/inputs/fieldset.md](elements/components/inputs/fieldset.md)                                                           |
| inputs/file-upload                           | [elements/components/inputs/file-upload.md](elements/components/inputs/file-upload.md)                                                     |
| inputs/filter-bar                            | [elements/components/inputs/filter-bar.md](elements/components/inputs/filter-bar.md)                                                       |
| inputs/form                                  | [elements/components/inputs/form.md](elements/components/inputs/form.md)                                                                   |
| inputs/form-field                            | [elements/components/inputs/form-field.md](elements/components/inputs/form-field.md)                                                       |
| inputs/inline-edit                           | [elements/components/inputs/inline-edit.md](elements/components/inputs/inline-edit.md)                                                     |
| inputs/multiselect                           | [elements/components/inputs/multiselect.md](elements/components/inputs/multiselect.md)                                                     |
| inputs/number-input                          | [elements/components/inputs/number-input.md](elements/components/inputs/number-input.md)                                                   |
| inputs/one-time-code-input                   | [elements/components/inputs/one-time-code-input.md](elements/components/inputs/one-time-code-input.md)                                     |
| inputs/password-input                        | [elements/components/inputs/password-input.md](elements/components/inputs/password-input.md)                                               |
| inputs/password-strength                     | [elements/components/inputs/password-strength.md](elements/components/inputs/password-strength.md)                                         |
| inputs/radio-group                           | [elements/components/inputs/radio-group.md](elements/components/inputs/radio-group.md)                                                     |
| inputs/rating-input                          | [elements/components/inputs/rating-input.md](elements/components/inputs/rating-input.md)                                                   |
| inputs/review-decision                       | [elements/components/inputs/review-decision.md](elements/components/inputs/review-decision.md)                                             |
| inputs/search-input                          | [elements/components/inputs/search-input.md](elements/components/inputs/search-input.md)                                                   |
| inputs/select                                | [elements/components/inputs/select.md](elements/components/inputs/select.md)                                                               |
| inputs/slider                                | [elements/components/inputs/slider.md](elements/components/inputs/slider.md)                                                               |
| inputs/switch                                | [elements/components/inputs/switch.md](elements/components/inputs/switch.md)                                                               |
| inputs/text-input                            | [elements/components/inputs/text-input.md](elements/components/inputs/text-input.md)                                                       |
| inputs/textarea                              | [elements/components/inputs/textarea.md](elements/components/inputs/textarea.md)                                                           |
| inputs/time-picker                           | [elements/components/inputs/time-picker.md](elements/components/inputs/time-picker.md)                                                     |
| inputs/time-range-picker                     | [elements/components/inputs/time-range-picker.md](elements/components/inputs/time-range-picker.md)                                         |
| inputs/transfer-list                         | [elements/components/inputs/transfer-list.md](elements/components/inputs/transfer-list.md)                                                 |
| layout-primitives/carousel                   | [elements/components/layout-primitives/carousel.md](elements/components/layout-primitives/carousel.md)                                     |
| layout-primitives/cell-grid                  | [elements/components/layout-primitives/cell-grid.md](elements/components/layout-primitives/cell-grid.md)                                   |
| layout-primitives/cluster                    | [elements/components/layout-primitives/cluster.md](elements/components/layout-primitives/cluster.md)                                       |
| layout-primitives/container                  | [elements/components/layout-primitives/container.md](elements/components/layout-primitives/container.md)                                   |
| layout-primitives/form-layout                | [elements/components/layout-primitives/form-layout.md](elements/components/layout-primitives/form-layout.md)                               |
| layout-primitives/grid                       | [elements/components/layout-primitives/grid.md](elements/components/layout-primitives/grid.md)                                             |
| layout-primitives/masonry                    | [elements/components/layout-primitives/masonry.md](elements/components/layout-primitives/masonry.md)                                       |
| layout-primitives/scroll-wrapper             | [elements/components/layout-primitives/scroll-wrapper.md](elements/components/layout-primitives/scroll-wrapper.md)                         |
| layout-primitives/stack                      | [elements/components/layout-primitives/stack.md](elements/components/layout-primitives/stack.md)                                           |
| layout-primitives/text-columns               | [elements/components/layout-primitives/text-columns.md](elements/components/layout-primitives/text-columns.md)                             |
| media/avatar                                 | [elements/components/media/avatar.md](elements/components/media/avatar.md)                                                                 |
| media/avatar-group                           | [elements/components/media/avatar-group.md](elements/components/media/avatar-group.md)                                                     |
| media/icon                                   | [elements/components/media/icon.md](elements/components/media/icon.md)                                                                     |
| media/image                                  | [elements/components/media/image.md](elements/components/media/image.md)                                                                   |
| media/image-gallery                          | [elements/components/media/image-gallery.md](elements/components/media/image-gallery.md)                                                   |
| media/video-embed                            | [elements/components/media/video-embed.md](elements/components/media/video-embed.md)                                                       |
| navigation/app-footer                        | [elements/components/navigation/app-footer.md](elements/components/navigation/app-footer.md)                                               |
| navigation/app-header                        | [elements/components/navigation/app-header.md](elements/components/navigation/app-header.md)                                               |
| navigation/back-link                         | [elements/components/navigation/back-link.md](elements/components/navigation/back-link.md)                                                 |
| navigation/bottom-navigation                 | [elements/components/navigation/bottom-navigation.md](elements/components/navigation/bottom-navigation.md)                                 |
| navigation/breadcrumb                        | [elements/components/navigation/breadcrumb.md](elements/components/navigation/breadcrumb.md)                                               |
| navigation/command-palette                   | [elements/components/navigation/command-palette.md](elements/components/navigation/command-palette.md)                                     |
| navigation/context-menu                      | [elements/components/navigation/context-menu.md](elements/components/navigation/context-menu.md)                                           |
| navigation/dropdown-menu                     | [elements/components/navigation/dropdown-menu.md](elements/components/navigation/dropdown-menu.md)                                         |
| navigation/exit-this-page                    | [elements/components/navigation/exit-this-page.md](elements/components/navigation/exit-this-page.md)                                       |
| navigation/global-search                     | [elements/components/navigation/global-search.md](elements/components/navigation/global-search.md)                                         |
| navigation/in-page-navigation                | [elements/components/navigation/in-page-navigation.md](elements/components/navigation/in-page-navigation.md)                               |
| navigation/language-selector                 | [elements/components/navigation/language-selector.md](elements/components/navigation/language-selector.md)                                 |
| navigation/menubar                           | [elements/components/navigation/menubar.md](elements/components/navigation/menubar.md)                                                     |
| navigation/pagination                        | [elements/components/navigation/pagination.md](elements/components/navigation/pagination.md)                                               |
| navigation/previous-and-next-pager           | [elements/components/navigation/previous-and-next-pager.md](elements/components/navigation/previous-and-next-pager.md)                     |
| navigation/primary-navigation                | [elements/components/navigation/primary-navigation.md](elements/components/navigation/primary-navigation.md)                               |
| navigation/side-navigation                   | [elements/components/navigation/side-navigation.md](elements/components/navigation/side-navigation.md)                                     |
| navigation/site-identifier                   | [elements/components/navigation/site-identifier.md](elements/components/navigation/site-identifier.md)                                     |
| navigation/stepper                           | [elements/components/navigation/stepper.md](elements/components/navigation/stepper.md)                                                     |
| navigation/tabs                              | [elements/components/navigation/tabs.md](elements/components/navigation/tabs.md)                                                           |
| navigation/theme-toggle                      | [elements/components/navigation/theme-toggle.md](elements/components/navigation/theme-toggle.md)                                           |
| navigation/user-menu                         | [elements/components/navigation/user-menu.md](elements/components/navigation/user-menu.md)                                                 |
| overlays/confirmation-dialog                 | [elements/components/overlays/confirmation-dialog.md](elements/components/overlays/confirmation-dialog.md)                                 |
| overlays/drawer                              | [elements/components/overlays/drawer.md](elements/components/overlays/drawer.md)                                                           |
| overlays/hover-card                          | [elements/components/overlays/hover-card.md](elements/components/overlays/hover-card.md)                                                   |
| overlays/modal-dialog                        | [elements/components/overlays/modal-dialog.md](elements/components/overlays/modal-dialog.md)                                               |
| overlays/onboarding-tour                     | [elements/components/overlays/onboarding-tour.md](elements/components/overlays/onboarding-tour.md)                                         |
| overlays/popover                             | [elements/components/overlays/popover.md](elements/components/overlays/popover.md)                                                         |
| overlays/tooltip                             | [elements/components/overlays/tooltip.md](elements/components/overlays/tooltip.md)                                                         |
| page/access-explainer-page                   | [elements/components/page/access-explainer-page.md](elements/components/page/access-explainer-page.md)                                     |
| page/activity-item                           | [elements/components/page/activity-item.md](elements/components/page/activity-item.md)                                                     |
| page/approval-flow                           | [elements/components/page/approval-flow.md](elements/components/page/approval-flow.md)                                                     |
| page/chart-page                              | [elements/components/page/chart-page.md](elements/components/page/chart-page.md)                                                           |
| page/check-your-answers                      | [elements/components/page/check-your-answers.md](elements/components/page/check-your-answers.md)                                           |
| page/confirmation-page                       | [elements/components/page/confirmation-page.md](elements/components/page/confirmation-page.md)                                             |
| page/create-resource-flow                    | [elements/components/page/create-resource-flow.md](elements/components/page/create-resource-flow.md)                                       |
| page/detail-page                             | [elements/components/page/detail-page.md](elements/components/page/detail-page.md)                                                         |
| page/detail-panel                            | [elements/components/page/detail-panel.md](elements/components/page/detail-panel.md)                                                       |
| page/error-page                              | [elements/components/page/error-page.md](elements/components/page/error-page.md)                                                           |
| page/form-page                               | [elements/components/page/form-page.md](elements/components/page/form-page.md)                                                             |
| page/home-page                               | [elements/components/page/home-page.md](elements/components/page/home-page.md)                                                             |
| page/list-page                               | [elements/components/page/list-page.md](elements/components/page/list-page.md)                                                             |
| page/multi-step-form                         | [elements/components/page/multi-step-form.md](elements/components/page/multi-step-form.md)                                                 |
| page/page-footer-block                       | [elements/components/page/page-footer-block.md](elements/components/page/page-footer-block.md)                                             |
| page/page-header-block                       | [elements/components/page/page-header-block.md](elements/components/page/page-header-block.md)                                             |
| page/search-results-page                     | [elements/components/page/search-results-page.md](elements/components/page/search-results-page.md)                                         |
| page/section-landing-page                    | [elements/components/page/section-landing-page.md](elements/components/page/section-landing-page.md)                                       |
| page/sign-in-page                            | [elements/components/page/sign-in-page.md](elements/components/page/sign-in-page.md)                                                       |
| page/status-page                             | [elements/components/page/status-page.md](elements/components/page/status-page.md)                                                         |
| screen/app-shell                             | [elements/components/screen/app-shell.md](elements/components/screen/app-shell.md)                                                         |
| screen/dashboard                             | [elements/components/screen/dashboard.md](elements/components/screen/dashboard.md)                                                         |
| screen/list-and-detail                       | [elements/components/screen/list-and-detail.md](elements/components/screen/list-and-detail.md)                                             |
| screen/page-header                           | [elements/components/screen/page-header.md](elements/components/screen/page-header.md)                                                     |
| screen/settings-screen                       | [elements/components/screen/settings-screen.md](elements/components/screen/settings-screen.md)                                             |
| screen/split-panel-screen                    | [elements/components/screen/split-panel-screen.md](elements/components/screen/split-panel-screen.md)                                       |
| slides/agenda-item                           | [elements/components/slides/agenda-item.md](elements/components/slides/agenda-item.md)                                                     |
| slides/agenda-slide                          | [elements/components/slides/agenda-slide.md](elements/components/slides/agenda-slide.md)                                                   |
| slides/appendix-slide                        | [elements/components/slides/appendix-slide.md](elements/components/slides/appendix-slide.md)                                               |
| slides/architecture-diagram-slide            | [elements/components/slides/architecture-diagram-slide.md](elements/components/slides/architecture-diagram-slide.md)                       |
| slides/big-number-block                      | [elements/components/slides/big-number-block.md](elements/components/slides/big-number-block.md)                                           |
| slides/capability-map-slide                  | [elements/components/slides/capability-map-slide.md](elements/components/slides/capability-map-slide.md)                                   |
| slides/chart-slide                           | [elements/components/slides/chart-slide.md](elements/components/slides/chart-slide.md)                                                     |
| slides/closing-slide                         | [elements/components/slides/closing-slide.md](elements/components/slides/closing-slide.md)                                                 |
| slides/comparison-slide                      | [elements/components/slides/comparison-slide.md](elements/components/slides/comparison-slide.md)                                           |
| slides/content-slide                         | [elements/components/slides/content-slide.md](elements/components/slides/content-slide.md)                                                 |
| slides/image-slide                           | [elements/components/slides/image-slide.md](elements/components/slides/image-slide.md)                                                     |
| slides/layer-stack-slide                     | [elements/components/slides/layer-stack-slide.md](elements/components/slides/layer-stack-slide.md)                                         |
| slides/metric-slide                          | [elements/components/slides/metric-slide.md](elements/components/slides/metric-slide.md)                                                   |
| slides/phased-plan-sequence                  | [elements/components/slides/phased-plan-sequence.md](elements/components/slides/phased-plan-sequence.md)                                   |
| slides/quote-slide                           | [elements/components/slides/quote-slide.md](elements/components/slides/quote-slide.md)                                                     |
| slides/slide-eyebrow                         | [elements/components/slides/slide-eyebrow.md](elements/components/slides/slide-eyebrow.md)                                                 |
| slides/slide-footer                          | [elements/components/slides/slide-footer.md](elements/components/slides/slide-footer.md)                                                   |
| slides/slide-frame                           | [elements/components/slides/slide-frame.md](elements/components/slides/slide-frame.md)                                                     |
| slides/slide-number                          | [elements/components/slides/slide-number.md](elements/components/slides/slide-number.md)                                                   |
| slides/slide-source-line                     | [elements/components/slides/slide-source-line.md](elements/components/slides/slide-source-line.md)                                         |
| slides/slide-title                           | [elements/components/slides/slide-title.md](elements/components/slides/slide-title.md)                                                     |
| slides/speaker-notes-style                   | [elements/components/slides/speaker-notes-style.md](elements/components/slides/speaker-notes-style.md)                                     |
| slides/table-slide                           | [elements/components/slides/table-slide.md](elements/components/slides/table-slide.md)                                                     |
| slides/three-column-slide                    | [elements/components/slides/three-column-slide.md](elements/components/slides/three-column-slide.md)                                       |
| slides/timeline-slide                        | [elements/components/slides/timeline-slide.md](elements/components/slides/timeline-slide.md)                                               |
| slides/title-slide                           | [elements/components/slides/title-slide.md](elements/components/slides/title-slide.md)                                                     |
| slides/two-column-slide                      | [elements/components/slides/two-column-slide.md](elements/components/slides/two-column-slide.md)                                           |
| status/badge                                 | [elements/components/status/badge.md](elements/components/status/badge.md)                                                                 |
| status/confidence-indicator                  | [elements/components/status/confidence-indicator.md](elements/components/status/confidence-indicator.md)                                   |
| status/confidential-label                    | [elements/components/status/confidential-label.md](elements/components/status/confidential-label.md)                                       |
| status/freshness-banner                      | [elements/components/status/freshness-banner.md](elements/components/status/freshness-banner.md)                                           |
| status/freshness-timestamp                   | [elements/components/status/freshness-timestamp.md](elements/components/status/freshness-timestamp.md)                                     |
| status/incident-communication                | [elements/components/status/incident-communication.md](elements/components/status/incident-communication.md)                               |
| status/phase-tag                             | [elements/components/status/phase-tag.md](elements/components/status/phase-tag.md)                                                         |
| status/severity-swatch                       | [elements/components/status/severity-swatch.md](elements/components/status/severity-swatch.md)                                             |
| status/status                                | [elements/components/status/status.md](elements/components/status/status.md)                                                               |
| status/tag                                   | [elements/components/status/tag.md](elements/components/status/tag.md)                                                                     |
| text-styles/body-text                        | [elements/components/text-styles/body-text.md](elements/components/text-styles/body-text.md)                                               |
| text-styles/caption-text                     | [elements/components/text-styles/caption-text.md](elements/components/text-styles/caption-text.md)                                         |
| text-styles/eyebrow-label                    | [elements/components/text-styles/eyebrow-label.md](elements/components/text-styles/eyebrow-label.md)                                       |
| text-styles/helper-text                      | [elements/components/text-styles/helper-text.md](elements/components/text-styles/helper-text.md)                                           |
| text-styles/label-text                       | [elements/components/text-styles/label-text.md](elements/components/text-styles/label-text.md)                                             |
| text-styles/lead-paragraph                   | [elements/components/text-styles/lead-paragraph.md](elements/components/text-styles/lead-paragraph.md)                                     |
| text-styles/monospace-text                   | [elements/components/text-styles/monospace-text.md](elements/components/text-styles/monospace-text.md)                                     |
| text-styles/numeric-text                     | [elements/components/text-styles/numeric-text.md](elements/components/text-styles/numeric-text.md)                                         |
| text-styles/page-title                       | [elements/components/text-styles/page-title.md](elements/components/text-styles/page-title.md)                                             |
| text-styles/section-heading                  | [elements/components/text-styles/section-heading.md](elements/components/text-styles/section-heading.md)                                   |
| text-styles/subheading                       | [elements/components/text-styles/subheading.md](elements/components/text-styles/subheading.md)                                             |
