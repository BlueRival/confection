import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Chart with annotation',
    html: '<section class="cf-slide-frame cf-chart-slide" aria-labelledby="slide-production-workloads-grew-from-6-to-47-i"><header class="cf-slide-frame__header"><h2 class="cf-slide-frame__title" id="slide-production-workloads-grew-from-6-to-47-i">Production workloads grew from 6 to 47 in 2026</h2></header><div class="cf-slide-frame__body "><div class="cf-chart-slide__layout cf-chart-slide__layout--annotated"><figure class="cf-chart-slide__figure"><cf-column-chart data-inner="workloads" label="Workloads in production by month, 2026" format="number" size="lg" hide-table color="1" category-label="Month, 2026" value-label="Workloads in production" summary="Production workloads grew from 6 in January to 47 in October 2026."></cf-column-chart></figure><aside class="cf-chart-slide__annotation" aria-label="Why the number moved"><h3 class="cf-chart-slide__annotation-heading">Why it moved</h3><p class="cf-chart-slide__annotation-text">The records team and the permits team moved 12 workloads in June and July.</p></aside></div></div><div class="cf-slide-frame__source"><p class="cf-slide-source-line"><span class="cf-slide-source-line__label">Source:</span> Cloud project inventory, October 31, 2026</p></div><footer class="cf-slide-footer"><p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p><div class="cf-slide-footer__number"><p class="cf-slide-number">7</p></div></footer></section>',
    inner: {
      workloads: {
        data: [
          { label: 'Jan', value: 6 },
          { label: 'Feb', value: 9 },
          { label: 'Mar', value: 13 },
          { label: 'Apr', value: 18 },
          { label: 'May', value: 22 },
          { label: 'Jun', value: 29 },
          { label: 'Jul', value: 34 },
          { label: 'Aug', value: 38 },
          { label: 'Sep', value: 43 },
          { label: 'Oct', value: 47 },
        ],
      },
    },
  },
  {
    name: 'Full width chart',
    html: '<section class="cf-slide-frame cf-chart-slide" aria-labelledby="slide-production-workloads-grew-every-month-of"><header class="cf-slide-frame__header"><h2 class="cf-slide-frame__title" id="slide-production-workloads-grew-every-month-of">Production workloads grew every month of 2026</h2></header><div class="cf-slide-frame__body "><div class="cf-chart-slide__layout"><figure class="cf-chart-slide__figure"><cf-column-chart data-inner="workloads" label="Workloads in production by month, 2026" format="number" size="lg" hide-table color="1" category-label="Month, 2026" value-label="Workloads in production" summary="Production workloads grew from 6 in January to 47 in October 2026."></cf-column-chart></figure></div></div><div class="cf-slide-frame__source"><p class="cf-slide-source-line"><span class="cf-slide-source-line__label">Source:</span> Cloud project inventory, October 31, 2026</p></div><footer class="cf-slide-footer"><p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p><div class="cf-slide-footer__number"><p class="cf-slide-number">8</p></div></footer></section>',
    inner: {
      workloads: {
        data: [
          { label: 'Jan', value: 6 },
          { label: 'Feb', value: 9 },
          { label: 'Mar', value: 13 },
          { label: 'Apr', value: 18 },
          { label: 'May', value: 22 },
          { label: 'Jun', value: 29 },
          { label: 'Jul', value: 34 },
          { label: 'Aug', value: 38 },
          { label: 'Sep', value: 43 },
          { label: 'Oct', value: 47 },
        ],
      },
    },
  },
  {
    name: 'Currency chart with a spike',
    html: '<section class="cf-slide-frame cf-chart-slide" aria-labelledby="slide-daily-cloud-spend-stayed-under-the-4-000"><header class="cf-slide-frame__header"><h2 class="cf-slide-frame__title" id="slide-daily-cloud-spend-stayed-under-the-4-000">Daily cloud spend stayed under the $4,000 budget except once</h2></header><div class="cf-slide-frame__body "><div class="cf-chart-slide__layout cf-chart-slide__layout--annotated"><figure class="cf-chart-slide__figure"><cf-column-chart data-inner="spend" label="Daily cloud spend, October 2026" format="currency" size="lg" hide-table color="1" category-label="Date" value-label="Spend" summary="Daily spend ranged from $3,120 to $3,470, and reached $4,860 on October 14, 2026."></cf-column-chart></figure><aside class="cf-chart-slide__annotation" aria-label="Why the number moved"><h3 class="cf-chart-slide__annotation-heading">Why it moved</h3><p class="cf-chart-slide__annotation-text">Spend passed $4,000 once, on October 14, during the records team data load.</p></aside></div></div><div class="cf-slide-frame__source"><p class="cf-slide-source-line"><span class="cf-slide-source-line__label">Source:</span> Cloud billing export, October 31, 2026</p></div><footer class="cf-slide-footer"><p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p><div class="cf-slide-footer__number"><p class="cf-slide-number">9</p></div></footer></section>',
    inner: {
      spend: {
        data: [
          { label: 'Oct 5', value: 3120 },
          { label: 'Oct 6', value: 3260 },
          { label: 'Oct 7', value: 3300 },
          { label: 'Oct 8', value: 3380 },
          { label: 'Oct 9', value: 3350 },
          { label: 'Oct 12', value: 3470 },
          { label: 'Oct 13', value: 3390 },
          { label: 'Oct 14', value: 4860 },
          { label: 'Oct 15', value: 3410 },
          { label: 'Oct 16', value: 3220 },
        ],
      },
    },
  },
];
