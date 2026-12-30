import type { Sample } from '../../../../spec-support/sample.ts';
import { BRIGHTCART, COINWELL } from '../../../shared/sample-logos.ts';

export const samples: readonly Sample[] = [
  {
    name: 'A payment between two companies',
    tag: 'cf-sequence-diagram',
    settings: {
      label: 'A customer pays in the shop. The shop asks the payment company, which checks the card.',
      data: {
        nodes: [
          { id: 'customer', label: 'Customer', icon: 'person' },
          { id: 'shop', label: 'Brightcart', detail: 'Online shop', color: 2, src: BRIGHTCART },
          { id: 'company', label: 'Coinwell', detail: 'Payments', color: 5, src: COINWELL },
        ],
        links: [
          { from: 'customer', to: 'shop', step: 1, label: 'Pay' },
          { from: 'shop', to: 'company', step: 2, label: 'Charge the card', color: 2 },
          { from: 'company', to: 'company', step: 3, label: 'Check the card', color: 5 },
          { from: 'company', to: 'shop', step: 4, label: 'Paid', line: 'dashed', color: 5 },
          { from: 'shop', to: 'customer', step: 5, label: 'Receipt', line: 'dashed', color: 2 },
        ],
      },
    },
    html: '',
  },
  {
    name: 'A sign-in through four systems',
    tag: 'cf-sequence-diagram',
    settings: {
      label: 'A person opens the booking app, signs in, and gets the page.',
      data: {
        nodes: [
          { id: 'person', label: 'Employee', icon: 'person' },
          { id: 'browser', label: 'Browser', icon: 'globe' },
          { id: 'service', label: 'Sign-in service', icon: 'shield' },
          { id: 'app', label: 'Booking app', icon: 'server' },
        ],
        links: [
          { from: 'person', to: 'browser', label: 'Open the app' },
          { from: 'browser', to: 'app', label: 'Ask for the page' },
          { from: 'app', to: 'browser', label: 'Sign in first', line: 'dashed' },
          { from: 'browser', to: 'service', label: 'Name and password' },
          { from: 'service', to: 'browser', label: 'Token', line: 'dashed' },
          { from: 'browser', to: 'app', label: 'Page, with token' },
          { from: 'app', to: 'app', label: 'Check the token' },
          { from: 'app', to: 'browser', label: 'Page', line: 'dashed' },
          { from: 'browser', to: 'person', label: 'Show the page', line: 'dashed' },
        ],
      },
    },
    html: '',
  },
  {
    name: 'A message that does not arrive',
    tag: 'cf-sequence-diagram',
    settings: {
      label: 'The shop saves an order, but the message to the warehouse is lost.',
      data: {
        nodes: [
          { id: 'shop', label: 'Shop', icon: 'bag' },
          { id: 'data', label: 'Orders', shape: 'cylinder' },
          { id: 'store', label: 'Warehouse', icon: 'server' },
        ],
        links: [
          { from: 'shop', to: 'data', label: 'Save the order' },
          { from: 'data', to: 'shop', label: 'Saved', line: 'dashed' },
          { from: 'shop', to: 'store', label: 'Pack the order', state: 'broken' },
        ],
      },
    },
    html: '',
  },
];
