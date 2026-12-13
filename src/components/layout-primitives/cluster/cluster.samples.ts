import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Eight items that wrap",
    html: "<div class=\"cf-cluster\"><cf-card variant=\"subtle\">Virtual machines</cf-card><cf-card variant=\"subtle\">Data warehouse</cf-card><cf-card variant=\"subtle\">Object storage</cf-card><cf-card variant=\"subtle\">Relational database</cf-card><cf-card variant=\"subtle\">Message queue</cf-card><cf-card variant=\"subtle\">Pipelines</cf-card><cf-card variant=\"subtle\">Secrets</cf-card><cf-card variant=\"subtle\">Name service</cf-card></div>",
  },
  {
    name: "Two items spread apart",
    html: "<div class=\"cf-cluster cf-cluster--between\"><cf-card variant=\"subtle\">Virtual machines</cf-card><cf-card variant=\"subtle\">Data warehouse</cf-card></div>",
  },
  {
    name: "Three items at the end, tight",
    html: "<div class=\"cf-cluster cf-cluster--tight cf-cluster--end\"><cf-card variant=\"subtle\">Virtual machines</cf-card><cf-card variant=\"subtle\">Data warehouse</cf-card><cf-card variant=\"subtle\">Object storage</cf-card></div>",
  },
];
