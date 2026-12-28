import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { inside } from '../../../../spec-support/user.ts';
import { samples } from './aspect-ratio.samples.ts';
import './aspect-ratio.tsx';

const shapeOf = (host: HTMLElement): string => inside(host, '[part=base]').style.getPropertyValue('--_ratio');

describe('aspect-ratio', () => {
  it('is 16 by 9 unless it is given another shape, and takes any two numbers', async () => {
    const host = await mountElement('cf-aspect-ratio', {}, '<p>A map</p>');
    expect(shapeOf(host)).toBe('16 / 9');
    Object.assign(host, { ratio: '5x2' });
    await rendered();
    expect(shapeOf(host)).toBe('5 / 2');
    expect(host.getAttribute('ratio')).toBe('5x2');
  });

  it('keeps the usual shape when the setting is no shape', async () => {
    expect(shapeOf(await mountElement('cf-aspect-ratio', { ratio: 'wide' }, '<p>A map</p>'))).toBe('16 / 9');
  });
});

checkContract(import.meta.dirname, samples);
