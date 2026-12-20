import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Text and text',
    html: '<section class="cf-slide-frame cf-two-column-slide" aria-labelledby="slide-business-units-and-the-platform-team-eac"><header class="cf-slide-frame__header"><h2 class="cf-slide-frame__title" id="slide-business-units-and-the-platform-team-eac">Business units and the platform team each have defined responsibilities</h2></header><div class="cf-slide-frame__body "><div class="cf-two-column-slide__columns"><section class="cf-two-column-slide__column" aria-label="What business units get"><h3 class="cf-two-column-slide__heading">What business units get</h3><ul class="cf-two-column-slide__list" role="list"><li class="cf-two-column-slide__item">A project for each environment in the business unit folder</li><li class="cf-two-column-slide__item">Security controls applied at the organization</li><li class="cf-two-column-slide__item">A shared network connected to on-premises by VPN</li></ul></section><section class="cf-two-column-slide__column" aria-label="What business units provide"><h3 class="cf-two-column-slide__heading">What business units provide</h3><ol class="cf-two-column-slide__list cf-two-column-slide__list--numbered"><li class="cf-two-column-slide__item">A named technical owner</li><li class="cf-two-column-slide__item">A cost center for billing</li><li class="cf-two-column-slide__item">An architecture review before production</li></ol></section></div></div><footer class="cf-slide-footer"><p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p><div class="cf-slide-footer__number"><p class="cf-slide-number">8</p></div></footer></section>',
  },
  {
    name: 'Text and chart',
    html: '<section class="cf-slide-frame cf-two-column-slide" aria-labelledby="slide-production-workloads-grew-every-month-of"><header class="cf-slide-frame__header"><h2 class="cf-slide-frame__title" id="slide-production-workloads-grew-every-month-of">Production workloads grew every month of 2026</h2></header><div class="cf-slide-frame__body "><div class="cf-two-column-slide__columns"><section class="cf-two-column-slide__column" aria-label="What changed"><h3 class="cf-two-column-slide__heading">What changed</h3><ul class="cf-two-column-slide__list" role="list"><li class="cf-two-column-slide__item">The permits team moved 12 workloads in June and July.</li><li class="cf-two-column-slide__item">The records team moved the storefront portal in October.</li><li class="cf-two-column-slide__item">Every new workload starts in the landing zone.</li></ul></section><section class="cf-two-column-slide__column" aria-label="Workloads in production"><h3 class="cf-two-column-slide__heading">Workloads in production</h3><figure class="cf-two-column-slide__figure"><cf-column-chart data-inner="workloads" label="Workloads in production by month, 2026" size="md" hide-table category-label="Month, 2026" value-label="Workloads in production" summary="Production workloads grew from 6 in January to 47 in October 2026."></cf-column-chart></figure></section></div></div><div class="cf-slide-frame__source"><p class="cf-slide-source-line"><span class="cf-slide-source-line__label">Source:</span> Cloud project inventory, October 31, 2026</p></div><footer class="cf-slide-footer"><p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p><div class="cf-slide-footer__number"><p class="cf-slide-number">8</p></div></footer></section>',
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
    name: 'Chart and text with eyebrow',
    html: '<section class="cf-slide-frame cf-two-column-slide" aria-labelledby="slide-production-workloads-grew-every-month-of-3"><header class="cf-slide-frame__header"><p class="cf-slide-eyebrow"><span class="cf-slide-eyebrow__label">Responsibilities</span></p><h2 class="cf-slide-frame__title" id="slide-production-workloads-grew-every-month-of-3">Production workloads grew every month of 2026</h2></header><div class="cf-slide-frame__body "><div class="cf-two-column-slide__columns"><section class="cf-two-column-slide__column" aria-label="Workloads in production"><h3 class="cf-two-column-slide__heading">Workloads in production</h3><figure class="cf-two-column-slide__figure"><cf-column-chart data-inner="workloads" label="Workloads in production by month, 2026" size="md" hide-table category-label="Month, 2026" value-label="Workloads in production" summary="Production workloads grew from 6 in January to 47 in October 2026."></cf-column-chart></figure></section><section class="cf-two-column-slide__column" aria-label="What changed"><h3 class="cf-two-column-slide__heading">What changed</h3><ul class="cf-two-column-slide__list" role="list"><li class="cf-two-column-slide__item">The permits team moved 12 workloads in June and July.</li><li class="cf-two-column-slide__item">The records team moved the storefront portal in October.</li><li class="cf-two-column-slide__item">Every new workload starts in the landing zone.</li></ul></section></div></div><div class="cf-slide-frame__source"><p class="cf-slide-source-line"><span class="cf-slide-source-line__label">Source:</span> Cloud project inventory, October 31, 2026</p></div><footer class="cf-slide-footer"><p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p><div class="cf-slide-footer__number"><p class="cf-slide-number">7</p></div></footer></section>',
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
];
