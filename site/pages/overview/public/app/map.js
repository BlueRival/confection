// The map of the country: one measure at a time, and the details of the state that the reader points at.
import { count, states } from './data.js';
import { chartCard, el, facts, grid, pill } from './dom.js';
import { UNITED_STATES } from './us-map.js';

// The map names each state by its code, such as US-CO; the data names it by its name.
const ID_OF = Object.fromEntries(UNITED_STATES.features.map(({ properties }) => [properties.name, properties.id]));

const MEASURES = {
  parcels: {
    label: 'Parcels',
    unit: undefined,
    format: 'number',
    title: 'Parcels delivered today by state',
    takeaway: 'California, Texas and Florida take more than a quarter of all parcels.',
  },
  lateShare: {
    label: 'Share late',
    unit: '%',
    format: 'number',
    title: 'Share of parcels that arrive late',
    takeaway: 'Colorado and its neighbors fall behind because of the snow.',
  },
  late: {
    label: 'Late parcels',
    unit: undefined,
    format: 'number',
    title: 'Late parcels by state',
    takeaway: 'Colorado has more late parcels than its size explains.',
  },
};

const toneOf = (onTime) => (onTime >= 95 ? 'success' : onTime >= 92 ? 'warning' : 'error');
const wordOf = (onTime) => (onTime >= 95 ? 'On target' : onTime >= 92 ? 'Below target' : 'Far below target');

const details = ({ state, parcels, onTime, late }) =>
  el(
    'cf-detail-panel',
    { heading: state, headingLevel: 2 },
    facts([
      ['Parcels today', count(parcels)],
      ['On time', `${onTime.toFixed(1)}%`],
      ['Late parcels', count(late)],
      ['Target of 95%', pill(wordOf(onTime), toneOf(onTime))],
    ]),
  );

const ranking = (measure) => {
  const share = measure === 'lateShare';
  const rows = states.toSorted((a, b) => b[measure] - a[measure]).slice(0, 8);
  const top = Math.max(...rows.map((row) => row[measure]));
  return el(
    'cf-card',
    { heading: 'Highest', headingLevel: 2 },
    el('cf-ranked-bar-list', {
      label: MEASURES[measure].title,
      numbered: true,
      items: rows.map((row) => ({
        label: row.state,
        value: share ? `${row[measure].toFixed(1)}%` : count(row[measure]),
        percent: Math.round((row[measure] / top) * 100),
      })),
    }),
  );
};

const mapCard = (measure, show) => {
  const { label, unit, format, title, takeaway } = MEASURES[measure];
  const data = states.map((row) => ({ id: ID_OF[row.state], value: row[measure] }));
  return chartCard(
    { eyebrow: 'Today', heading: title, takeaway, asOf: '9:40 a.m. on November 20, 2026', source: 'Hub scanners' },
    el('cf-region-map', {
      label: title,
      place: 'US',
      maps: { US: UNITED_STATES },
      valueLabel: label,
      format,
      ...(unit ? { unit } : {}),
      size: 'lg',
      data,
      on: {
        'cf-point-focus': ({ detail }) => show(states.find(({ state }) => state === detail?.name)),
      },
    }),
  );
};

export const map = () => {
  const side = el('div', { class: 'cf-stack' });
  const place = el('div');
  const show = (state) => state && side.firstElementChild.replaceWith(details(state));
  const draw = (measure) => {
    side.replaceChildren(details(states.find(({ state }) => state === 'Colorado')), ranking(measure));
    place.replaceChildren(mapCard(measure, show));
  };
  const choice = el(
    'cf-button-group',
    { label: 'Measure', selection: 'single', value: 'lateShare', on: { change: ({ target }) => draw(target.value) } },
    Object.entries(MEASURES).map(([value, { label }]) => el('cf-button', { value }, label)),
  );
  draw('lateShare');
  return [
    el('cf-page-header', { heading: 'Delivery map', lead: 'Point at a state to see how its deliveries go today.' }),
    choice,
    grid('map', place, side),
  ];
};
