import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './calendar.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './calendar.samples.ts';

describe('calendar', () => {
  it('renders bx-calendar with its defaults', async () => {
    const host = await mount('<bx-calendar></bx-calendar>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-calendar__cell--preview'],
});
