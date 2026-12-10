import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './meter-and-progress-chart.tsx';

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
