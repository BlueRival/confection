import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './chart-tooltip.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'chart-tooltip.css'), 'utf8');

describe('chart-tooltip', () => {
  it('styles the class cf-chart-tooltip', () => {
    expect(sheet).toMatch(/\.cf-chart-tooltip(?![a-z0-9-])/);
  });
});

// The charts say in their list of styles that they draw a tooltip. The other components of the group that draw data are named in the guidance.
describe('the guidance of chart-tooltip', () => {
  const group = path.join(import.meta.dirname, '..');
  const guidance = fs.readFileSync(path.join(import.meta.dirname, 'chart-tooltip.guidance.md'), 'utf8');
  const parts = ['chart-layout', 'chart-empty-state', 'interactive-legend', 'multi-series-line-chart'];
  const hasNoTooltip = (name: string): boolean => {
    const source = path.join(group, name, `${name}.tsx`);
    return fs.existsSync(source) && !fs.readFileSync(source, 'utf8').includes('chart-tooltip.css');
  };

  it('names every chart that has no tooltip of its own', () => {
    const without = fs.readdirSync(group).filter((name) => hasNoTooltip(name) && !parts.includes(name));
    const told = guidance.split('\n').filter((line) => line.startsWith('- The charts without a tooltip') || line.startsWith('- `echart`'));
    const names = new Set([...told.join(' ').matchAll(/`([a-z-]+)`/gu)].map(([, name = '']) => name));
    names.delete('option');
    expect(names).toEqual(new Set(without));
  });
});

checkContract(import.meta.dirname, samples);
