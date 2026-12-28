import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { inside, textsOf } from '../../../../spec-support/user.ts';
import './diagram-group.tsx';
import type { Sample } from '../../../../spec-support/sample.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './diagram-group.samples.ts';

const group = (settings: string): Promise<HTMLElement> => mount(`<cf-diagram-group label="Orders" ${settings}></cf-diagram-group>`);

describe('diagram-group', () => {
  it('is a group with the name of its label', async () => {
    const host = await group('detail="Two services"');
    const base = inside(host, '[role="group"]');
    expect([base.getAttribute('aria-labelledby'), base.getAttribute('aria-describedby')]).toEqual(['label', 'detail']);
    expect(textsOf(host, '#label, #detail')).toEqual(['Orders', 'Two services']);
    expect(textsOf(host, '[part="label"], [part="detail"]')).toEqual(['Orders', 'Two services']);
  });

  it('has a color of the brand only for 1 to 8', async () => {
    const colors = [];
    for (const color of ['1', '8', '0', '9']) {
      const host = await group(`color="${color}"`);
      colors.push(inside(host, '[part="base"]').style.getPropertyValue('--_color'));
    }
    expect(colors).toEqual(['var(--cf-color-dataviz-categorical-1)', 'var(--cf-color-dataviz-categorical-8)', '', '']);
  });
});

const dashed: Sample = { name: 'Dashed', tag: 'cf-diagram-group', settings: { label: 'Zone', border: 'dashed' }, html: '' };
checkContract(import.meta.dirname, [...samples.filter(({ tag }) => tag), dashed], {});
