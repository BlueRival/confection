import { describe, expect, it } from 'vitest';
import { drawn } from '../../../../spec-support/drawn.ts';
import { mount } from '../../../../spec-support/mount.ts';
import './mini-bars.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './mini-bars.samples.ts';

describe('mini-bars', () => {
  it('renders cf-mini-bars with its defaults', async () => {
    const host = await mount('<cf-mini-bars></cf-mini-bars>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('the drawing of mini-bars', () => {
  it('names the drawing with each value, writes "no data" for none, and hides it when decorative', async () => {
    const root = await drawn('cf-mini-bars', { label: 'Logins', data: [{ label: 'Mon', value: 12 }, null, 7], unit: 'x' });
    expect(root.querySelector('svg')?.getAttribute('aria-label')).toBe('Logins: Mon 12 x, No data, 7 x');
    expect([...root.querySelectorAll('title')].map((t) => t.textContent)).toEqual(['Mon: 12 x', '7 x']);
    expect((await drawn('cf-mini-bars', { label: 'Logins', data: [] })).querySelector('svg')?.getAttribute('aria-label')).toBe('Logins: no data');
    expect((await drawn('cf-mini-bars', { data: [] })).querySelector('svg')?.getAttribute('aria-label')).toBe('No data');
    const hidden = (await drawn('cf-mini-bars', { data: [1, 2], decorative: true })).querySelector('svg');
    expect([hidden?.getAttribute('aria-hidden'), hidden?.getAttribute('role'), hidden?.getAttribute('aria-label')]).toEqual(['true', null, null]);
  });

  it('draws one bar for each number, a gap for null, and a base line only when a value is below zero', async () => {
    const plain = await drawn('cf-mini-bars', { data: [3, null, 0, 6] });
    expect(plain.querySelectorAll('.cf-mini-bars__bar')).toHaveLength(3);
    expect(plain.querySelector('.cf-mini-bars__baseline')).toBeNull();
    const below = await drawn('cf-mini-bars', { data: [4, -4] });
    expect(below.querySelectorAll('.cf-mini-bars__bar')).toHaveLength(2);
    expect(below.querySelector('.cf-mini-bars__baseline')?.getAttribute('y1')).toBe('15.5');
  });

  it('draws nothing inside until it has a size and a number, and mutes all but the last bar when asked', async () => {
    expect((await drawn('cf-mini-bars', { data: [1, 2] }, [0, 0])).querySelectorAll('.cf-mini-bars__bar')).toHaveLength(0);
    expect((await drawn('cf-mini-bars', { data: [null, null] })).querySelectorAll('.cf-mini-bars__bar')).toHaveLength(0);
    const same = await drawn('cf-mini-bars', { data: [5, 5, 5], emphasizeLast: true, color: 20 });
    expect(
      [...same.querySelectorAll('.cf-mini-bars__bar')].map((b) => [
        b.classList.contains('cf-mini-bars__bar--muted'),
        b.classList.contains('cf-mini-bars__bar--s8'),
      ]),
    ).toEqual([
      [true, true],
      [true, true],
      [false, true],
    ]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['color', 'emphasizeLast'],
  classes: [
    'cf-mini-bars',
    'cf-mini-bars__bar',
    'cf-mini-bars__bar--muted',
    'cf-mini-bars__bar--s2',
    'cf-mini-bars__bar--s3',
    'cf-mini-bars__bar--s4',
    'cf-mini-bars__bar--s5',
    'cf-mini-bars__bar--s6',
    'cf-mini-bars__bar--s7',
    'cf-mini-bars__bar--s8',
    'cf-mini-bars__baseline',
  ],
});
