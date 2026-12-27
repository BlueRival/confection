import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'A table made of characters',
    tag: 'cf-plain-text',
    settings: { label: 'Storage by region' },
    html: `
    Region       Used    Free
    ---------  ------  ------
    central-1  412 GB   88 GB
    east-1      96 GB  404 GB
    west-1       7 GB  493 GB
    `,
  },
  {
    name: 'A log with a border, in lines that scroll',
    tag: 'cf-plain-text',
    settings: { bordered: true, label: 'Log of the last backup' },
    html: `
    02:00:01  start   nightly backup of storefront-prod to the storage bucket backup-central-1, 3 databases, 412 GB
    02:14:37  copy    orders       211 GB  done
    02:21:09  copy    customers     98 GB  done
    02:27:52  finish  no errors
    `,
  },
  {
    name: 'A message whose long lines wrap',
    tag: 'cf-plain-text',
    settings: { bordered: true, wrap: true },
    html: `
    Hello Sam,

    the delivery for order 20418 arrives on Tuesday between 9 and 11. Please keep the loading dock free, because the truck is 12 meters long and cannot turn in the yard.

      - 4 pallets
      - 1 crate, fragile

    Thank you
    `,
  },
];
