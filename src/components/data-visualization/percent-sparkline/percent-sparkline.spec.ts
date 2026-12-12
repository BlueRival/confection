import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './percent-sparkline.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './percent-sparkline.samples.ts';
import { drawn } from '../../../../spec-support/drawn.ts';

describe('percent-sparkline', () => {
  it('renders bx-percent-sparkline with its defaults', async () => {
    const host = await mount('<bx-percent-sparkline></bx-percent-sparkline>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('percent-sparkline by a person', () => {
  it('names the drawing with its values and the target, and says "no data" without a target line', async () => {
    const root = await drawn('bx-percent-sparkline', { label: 'Backups', data: [90, 95, 99], target: 98 });
    expect(root.querySelector('svg')?.getAttribute('aria-label')).toBe('Backups: from 90% to 99%, low 90%, high 99%, target 98%');
    const none = await drawn('bx-percent-sparkline', { label: 'Backups', data: [null], target: 98 });
    expect(none.querySelector('svg')?.getAttribute('aria-label')).toBe('Backups: no data');
  });

  it('puts the lines for 0 and 100 at the ends of the scale, and the target line at its place between them', async () => {
    const root = await drawn('bx-percent-sparkline', { data: [10, 50, 90], target: 75 }, [120, 40]);
    const y = (selector: string): number[] => [...root.querySelectorAll(selector)].map((line) => Number(line.getAttribute('y1')));
    const [top, bottom] = y('.bx-percent-sparkline__scale').sort((a, b) => a - b);
    const [target] = y('.bx-percent-sparkline__target');
    expect(((bottom ?? 0) - (target ?? 0)) / ((bottom ?? 0) - (top ?? 0))).toBeCloseTo(0.75, 1);
    expect(root.querySelectorAll('.bx-percent-sparkline__target')).toHaveLength(1);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['area', 'color', 'size'],
  classes: ['bx-percent-sparkline--lg', 'bx-percent-sparkline__scale', 'bx-percent-sparkline__target'],
});
