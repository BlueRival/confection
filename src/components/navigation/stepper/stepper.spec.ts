import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './stepper-step.tsx';
import './stepper.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './stepper.samples.ts';

const TAGS = ['bx-stepper', 'bx-stepper-step'];

describe('stepper', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-stepper with its defaults', async () => {
    const host = await mount('<bx-stepper></bx-stepper>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
});
