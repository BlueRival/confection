import type { Sample } from '../../../../spec-support/sample.ts';

const tip = (inner: string): string => `<div style="position: relative; block-size: 5rem; inline-size: 16rem"><div class="bx-chart-tooltip" style="inset-inline-start: 1rem; inset-block-start: 0.5rem">${inner}</div></div>`;

export const samples: readonly Sample[] = [
  { name: 'Value and label', html: tip('<span class="bx-chart-tooltip__value">$73,910</span><span class="bx-chart-tooltip__label">Billing</span>') },
  { name: 'Percent reading', html: tip('<span class="bx-chart-tooltip__value">94.8%</span><span class="bx-chart-tooltip__label">Storefront</span>') },
  {
    name: 'Two series on one date',
    html: tip('<span class="bx-chart-tooltip__label">October 14, 2026</span><span><span class="bx-chart-tooltip__key" style="background: var(--bx-color-text-inverse)"></span><span class="bx-chart-tooltip__value">$2,310</span> <span class="bx-chart-tooltip__label">Billing</span></span><span><span class="bx-chart-tooltip__key" style="background: var(--bx-color-text-inverse)"></span><span class="bx-chart-tooltip__value">$1,870</span> <span class="bx-chart-tooltip__label">Support</span></span>'),
  },
];
