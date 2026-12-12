import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './status-dot.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './status-dot.samples.ts';

describe('status-dot', () => {
  it('renders bx-status-dot with its defaults', async () => {
    const host = await mount('<bx-status-dot></bx-status-dot>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-status-dot--info'],
});
