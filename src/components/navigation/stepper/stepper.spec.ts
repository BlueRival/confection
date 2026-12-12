import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './stepper-step.tsx';
import './stepper.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './stepper.samples.ts';

describe('stepper', () => {
  it('renders bx-stepper with its defaults', async () => {
    const host = await mount('<bx-stepper></bx-stepper>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
});
