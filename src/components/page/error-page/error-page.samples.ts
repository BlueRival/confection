import type { Sample } from '../../../../spec-support/sample.ts';

const help = '<bx-error-page-help-item icon-name="mail"><bx-link href="#email">support@example.test</bx-link></bx-error-page-help-item><bx-error-page-help-item icon-name="phone">303-555-0142</bx-error-page-help-item><bx-error-page-help-item icon-name="clock">Weekdays, 7:00 a.m. to 5:00 p.m. UTC</bx-error-page-help-item>';
const HELP_TEXT = 'The platform support team answers questions about the service.';

export const samples: readonly Sample[] = [
  {
    name: 'Page not found',
    tag: 'bx-error-page',
    settings: { code: 'Error 404', heading: 'Page not found', helpText: HELP_TEXT },
    html: `The address may be wrong, or the page may have moved. Check the address, or go to the home page.<bx-button slot="actions" href="#home">Go to the home page</bx-button><bx-link slot="actions" href="#projects">Browse all projects</bx-link>${help}`,
  },
  {
    name: 'Server error with a reference',
    tag: 'bx-error-page',
    settings: { code: 'Error 500', heading: 'We could not show this page', reference: '7F3K-92QD', time: '14:32 UTC', helpHeading: 'Need help?', helpText: HELP_TEXT },
    html: `This is a problem on our side. Your data is safe and nothing was changed. Try again in a few minutes.<bx-button slot="actions">Try again</bx-button><bx-link slot="actions" href="#status">Check service status</bx-link>${help}`,
  },
  {
    name: 'Service unavailable, level 2',
    tag: 'bx-error-page',
    settings: { code: 'Error 503', heading: 'The service is unavailable', headingLevel: 2 },
    html: 'The service is not available right now. The status page shows what is affected.<bx-button slot="actions" href="#status">Check service status</bx-button>',
  },
];
