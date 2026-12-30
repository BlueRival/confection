import type { Example } from '../../spec-support/sample.ts';
import { slide } from './slide.ts';

export const example: Example = {
  title: 'Appendix slide',
  group: 'Slides',
  description:
    'Detail that somebody may ask for, after the last slide of the talk. It is a `slide-frame` with an eyebrow that says it is an appendix, and a compact `table` or a `key-value-list` of terms.',
  samples: [
    {
      name: 'The numbers behind a chart',
      html: slide({
        id: 'appendix-months',
        eyebrow: 'Appendix A',
        title: 'Production workloads by month, June to October',
        page: 14,
        body: '<cf-table compact data-inner="months" label="Production workloads by month"></cf-table>',
        source: 'Platform records, October 31, 2026',
      }),
      inner: {
        months: {
          columns: [
            { label: 'Month, 2026' },
            { label: 'In production', numeric: true },
            { label: 'Added in the month', numeric: true },
            { label: 'Teams', numeric: true },
          ],
          rows: [
            ['June', '29', '7', '11'],
            ['July', '34', '5', '13'],
            ['August', '38', '4', '15'],
            ['September', '43', '5', '17'],
            ['October', '47', '4', '19'],
          ],
        },
      },
    },
    {
      name: 'The terms of the talk',
      html: slide({
        id: 'appendix-terms',
        eyebrow: 'Appendix B',
        title: 'Terms used in this talk',
        page: 15,
        body: `<cf-key-value-list>
  <cf-key-value-list-row label="Landing zone">The projects and rules that every workload starts with</cf-key-value-list-row>
  <cf-key-value-list-row label="Cutover">The moment when users move to the new system</cf-key-value-list-row>
  <cf-key-value-list-row label="Guardrail">A rule of the organization that no project can turn off</cf-key-value-list-row>
</cf-key-value-list>`,
      }),
    },
  ],
};
