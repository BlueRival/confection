import type { Sample } from '../../../../spec-support/sample.ts';

const STATES = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'];
const spread = (name: string, i: number): number => ((name.length * 37 + i * 53) % 29) / 29;
const CASES = STATES.map((state, i) => ({ state, value: Math.round((4 + 26 * (0.15 + 0.7 * spread(state, i))) * 10) / 10 }));
const RATE = STATES.map((state, i) => ({ state, value: Math.round((1.2 + 5.8 * spread(state, i + 7)) * 10) / 10 }));
const MISSING = ['Alaska', 'Hawaii', 'Maine', 'Montana', 'Wyoming', 'Vermont'];

export const samples: readonly Sample[] = [
  { name: 'Cases per 1,000 residents', tag: 'cf-choropleth-map', settings: { label: 'Cases per 1,000 residents by state, September 2026', format: 'number', valueLabel: 'Cases per 1,000 residents', data: CASES, summary: 'Case rates vary widely between states.' }, html: '' },
  { name: 'Percent of cases open', tag: 'cf-choropleth-map', settings: { label: 'Share of cases open longer than 30 days by state, September 2026', format: 'percent', valueLabel: 'Cases open longer than 30 days', data: RATE, summary: 'The share of older cases is below 8% in every state.' }, html: '' },
  { name: 'States missing data', tag: 'cf-choropleth-map', settings: { label: 'Cases per 1,000 residents by state, September 2026', format: 'number', valueLabel: 'Cases per 1,000 residents', data: CASES.filter((d) => !MISSING.includes(d.state)), summary: '6 states reported no data for September 2026.' }, html: '' },
];
