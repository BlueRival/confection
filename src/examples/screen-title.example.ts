import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Screen title',
  group: 'Navigation',
  description:
    'The start of a screen: the title, what stands above and below it, and the actions of the screen at the other end. A cluster holds the two ends and moves the actions below the title where there is little room. A stack holds the lines of text. The title is the h1 of the page, and the first button is the primary action.',
  samples: [
    {
      name: 'Title, lead text and one action',
      html: `<header class="cf-cluster cf-cluster--between cf-cluster--bottom">
  <div class="cf-stack cf-stack--tight">
    <p class="cf-eyebrow-label">Records portal</p>
    <h1 class="cf-page-title">Overview</h1>
    <p class="cf-lead-paragraph">You manage 4 projects for 3 teams. 1 project needs a budget review before November 15, 2026.</p>
  </div>
  <cf-button icon-start="plus">Request a project</cf-button>
</header>`,
    },
    {
      name: 'Title with two actions',
      html: `<header class="cf-cluster cf-cluster--between cf-cluster--bottom">
  <h1 class="cf-page-title">Shipments</h1>
  <div class="cf-cluster">
    <cf-button variant="secondary" icon-start="download">Export</cf-button>
    <cf-button icon-start="plus">New shipment</cf-button>
  </div>
</header>`,
    },
    {
      name: 'Title alone',
      html: '<header><h1 class="cf-page-title">Settings</h1></header>',
    },
  ],
};
