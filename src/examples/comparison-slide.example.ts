import type { Example } from '../../spec-support/sample.ts';
import { slide } from './slide.ts';

const meets = (text: string) => ({ text, tone: 'success' });
const partly = (text: string) => ({ text, tone: 'warning' });
const not = (text: string) => ({ text, tone: 'neutral' });

export const example: Example = {
  title: 'Comparison slide',
  group: 'Slides',
  description:
    'Two or three options against the same criteria, with the one that is recommended. It is a `slide-frame` with a `table`: a row for each criterion, a column for each option, and a status pill in each cell that says in words how well the option meets it. The lead names the recommended option, and its column says so in its heading. Keep to five criteria.',
  samples: [
    {
      name: 'Three options, one recommended',
      html: slide({
        id: 'comparison-vpn',
        title: 'Managed VPN meets the first-phase needs of the records team',
        lead: 'Recommended: managed VPN.',
        page: 9,
        body: '<cf-table data-inner="options" label="Three ways to connect, by criterion"></cf-table>',
      }),
      inner: {
        options: {
          columns: [{ label: 'Criterion' }, { label: 'Managed VPN (recommended)' }, { label: 'Dedicated link' }, { label: 'Partner link' }],
          rows: [
            ['Bandwidth', meets('Up to 3 Gbps per tunnel'), meets('10 or 100 Gbps'), meets('50 Mbps to 50 Gbps')],
            ['Monthly cost', meets('Lowest of the 3'), not('Highest of the 3'), partly('Middle of the 3')],
            ['Time to deliver', meets('Days'), not('Months'), partly('Weeks')],
          ],
        },
      },
    },
    {
      name: 'Two options',
      html: slide({
        id: 'comparison-move',
        title: 'Moving the storefront as it is costs less in the first year',
        page: 11,
        body: '<cf-table data-inner="moves" label="Two ways to move the storefront, by criterion" striped></cf-table>',
        source: 'Platform team estimate, October 2026.',
      }),
      inner: {
        moves: {
          columns: [{ label: 'Criterion' }, { label: 'Move as it is' }, { label: 'Rebuild on containers' }],
          rows: [
            ['Cost in the first year', meets('$310,000'), not('$540,000')],
            ['Cost per year after', partly('$220,000'), meets('$150,000')],
            ['Ready by', meets('March 2027'), partly('September 2027')],
          ],
        },
      },
    },
  ],
};
