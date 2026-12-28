import type { Sample } from '../../../../spec-support/sample.ts';

const AREA = 'position: relative; display: grid; align-items: center; justify-items: center; padding: var(--cf-space-300);';
const box = (id: string, heading: string, at = ''): string =>
  `<cf-card id="${id}" heading="${heading}" style="inline-size: 10rem;${at && ` grid-area: ${at};`}"></cf-card>`;

export const samples: readonly Sample[] = [
  {
    name: 'The path of an order, in steps',
    html: `<div style="${AREA} grid-template-columns: repeat(3, 1fr); min-inline-size: 48rem; row-gap: 5rem">
  ${box('order-shop', 'Shop', '1 / 1')} ${box('order-service', 'Orders', '1 / 2')} ${box('order-store', 'Stock', '1 / 3')}
  ${box('order-mail', 'Mail', '2 / 2')} ${box('order-carrier', 'Carrier', '2 / 3')}
  <cf-connector from="order-shop" to="order-service" step="1" label="Order"></cf-connector>
  <cf-connector from="order-service" to="order-store" step="2" arrows="both"></cf-connector>
  <cf-connector from="order-service" to="order-mail" step="3" line="dashed" label="Order accepted"></cf-connector>
  <cf-connector from="order-store" to="order-carrier" step="4" line="dashed" label="Ready to ship"></cf-connector>
</div>`,
  },
  {
    name: 'Around a box that is in the way, in colors of the brand',
    html: `<div style="${AREA} grid-template-columns: repeat(3, 1fr); min-inline-size: 48rem; row-gap: 5rem">
  ${box('data-app', 'App', '1 / 1')} ${box('data-cache', 'Cache', '1 / 2')} ${box('data-base', 'Database', '1 / 3')}
  ${box('data-report', 'Reports', '2 / 2')}
  <cf-connector from="data-app" to="data-cache" color="1" label="Read"></cf-connector>
  <cf-connector from="data-app" to="data-base" color="2" label="Write"></cf-connector>
  <cf-connector from="data-base" to="data-report" color="3" line="dotted" label="Every night"></cf-connector>
</div>`,
  },
  {
    name: 'Paths that are closed or broken',
    html: `<div style="${AREA} grid-template-columns: repeat(2, 1fr); min-inline-size: 36rem; row-gap: 4rem">
  ${box('line-office', 'Office')} ${box('line-cloud', 'Cloud')} ${box('line-plant', 'Plant')} ${box('line-backup', 'Backup site')}
  <cf-connector from="line-office" to="line-cloud" arrows="both" state="broken" label="No signal since 9:40"></cf-connector>
  <cf-connector from="line-plant" to="line-backup" arrows="none" state="closed" label="Closed for maintenance"></cf-connector>
  <cf-connector from="line-office" to="line-plant" arrows="both"></cf-connector>
</div>`,
  },
];
