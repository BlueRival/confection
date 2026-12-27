// The live screen: numbers that move, the state of each hub, and the open incident.
import { TODAY, between, day, hubs, next } from './data.js';
import { chartCard, el, grid, stack } from './dom.js';

const PACE = 2000;
const POINTS = 40;
const stream = Array.from({ length: POINTS }, (_, index) => 4300 + Math.round(Math.sin(index / 5) * 280 + next() * 140));

const clock = (index) => {
  const seconds = 34800 + index * 2;
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map((part) => String(part).padStart(2, '0')).join(':');
};

const optionOf = (offset) => ({
  grid: { top: 16, right: 16, bottom: 28, left: 56 },
  animation: false,
  xAxis: { type: 'category', boundaryGap: false, data: stream.map((_, index) => clock(index + offset)) },
  yAxis: { type: 'value', min: 3600, max: 5000 },
  series: [{ name: 'Parcels a minute', type: 'line', showSymbol: false, smooth: true, areaStyle: { opacity: 0.15 }, data: [...stream] }],
});

const gauge = ({ name, load }) =>
  el('cf-gauge', {
    label: `${name}, share of capacity in use`,
    format: 'percent',
    value: load,
    min: 0,
    max: 100,
    hideTable: true,
    bands: [
      { from: 0, to: 80, label: 'Normal', tone: 'good' },
      { from: 80, to: 95, label: 'Busy', tone: 'caution' },
      { from: 95, to: 100, label: 'Full', tone: 'bad' },
    ],
  });

const hubCard = (hub) =>
  el(
    'cf-status-card',
    {
      eyebrow: hub.manager,
      heading: hub.name,
      headingLevel: 3,
      state: hub.status,
      detail: `${String(hub.load)}% of capacity`,
      freshness: '1 minute ago',
      datetime: `${TODAY}T14:40:00Z`,
    },
    gauge(hub),
  );

const incident = () =>
  el(
    'cf-incident-communication',
    {
      eyebrow: 'Incident today',
      heading: 'Snow slows the Denver hub',
      headingLevel: 2,
      stage: 'Identified',
      action: 'Send new parcels for Utah and Wyoming through Dallas until noon.',
      nextUpdate: '10:30 a.m.',
      nextUpdateDatetime: `${TODAY}T15:30:00Z`,
      updates: [
        { stage: 'Identified', at: '9:31 a.m.', datetime: `${TODAY}T14:31:00Z`, text: 'Interstate 70 is closed. 42 trucks take the southern route.' },
        {
          stage: 'Investigating',
          at: '9:05 a.m.',
          datetime: `${TODAY}T14:05:00Z`,
          text: 'Trucks from the west arrive late. Traffic control looks for the cause.',
        },
      ],
      affected: [
        { name: 'Denver hub', status: 'Degraded' },
        { name: 'Chicago hub', status: 'Degraded' },
        { name: 'Dallas hub', status: 'Operational' },
      ],
    },
    'Parcels to Colorado, Utah and Wyoming arrive up to one day late.',
  );

const HOURS = Array.from({ length: 12 }, (_, index) => ({ key: `h${String(index)}`, label: `${String(index * 2)}:00`, short: String(index * 2) }));
const sorting = () =>
  chartCard(
    { eyebrow: 'Yesterday', heading: 'Sorting load by hub and hour', takeaway: 'Every hub is busiest from 2 to 6 in the morning.' },
    el('cf-heatmap', {
      label: 'Sorting load by hub and hour, in percent of capacity',
      format: 'percent',
      scale: 'blue',
      rowLabel: 'Hub',
      valueLabel: 'Load',
      rows: hubs.map(({ id, name }) => ({ key: id, label: name })),
      columns: HOURS,
      data: hubs.flatMap(({ id, load }) =>
        HOURS.map(({ key }, hour) => ({
          row: id,
          column: key,
          value: Math.min(100, Math.round(load * (hour >= 1 && hour <= 3 ? 0.98 : hour > 8 ? 0.72 : 0.5) + between(-6, 6))),
        })),
      ),
      summary: 'Denver reaches its limit between 2 and 6 in the morning.',
    }),
  );

const history = () =>
  chartCard(
    { eyebrow: 'Last 90 days', heading: 'Tracking service', takeaway: 'Customers could follow their parcels on 88 of 90 days.' },
    el('cf-status-strip', {
      label: 'Tracking service, status for the last 90 days',
      data: Array.from({ length: 90 }, (_, index) => {
        const status = index === 31 ? 'outage' : index === 74 ? 'degraded' : 'operational';
        return {
          date: day(index - 89),
          status,
          note: status === 'outage' ? 'No tracking for 2 hours' : status === 'degraded' ? 'Slow pages in the morning' : '',
        };
      }),
    }),
  );

// The network: the box of each hub, and the lines that trucks drive between them.
const BOXES = { ewr: [460, 40], chi: [240, 40], den: [20, 40], lax: [20, 240], dal: [240, 240], atl: [460, 240] };
const LINES = [
  'M460 72 L408 72',
  'M240 72 L188 72',
  'M240 272 L188 272',
  'M460 272 L408 272',
  'M100 104 L100 232',
  'M320 104 L320 232',
  'M540 104 L540 232',
];

const hubBox = ({ id, name, load }) => {
  const [x, y] = BOXES[id];
  return `<g class="cf-service-node"><rect class="cf-service-node__shape" x="${x}" y="${y}" width="160" height="64"></rect><text class="cf-service-node__label" x="${x + 80}" y="${y + 24.5}">${name}</text><text class="cf-service-node__detail" x="${x + 80}" y="${y + 42.5}">${load}% full</text></g>`;
};

const network = () => {
  const lines = LINES.map(
    (path) => `<g class="cf-data-flow-connector"><path class="cf-data-flow-connector__line" d="${path}" marker-end="url(#flow)"></path></g>`,
  );
  const place = el('div', { class: 'cf-network-diagram-canvas', role: 'region', tabIndex: 0, 'aria-label': 'Routes between the hubs' });
  place.innerHTML = `<div class="cf-network-diagram-canvas__drawing"><svg class="cf-network-diagram-canvas__canvas" viewBox="10 30 620 284" role="img" aria-label="Trucks drive from Newark to Chicago and Denver, from Atlanta to Dallas and Los Angeles, and south from each northern hub."><defs><marker id="flow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="cf-data-flow-connector__arrowhead" d="M0 0L10 5L0 10z"></path></marker></defs>${lines.join('')}${hubs.map(hubBox).join('')}</svg></div>`;
  return chartCard(
    {
      eyebrow: 'Routes',
      heading: 'How trucks move between the hubs',
      takeaway: 'With Interstate 70 closed, parcels for the west go through Dallas.',
    },
    place,
  );
};

function live() {
  let offset = 0;
  const chart = el('cf-echart', {
    heading: 'Parcels scanned a minute',
    hideHeading: true,
    description: 'All hubs together, new every 2 seconds.',
    option: optionOf(0),
  });
  const step = () => {
    offset += 1;
    stream.push(4300 + Math.round(Math.sin((offset + POINTS) / 5) * 280 + next() * 140));
    stream.shift();
    chart.option = optionOf(offset);
  };
  const toggle = el('cf-switch', { label: 'Live', checked: true, showState: true });
  const timer = setInterval(() => (chart.isConnected ? toggle.checked && step() : clearInterval(timer)), PACE);
  return chartCard(
    { eyebrow: 'Live', heading: 'Parcels scanned a minute', takeaway: 'The hubs scan more than 4,000 parcels a minute.' },
    stack(toggle, chart),
  );
}

export const monitoring = () => [
  el('cf-page-header', { heading: 'Monitoring', lead: 'The hubs, the scanners and the tracking service, as they are now.' }),
  incident(),
  grid('halves', live(), network()),
  el('h2', { class: 'cf-section-heading' }, 'Hubs'),
  grid('thirds', ...hubs.map(hubCard)),
  grid('halves', sorting(), history()),
];
