import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const COLUMNS: SampleValue = [
  { label: 'Office' },
  { label: 'First line' },
  { label: 'Second line' },
  { label: 'Desks', numeric: true },
  { label: 'Cost for the year', numeric: true },
];
const ROWS: SampleValue = [
  ['Denver', '10 Gbps', '10 Gbps', '240', '$48,000'],
  ['Austin', '10 Gbps', '1 Gbps', '180', '$31,500'],
  ['Boston', '1 Gbps', '1 Gbps', '95', '$14,200'],
  ['Seattle', '1 Gbps', '1 Gbps', '60', '$11,900'],
];

const LINES =
  'The network joins the offices in four cities. Each office has two lines, and each line runs along another road, so one broken cable leaves the office at work.';

const CHAPTERS: Readonly<Record<string, readonly string[]>> = {
  Lines: [
    LINES,
    'The first line of an office carries its daily work. The second line is smaller in Austin, where a line of the same size would cost three times as much.',
    'A company other than the one of the first line runs the second line. A fault at one company therefore never cuts off an office.',
    'Every line is tested on the first Sunday of the month. The test moves all traffic to one line, waits for ten minutes, and then does the same with the other.',
  ],
  Traffic: [
    'Traffic between two offices takes the shortest line that is free. When a line fails, the routers move its traffic to the other line within two seconds.',
    'The traffic goes back an hour after the repair. The wait keeps a line that fails again and again from interrupting calls each time.',
    'Calls and video go first, then the applications, then backups. Backups run at night and stop at six in the morning, even when they are not complete.',
    'In 2026 the busiest hour was nine in the morning on Mondays. At that hour the line to Denver was 61 percent full.',
  ],
  Equipment: [
    'The equipment in every office is the same: two routers, two switches and one battery that lasts for 40 minutes.',
    'The staff of the office replace a part that fails from the shelf, with the steps on the card inside the cabinet. In 2026 they did so five times.',
    'The part that failed goes back to its maker, and a new one arrives within four working days. Until then the office works on the parts it has left.',
    'The switches are from 2021. Their maker ends its updates in 2028, so new ones are part of the plan for next year.',
  ],
  Cost: [
    'Each office pays for its lines. The offices share the cost of the equipment by the number of desks on the first day of the year.',
    'The lines cost $105,600 in 2026, 4 percent less than the year before. The new contract for Boston made the difference.',
    'The plan for next year holds $38,000 for new switches in Denver and Austin. Boston and Seattle follow a year later.',
    'No office has asked for a faster line. The numbers of the busiest hour say that none needs one before 2029.',
  ],
};

const heading = (text: string, more = ''): string => `<h2 class="cf-heading cf-heading--headline-sm${more}">${text}</h2>`;
const paragraph = (text: string): string => `<p class="cf-paragraph">${text}</p>`;

/** The chapters of the report, with more classes on the heading of the first. */
const chapters = (first = ''): string =>
  Object.entries(CHAPTERS)
    .map(([name, texts], index) => heading(name, index === 0 ? first : '') + texts.map(paragraph).join(''))
    .join('');

export const samples: readonly Sample[] = [
  {
    name: 'A report that splits itself into sheets',
    tag: 'cf-document-canvas',
    settings: { headerStart: 'The office network', headerEnd: 'Yearly report', footerStart: 'Internal' },
    html: `<h1 class="cf-heading cf-heading--headline-md">The office network</h1>${chapters()}`,
  },
  {
    name: 'A cover, then the text on A4 with narrow margins',
    tag: 'cf-document-canvas',
    settings: { size: 'a4', margins: 'narrow', cover: true, headerStart: 'The office network', footerStart: 'Internal' },
    html: `<h1 class="cf-heading cf-heading--display-sm">The office network</h1><p class="cf-paragraph">Yearly report, 2026</p>${chapters(' cf-page-break-rule--start-new-page')}`,
  },
  {
    name: 'A sheet on its side, without a page number',
    tag: 'cf-document-canvas',
    settings: { size: 'tabloid', orientation: 'landscape', headerStart: 'Lines and cost of each office', hidePageNumbers: true },
    html: `<h1 class="cf-heading cf-heading--headline-md">Lines and cost of each office</h1>${paragraph(LINES)}<cf-table data-inner="offices"></cf-table>`,
    inner: { offices: { caption: 'Lines and cost of each office, 2026', columns: COLUMNS, rows: ROWS } },
  },
];
