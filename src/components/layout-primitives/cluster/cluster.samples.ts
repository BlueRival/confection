import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Eight items that wrap',
    html: '<div class="cf-cluster"><cf-card variant="subtle">Virtual machines</cf-card><cf-card variant="subtle">Data warehouse</cf-card><cf-card variant="subtle">Object storage</cf-card><cf-card variant="subtle">Relational database</cf-card><cf-card variant="subtle">Message queue</cf-card><cf-card variant="subtle">Pipelines</cf-card><cf-card variant="subtle">Secrets</cf-card><cf-card variant="subtle">Name service</cf-card></div>',
  },
  {
    name: 'A title with its text, and an action at the other end',
    html: '<div class="cf-cluster cf-cluster--between"><div class="cf-stack cf-stack--tight"><strong>Archive this project</strong><span class="cf-caption-text">The project becomes read only. You can restore it within 90 days.</span></div><cf-button variant="secondary">Archive project</cf-button></div>',
  },
  {
    name: 'Three items at the end, tight, and a row of filters with a button on their lower edge',
    html: '<div class="cf-stack"><div class="cf-cluster cf-cluster--tight cf-cluster--end"><cf-card variant="subtle">Virtual machines</cf-card><cf-card variant="subtle">Data warehouse</cf-card><cf-card variant="subtle">Object storage</cf-card></div><div class="cf-cluster cf-cluster--bottom"><cf-text-input label="Project name" type="search"></cf-text-input><cf-button variant="tertiary">Clear filters</cf-button></div></div>',
  },
];
