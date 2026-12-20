import type { Sample } from '../../../../spec-support/sample.ts';

const links = (names: readonly string[]) => names.map((label) => ({ label, href: '#' + label.toLowerCase().replace(/ /g, '-') }));

export const samples: readonly Sample[] = [
  {
    name: 'Default footer with three columns',
    tag: 'cf-app-footer',
    settings: {
      accountName: 'Records team',
      copyright: 'Copyright 2026 Records team. All rights reserved.',
      sections: [
        { heading: 'Services', links: links(['Permits', 'Licenses', 'Payments']) },
        { heading: 'Resources', links: links(['Guides', 'Forms', 'Contact us']) },
        { heading: 'About', links: links(['Our team', 'News', 'Careers']) },
      ],
    },
    html: '',
  },
  {
    name: 'Light footer with two columns',
    tag: 'cf-app-footer',
    settings: {
      variant: 'light',
      accountName: 'Storefront',
      copyright: 'Copyright 2026 Storefront.',
      sections: [
        { heading: 'Shop', links: links(['New items', 'Sale']) },
        { heading: 'Help', links: links(['Shipping', 'Returns', 'Support']) },
      ],
    },
    html: '',
  },
  {
    name: 'Footer without the brand band and with custom meta links',
    tag: 'cf-app-footer',
    settings: {
      hideBrandBand: true,
      accountName: 'Operations',
      copyright: 'Copyright 2026 Operations.',
      sections: [{ heading: 'Support', links: links(['Status', 'Contact us']) }],
      metaLinks: [
        { label: 'Privacy', href: '#privacy' },
        { label: 'Terms', href: '#terms' },
        { label: 'Accessibility', href: '#accessibility' },
      ],
    },
    html: '',
  },
];
