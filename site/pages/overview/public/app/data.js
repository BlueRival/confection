// The made-up data of the sample app: a company that delivers parcels in the United States. The same numbers come out each time, so every reader and
// every test sees the same app.

const START = 20261120;

/** Numbers from 0 to 1 that look random and are always the same. */
export function numbers(seed = START) {
  let state = seed;
  return () => {
    state = (state * 48271) % 2147483647;
    return state / 2147483647;
  };
}

const next = numbers();
const between = (low, high) => Math.round(low + next() * (high - low));
const pick = (list) => list[Math.floor(next() * list.length)];

/** The day that the app shows. */
export const TODAY = '2026-11-20';

/** A day before or after today, as 2026-11-20. */
export const day = (offset) => new Date(Date.UTC(2026, 10, 20 + offset)).toISOString().slice(0, 10);

const SHORT = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
export const shortDate = (date) => SHORT.format(new Date(`${date}T00:00:00Z`));
export const count = (value) => value.toLocaleString('en-US');

// Name, parcels a day in thousands, share on time.
const STATE_LINES = `Alabama 14 95.1|Alaska 3 88.4|Arizona 24 96.2|Arkansas 9 94.8|California 118 96.9|Colorado 21 91.3|Connecticut 12 97.4|Delaware 4 97.0|Florida 71 95.7
Georgia 34 96.1|Hawaii 5 90.2|Idaho 6 94.4|Illinois 41 93.2|Indiana 22 96.4|Iowa 10 95.9|Kansas 10 95.2|Kentucky 14 96.0|Louisiana 14 93.9|Maine 4 95.5|Maryland 20 97.1
Massachusetts 23 97.6|Michigan 32 94.1|Minnesota 18 93.5|Mississippi 8 94.6|Missouri 19 95.4|Montana 3 91.8|Nebraska 6 95.0|Nevada 11 96.6|New Hampshire 4 96.8|New Jersey 31 97.3
New Mexico 6 94.0|New York 64 96.5|North Carolina 34 96.3|North Dakota 2 92.7|Ohio 37 95.8|Oklahoma 12 94.9|Oregon 14 96.7|Pennsylvania 42 96.2|Rhode Island 3 97.5|South Carolina 17 96.0
South Dakota 3 93.8|Tennessee 22 95.6|Texas 96 95.3|Utah 11 92.4|Vermont 2 95.7|Virginia 28 97.0|Washington 26 96.8|West Virginia 5 94.3|Wisconsin 18 94.7|Wyoming 2 90.9`;

export const states = STATE_LINES.split(/[|\n]/u).map((line) => {
  const [, state, parcels, onTime] = /^(.+) (\d+) ([\d.]+)$/u.exec(line);
  return {
    state,
    parcels: Number(parcels) * 1000,
    onTime: Number(onTime),
    lateShare: Math.round(1000 - Number(onTime) * 10) / 10,
    late: Math.round(Number(parcels) * 10 * (100 - Number(onTime))),
  };
});

/** Parcels of today, and the share of them on time. */
export const total = states.reduce((sum, { parcels }) => sum + parcels, 0);
export const onTimeShare = (100 - (states.reduce((sum, { late }) => sum + late, 0) / total) * 100).toFixed(1);

export const hubs = [
  { id: 'den', name: 'Denver', state: 'Colorado', load: 97, status: 'Degraded', manager: 'Maria Santos' },
  { id: 'chi', name: 'Chicago', state: 'Illinois', load: 91, status: 'Degraded', manager: 'James Whitaker' },
  { id: 'dal', name: 'Dallas', state: 'Texas', load: 82, status: 'Operational', manager: 'Omar Haddad' },
  { id: 'atl', name: 'Atlanta', state: 'Georgia', load: 78, status: 'Operational', manager: 'Aiko Tanaka' },
  { id: 'lax', name: 'Los Angeles', state: 'California', load: 74, status: 'Operational', manager: 'Elena Petrova' },
  { id: 'ewr', name: 'Newark', state: 'New Jersey', load: 69, status: 'Operational', manager: 'Priya Nair' },
];

const CUSTOMERS = [
  'Northwind Books',
  'Bright Kitchen',
  'Peak Outdoor',
  'Lumen Lighting',
  'Willow Pharmacy',
  'Fern and Pine',
  'Atlas Tools',
  'Cedar Toys',
  'Blue Door Coffee',
];
const STATUSES = [
  'In transit',
  'In transit',
  'In transit',
  'Out for delivery',
  'Out for delivery',
  'Delivered',
  'Delivered',
  'Delivered',
  'Delayed',
  'Exception',
];

/** The color of each status of a shipment. */
export const TONES = { 'In transit': 'info', 'Out for delivery': 'info', Delivered: 'success', Delayed: 'warning', Exception: 'error' };
const SERVICES = ['Ground', 'Ground', 'Two-day', 'Overnight'];

export const shipments = Array.from({ length: 240 }, (_, index) => {
  const to = pick(states).state;
  const status = pick(STATUSES);
  const due = day(status === 'Delivered' ? -between(0, 6) : between(status === 'Delayed' ? 1 : 0, 4));
  return {
    id: `P-${String(84210 + index * 7)}`,
    customer: pick(CUSTOMERS),
    hub: pick(hubs).name,
    to,
    service: pick(SERVICES),
    status,
    due,
    weight: between(4, 480) / 10,
    value: between(18, 940),
  };
});

/** Parcels of each day for the last 30 days: delivered and planned. */
export const volume = Array.from({ length: 30 }, (_, index) => {
  const weekday = new Date(`${day(index - 29)}T00:00:00Z`).getUTCDay();
  const planned = (weekday === 0 ? 0.55 : weekday === 6 ? 0.78 : 1) * (900000 + index * 5400);
  return { label: day(index - 29), values: { planned: Math.round(planned), delivered: Math.round(planned * (0.955 + next() * 0.07)) } };
});

export const people = [
  ['Dana Ortiz', 'Administrator', 'Operations', true, '9:41 a.m.'],
  ['Maria Santos', 'Hub manager', 'Denver', true, '9:38 a.m.'],
  ['James Whitaker', 'Hub manager', 'Chicago', true, '9:12 a.m.'],
  ['Aiko Tanaka', 'Hub manager', 'Atlanta', true, '8:57 a.m.'],
  ['Omar Haddad', 'Hub manager', 'Dallas', true, '8:44 a.m.'],
  ['Elena Petrova', 'Hub manager', 'Los Angeles', true, '8:02 a.m.'],
  ['Priya Nair', 'Finance', 'Head office', true, '7:55 a.m.'],
  ['Samuel Reed', 'Dispatcher', 'Denver', true, 'Yesterday'],
  ['Grace Lindqvist', 'Read only', 'Head office', false, 'October 28'],
].map(([name, role, team, active, seen], index) => ({
  id: `u${String(index)}`,
  name,
  role,
  team,
  active,
  seen,
  email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
}));

export { between, next };
