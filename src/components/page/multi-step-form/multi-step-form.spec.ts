import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './form-step.tsx';
import './multi-step-form.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './multi-step-form.samples.ts';

describe('multi-step-form', () => {
  it('renders bx-multi-step-form with its defaults', async () => {
    const host = await mount('<bx-multi-step-form></bx-multi-step-form>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: ['', 'done', 'saved'],
  settings: ['backLabel', 'heading', 'progressLabel', 'resumeLabel', 'savedHeading', 'stepLabel', 'view'],
  classes: ['bx-multi-step-form__back'],
});
