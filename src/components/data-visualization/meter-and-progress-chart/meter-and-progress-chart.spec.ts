import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './meter-and-progress-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './meter-and-progress-chart.samples.ts';

const TAGS = ['bx-meter-and-progress-chart'];

describe('meter-and-progress-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-meter-and-progress-chart with its defaults', async () => {
    const host = await mount('<bx-meter-and-progress-chart></bx-meter-and-progress-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['color', 'max', 'size'],
  classes: [
    'bx-meter-and-progress-chart__fill', 'bx-meter-and-progress-chart__fill--active', 'bx-meter-and-progress-chart__fill--s2',
    'bx-meter-and-progress-chart__fill--s3', 'bx-meter-and-progress-chart__fill--s4', 'bx-meter-and-progress-chart__fill--s5',
    'bx-meter-and-progress-chart__fill--s6', 'bx-meter-and-progress-chart__fill--s7', 'bx-meter-and-progress-chart__fill--s8',
    'bx-meter-and-progress-chart__target', 'bx-meter-and-progress-chart__target-label', 'bx-meter-and-progress-chart__target-ring',
    'bx-meter-and-progress-chart__track', 'bx-meter-and-progress-chart__track--s2', 'bx-meter-and-progress-chart__track--s3',
    'bx-meter-and-progress-chart__track--s4', 'bx-meter-and-progress-chart__track--s5', 'bx-meter-and-progress-chart__track--s6',
    'bx-meter-and-progress-chart__track--s7', 'bx-meter-and-progress-chart__track--s8',
  ],
});
