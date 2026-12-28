import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'The rows of a table that loads',
    tag: 'cf-skeleton',
    settings: { shape: 'row', count: 4, label: 'Loading projects' },
    html: '<p>Projects</p>',
  },
  {
    name: 'An arrangement of your own',
    tag: 'cf-skeleton',
    settings: { label: 'Loading the profile' },
    html: '<div slot="skeleton" style="display:flex;align-items:center;gap:1rem"><cf-skeleton shape="circle" width="4rem"></cf-skeleton><div style="flex:1;display:grid;gap:0.5rem"><cf-skeleton shape="title"></cf-skeleton><cf-skeleton count="1" width="70%"></cf-skeleton></div></div><p>Jordan Rivera</p>',
  },
  {
    name: 'The other shapes and layouts',
    html: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr));gap:1.5rem"><cf-skeleton shape="card" count="1"></cf-skeleton><cf-skeleton shape="chart" height="14rem"></cf-skeleton><cf-skeleton shape="list" count="3"></cf-skeleton><cf-skeleton shape="text" count="5"></cf-skeleton><cf-skeleton shape="box" height="8rem"></cf-skeleton><cf-skeleton shape="title"></cf-skeleton></div>',
  },
];
