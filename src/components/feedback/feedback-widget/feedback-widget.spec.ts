import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './feedback-widget.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './feedback-widget.samples.ts';

describe('feedback-widget', () => {
  it('renders bx-feedback-widget with its defaults', async () => {
    const host = await mount('<bx-feedback-widget></bx-feedback-widget>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['thanks'],
  settings: ['answer', 'commentOn', 'maxlength', 'state'],
  classes: ['bx-feedback-widget--sent', 'bx-feedback-widget__thanks', 'bx-feedback-widget__thanks-icon'],
});
