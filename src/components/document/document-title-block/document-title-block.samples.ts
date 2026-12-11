import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Title block with all facts",
    html: `<header class="bx-document-title-block"><div class="bx-document-title-block__content"><p class="bx-document-title-block__eyebrow">Records office</p><h1 class="bx-document-title-block__title">Cloud landing zone assessment</h1><p class="bx-document-title-block__subtitle">Network, logging, and identity settings for 19 department workloads.</p><dl class="bx-document-title-block__meta"><div class="bx-document-title-block__fact"><dt class="bx-document-title-block__label">Date</dt><dd class="bx-document-title-block__value">October 28, 2026</dd></div><div class="bx-document-title-block__fact"><dt class="bx-document-title-block__label">Version</dt><dd class="bx-document-title-block__value">1.2</dd></div><div class="bx-document-title-block__fact"><dt class="bx-document-title-block__label">Classification</dt><dd class="bx-document-title-block__value">Internal</dd></div><div class="bx-document-title-block__fact"><dt class="bx-document-title-block__label">Prepared by</dt><dd class="bx-document-title-block__value">Platform team</dd></div></dl></div></header>`,
  },
  {
    name: "Title block with the title only",
    html: `<header class="bx-document-title-block"><div class="bx-document-title-block__content"><h1 class="bx-document-title-block__title">Annual security report</h1></div></header>`,
  },
  {
    name: "Title block for a review",
    html: `<header class="bx-document-title-block"><div class="bx-document-title-block__content"><p class="bx-document-title-block__eyebrow">Parks department</p><h1 class="bx-document-title-block__title">Portal migration review</h1><p class="bx-document-title-block__subtitle">Results of the production move on October 14, 2026.</p><dl class="bx-document-title-block__meta"><div class="bx-document-title-block__fact"><dt class="bx-document-title-block__label">Date</dt><dd class="bx-document-title-block__value">October 30, 2026</dd></div><div class="bx-document-title-block__fact"><dt class="bx-document-title-block__label">Version</dt><dd class="bx-document-title-block__value">2.0</dd></div><div class="bx-document-title-block__fact"><dt class="bx-document-title-block__label">Classification</dt><dd class="bx-document-title-block__value">Internal</dd></div><div class="bx-document-title-block__fact"><dt class="bx-document-title-block__label">Prepared by</dt><dd class="bx-document-title-block__value">Enterprise architecture</dd></div></dl></div></header>`,
  },
];
