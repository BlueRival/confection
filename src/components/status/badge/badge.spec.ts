import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './badge.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './badge.samples.ts';

const base = (host: HTMLElement): HTMLElement => inside(host, '[part="base"]');

describe('badge', () => {
  it('is empty and neutral with its defaults', async () => {
    const host = await mount('<cf-badge></cf-badge>');
    expect([base(host).className, textsOf(host, '[part="base"]')]).toEqual(['cf-badge', ['']]);
  });

  it('shows a count up to the highest number, and 0 too', async () => {
    const host = await mountElement('cf-badge', { count: 99, label: 'New' });
    expect([textsOf(host, '[part="base"]'), allInside(host, '[part="hidden-text"]').length]).toEqual([['99'], 0]);
    Reflect.set(host, 'count', 0);
    await rendered();
    expect(textsOf(host, '[part="base"]')).toEqual(['0']);
  });

  it('cuts a higher count, and gives a screen reader the whole one with what it counts', async () => {
    const host = await mountElement('cf-badge', { count: 1204 });
    expect([textsOf(host, '[aria-hidden]'), textsOf(host, '[part="hidden-text"]')]).toEqual([['99+'], ['1,204']]);
    Reflect.set(host, 'counts', 'open findings');
    await rendered();
    expect(textsOf(host, '[part="hidden-text"]')).toEqual(['1,204 open findings']);
  });

  it('shows the word when the count is no number', async () => {
    const host = await mountElement('cf-badge', { count: Number.NaN, label: 'New' });
    expect([textsOf(host, '[part="base"]'), base(host).className]).toEqual([['New'], 'cf-badge']);
  });
});

checkContract(import.meta.dirname, samples, { settings: ['label', 'max'] });
