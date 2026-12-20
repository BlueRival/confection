import type { Sample } from '../../../../spec-support/sample.ts';

const MONTHS = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
const PROJECTS = ['Records team', 'Orders', 'Storefront', 'Booking'];
const TICKETS = PROJECTS.map((_, a) => MONTHS.map((__, m) => 40 + a * 14 + m * (2 + a) + ((a * 7 + m * 5) % 12)));

const SERVICES = ['Virtual machines', 'Containers', 'Data warehouse', 'Object storage', 'Networking'];
const SPEND: Record<string, number[]> = {
  'Records team': [41200, 28600, 36400, 12800, 9700],
  Orders: [33800, 19400, 27100, 9900, 8300],
  Storefront: [52600, 24300, 31500, 21800, 14200],
  Booking: [47300, 31800, 38900, 16200, 12600],
  Platform: [29400, 22100, 18700, 14300, 18900],
};
const dollars = (v: number): string => `$${v.toLocaleString('en-US')}`;

const DAY = 24 * 3600000;
const DEPLOYS: Array<[string, number]> = [];
for (let at = Date.UTC(2026, 6, 1), n = 0; at <= Date.UTC(2026, 9, 31); at += DAY, n++) {
  const weekday = new Date(at).getUTCDay();
  const base = weekday === 0 || weekday === 6 ? 1 : weekday === 4 ? 17 : 12;
  DEPLOYS.push([new Date(at).toISOString().slice(0, 10), Math.max(0, base + ((n * 7) % 9) - 4)]);
}

export const samples: readonly Sample[] = [
  {
    name: 'Line chart of tickets by project',
    tag: 'cf-echart',
    settings: {
      heading: 'Helpdesk tickets by project',
      description: 'Booking opened the most tickets in every month.',
      colorStart: 1,
      table: { columns: ['Month', ...PROJECTS], rows: MONTHS.map((m, i) => [m, ...TICKETS.map((r) => r.at(i) ?? 0)]) },
      option: {
        legend: { data: PROJECTS },
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: MONTHS },
        yAxis: { type: 'value' },
        series: PROJECTS.map((name, a) => ({ name, type: 'line', data: TICKETS.at(a) ?? [] })),
      },
    },
    html: '',
  },
  {
    name: 'Spend flow, large, color start 3',
    tag: 'cf-echart',
    settings: {
      heading: 'Monthly cloud spend from 5 projects to 5 services, October 2026',
      description: 'Virtual machines and Data warehouse took the largest shares of the October bill.',
      colorStart: 3,
      height: 'lg',
      table: {
        columns: ['Project', ...SERVICES, 'Total'],
        rows: Object.entries(SPEND).map(([p, v]) => [p, ...v.map(dollars), dollars(v.reduce((a, b) => a + b, 0))]),
      },
      option: {
        tooltip: { trigger: 'item' },
        series: [
          {
            type: 'sankey',
            left: 120,
            right: 110,
            top: 8,
            bottom: 8,
            emphasis: { focus: 'adjacency' },
            data: [...Object.keys(SPEND), ...SERVICES].map((name) => ({ name })),
            links: Object.entries(SPEND).flatMap(([source, v]) => v.map((value, i) => ({ source, target: SERVICES.at(i) ?? '', value }))),
          },
        ],
      },
    },
    html: '',
  },
  {
    name: 'Calendar heatmap, heading hidden, small',
    tag: 'cf-echart',
    settings: {
      heading: 'Daily deployments, July to October 2026',
      description: 'Deployments peak on Thursdays and drop on weekends.',
      height: 'sm',
      hideHeading: true,
      table: { columns: ['Date', 'Deployments'], rows: DEPLOYS.map(([d, n]) => [d, n]) },
      option: {
        tooltip: {},
        visualMap: {
          min: 0,
          max: 24,
          type: 'continuous',
          left: 0,
          top: 0,
          orient: 'horizontal',
          itemWidth: 16,
          itemHeight: 160,
          text: ['24 deployments', '0'],
        },
        calendar: {
          range: ['2026-07-01', '2026-10-31'],
          cellSize: ['auto', 19],
          top: 56,
          left: 48,
          right: 16,
          yearLabel: { show: false },
          dayLabel: { firstDay: 0 },
        },
        series: [{ type: 'heatmap', coordinateSystem: 'calendar', data: DEPLOYS }],
      },
    },
    html: '',
  },
];
