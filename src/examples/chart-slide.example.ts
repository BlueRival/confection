import type { Example } from '../../spec-support/sample.ts';
import { slide } from './slide.ts';

const DATA = [6, 9, 13, 18, 22, 29, 34, 38, 43, 47].map((value, index) => ({
  label: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'][index] ?? '',
  value,
}));

export const example: Example = {
  title: 'Chart slide',
  group: 'Slides',
  description:
    'One chart under a title that states what it shows. It is a `slide-frame` with a chart, here a `bar-chart`, an `inset-text` that names the cause, and a `slide-source-line`.',
  samples: [
    {
      name: 'A chart, its cause and its source',
      html: slide({
        id: 'chart-workloads',
        title: 'Production workloads grew from 6 to 47 in ten months',
        page: 5,
        body: `<cf-bar-chart data-inner="workloads" label="Workloads in production by month, 2026" hide-table category-label="Month, 2026" value-label="Workloads in production" summary="Production workloads grew every month, from 6 in January to 47 in October."></cf-bar-chart>
<p class="cf-inset-text">The permits team moved 12 workloads in June and July.</p>`,
        source: 'Platform records, October 31, 2026',
      }),
      inner: { workloads: { data: DATA } },
    },
  ],
};
