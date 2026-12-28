import type { Sample } from '../../../../spec-support/sample.ts';

const [SHOP, PAY] = [
  '<svg slot="icon" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="var(--cf-color-dataviz-categorical-2)"/><path d="M6 8h12l-1.5 8h-9z" fill="white"/></svg>',
  '<svg slot="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="12" r="7" fill="var(--cf-color-dataviz-categorical-5)"/><circle cx="16" cy="12" r="6" fill="var(--cf-color-dataviz-categorical-4)" fill-opacity="0.85"/></svg>',
];

export const samples: readonly Sample[] = [
  {
    name: 'A payment between two companies',
    tag: 'cf-sequence-diagram',
    settings: { label: 'A customer pays in the shop. The shop asks the payment company, which checks the card.' },
    html: `<cf-diagram-node id="pay-customer" label="Customer" icon="person"></cf-diagram-node>
  <cf-diagram-node id="pay-shop" label="Brightcart" detail="Online shop" color="2">${SHOP}</cf-diagram-node>
  <cf-diagram-node id="pay-company" label="Coinwell" detail="Payments" color="5">${PAY}</cf-diagram-node>
  <cf-connector from="pay-customer" to="pay-shop" step="1" label="Pay"></cf-connector>
  <cf-connector from="pay-shop" to="pay-company" step="2" label="Charge the card" color="2"></cf-connector>
  <cf-connector from="pay-company" to="pay-company" step="3" label="Check the card" color="5"></cf-connector>
  <cf-connector from="pay-company" to="pay-shop" step="4" label="Paid" line="dashed" color="5"></cf-connector>
  <cf-connector from="pay-shop" to="pay-customer" step="5" label="Receipt" line="dashed" color="2"></cf-connector>`,
  },
  {
    name: 'A sign-in through four systems',
    tag: 'cf-sequence-diagram',
    settings: { label: 'A person opens the booking app, signs in, and gets the page.' },
    html: `<cf-diagram-node id="sign-person" label="Employee" icon="person"></cf-diagram-node>
  <cf-diagram-node id="sign-browser" label="Browser" icon="globe"></cf-diagram-node>
  <cf-diagram-node id="sign-service" label="Sign-in service" icon="shield"></cf-diagram-node>
  <cf-diagram-node id="sign-app" label="Booking app" icon="server"></cf-diagram-node>
  <cf-connector from="sign-person" to="sign-browser" label="Open the app"></cf-connector>
  <cf-connector from="sign-browser" to="sign-app" label="Ask for the page"></cf-connector>
  <cf-connector from="sign-app" to="sign-browser" label="Sign in first" line="dashed"></cf-connector>
  <cf-connector from="sign-browser" to="sign-service" label="Name and password"></cf-connector>
  <cf-connector from="sign-service" to="sign-browser" label="Token" line="dashed"></cf-connector>
  <cf-connector from="sign-browser" to="sign-app" label="Page, with token"></cf-connector>
  <cf-connector from="sign-app" to="sign-app" label="Check the token"></cf-connector>
  <cf-connector from="sign-app" to="sign-browser" label="Page" line="dashed"></cf-connector>
  <cf-connector from="sign-browser" to="sign-person" label="Show the page" line="dashed"></cf-connector>`,
  },
  {
    name: 'A message that does not arrive',
    tag: 'cf-sequence-diagram',
    settings: { label: 'The shop saves an order, but the message to the warehouse is lost.' },
    html: `<cf-diagram-node id="lost-shop" label="Shop" icon="bag"></cf-diagram-node>
  <cf-diagram-node id="lost-data" shape="cylinder" label="Orders"></cf-diagram-node>
  <cf-diagram-node id="lost-store" label="Warehouse" icon="server"></cf-diagram-node>
  <cf-connector from="lost-shop" to="lost-data" label="Save the order"></cf-connector>
  <cf-connector from="lost-data" to="lost-shop" label="Saved" line="dashed"></cf-connector>
  <cf-connector from="lost-shop" to="lost-store" label="Pack the order" state="broken"></cf-connector>`,
  },
];
