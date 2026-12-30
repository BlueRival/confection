// The live screen: numbers that move, the state of each hub, and the open incident.
import { TODAY, between, day, hubs, next } from './data.js';
import { chartCard, cluster, el, grid, pill, stack, stateCard, text } from './dom.js';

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
  stateCard(
    { eyebrow: hub.manager, heading: hub.name, state: hub.status, detail: `${String(hub.load)}% of capacity` },
    gauge(hub),
    el('p', { class: 'cf-caption-text' }, 'Checked ', el('time', { dateTime: `${TODAY}T14:40:00Z` }, '1 minute ago')),
  );

const UPDATES = [
  {
    heading: 'Identified',
    status: 'warning',
    time: '9:31 a.m.',
    datetime: `${TODAY}T14:31:00Z`,
    words: 'Interstate 70 is closed. 42 trucks take the southern route.',
  },
  {
    heading: 'Investigating',
    status: 'error',
    time: '9:05 a.m.',
    datetime: `${TODAY}T14:05:00Z`,
    words: 'Trucks from the west arrive late. Traffic control looks for the cause.',
  },
];
const AFFECTED = [
  ['Denver hub', 'degraded'],
  ['Chicago hub', 'degraded'],
  ['Dallas hub', 'operational'],
];

// The notice of an incident, made of general parts: a card, a callout, a timeline of the updates, and the state of each hub.
const incident = () =>
  el(
    'cf-card',
    { eyebrow: 'Incident today', heading: 'Snow slows the Denver hub', headingLevel: 2 },
    stack(
      cluster(pill('Identified', 'warning'), text('Parcels to Colorado, Utah and Wyoming arrive up to one day late.')),
      el(
        'div',
        { class: 'cf-grid cf-grid--side-end cf-grid--loose' },
        stack(
          el(
            'cf-callout',
            { variant: 'neutral', heading: 'What to do now' },
            text('Send new parcels for Utah and Wyoming through Dallas until noon.'),
          ),
          el(
            'cf-timeline',
            { headingLevel: 3, label: 'Updates, newest first' },
            UPDATES.map(({ words, ...settings }) => el('cf-timeline-event', settings, words)),
          ),
        ),
        stack(
          el(
            'cf-key-value-list',
            {},
            AFFECTED.map(([label, state]) => el('cf-key-value-list-row', { label }, el('cf-status', { form: 'pill', state }))),
          ),
          el('p', { class: 'cf-body-text' }, el('strong', {}, 'Next update by ', el('time', { dateTime: `${TODAY}T15:30:00Z` }, '10:30 a.m.'))),
        ),
      ),
    ),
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

// The network: the row and the column of each hub, from the east at the top to the west, and the ways that trucks drive between them.
const PLACES = { ewr: '1 / 1', atl: '1 / 2', chi: '2 / 1', dal: '2 / 2', den: '3 / 1', lax: '3 / 2' };
const [WEST, SOUTH] = [
  { fromSide: 'bottom', toSide: 'top' },
  { fromSide: 'end', toSide: 'start' },
];
const WAYS = [
  { from: 'hub-ewr', to: 'hub-chi', ...WEST },
  { from: 'hub-chi', to: 'hub-den', ...WEST },
  { from: 'hub-atl', to: 'hub-dal', ...WEST },
  { from: 'hub-dal', to: 'hub-lax', ...WEST },
  { from: 'hub-ewr', to: 'hub-atl', ...SOUTH },
  { from: 'hub-chi', to: 'hub-dal', ...SOUTH },
  { from: 'hub-den', to: 'hub-lax', ...SOUTH },
];

const hubNode = ({ id, name, load, status }) =>
  el('cf-diagram-node', {
    id: `hub-${id}`,
    style: `grid-area: ${PLACES[id]}`,
    label: name,
    detail: `${load}% full`,
    ...(status === 'Operational' ? {} : { status: 'warning', statusText: 'Delayed' }),
  });

const network = () =>
  chartCard(
    {
      eyebrow: 'Routes',
      heading: 'How trucks move between the hubs',
      takeaway: 'With Interstate 70 closed, parcels for the west go through Dallas.',
    },
    el(
      'cf-diagram-canvas',
      { label: 'Trucks drive from Newark to Chicago and Denver, from Atlanta to Dallas and Los Angeles, and south from each northern hub.' },
      el('cf-diagram-group', { label: 'Hubs, from east to west' }, ...hubs.map(hubNode)),
      ...WAYS.map((way) => el('cf-connector', way)),
    ),
  );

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
