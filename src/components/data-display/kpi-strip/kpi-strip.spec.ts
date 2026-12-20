import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './kpi-strip.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, textsOf, inside } from '../../../../spec-support/user.ts';
import { samples } from './kpi-strip.samples.ts';

describe('kpi-strip', () => {
  it('renders cf-kpi-strip with its defaults', async () => {
    const host = await mount('<cf-kpi-strip></cf-kpi-strip>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('names the strip by its period, falls back to Key figures, and marks content blocks as list items', async () => {
    const named = await mountElement('cf-kpi-strip', { period: 'Last 7 days' }, '<cf-stat-block label="A" value="1"></cf-stat-block>');
    expect([inside(named, 'section').getAttribute('aria-label'), textsOf(named, '.cf-kpi-strip__period')]).toEqual(['Last 7 days', ['Last 7 days']]);
    const slot = inside<HTMLSlotElement>(named, 'slot');
    slot.dispatchEvent(new Event('slotchange'));
    expect(named.querySelector('cf-stat-block')?.getAttribute('role')).toBe('listitem');
    const bare = await mountElement('cf-kpi-strip', { items: [{ label: 'Open', value: '17', status: 'x' }] });
    expect([inside(bare, 'section').getAttribute('aria-label'), allInside(bare, '.cf-kpi-strip__period').length, allInside(bare, 'li')]).toEqual([
      'Key figures',
      0,
      expect.any(Array),
    ]);
    expect(textsOf(bare, 'li')[0]).toContain('17');
  });
});

checkContract(import.meta.dirname, samples);
