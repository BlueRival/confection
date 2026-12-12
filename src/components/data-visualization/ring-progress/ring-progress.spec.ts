import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './ring-progress.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './ring-progress.samples.ts';

describe('ring-progress', () => {
  it('renders bx-ring-progress with its defaults', async () => {
    const host = await mount('<bx-ring-progress></bx-ring-progress>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['size'],
  classes: [
    'bx-ring-progress__arc--s3', 'bx-ring-progress__arc--s4', 'bx-ring-progress__arc--s5', 'bx-ring-progress__arc--s6', 'bx-ring-progress__arc--s7',
    'bx-ring-progress__arc--s8', 'bx-ring-progress__track--s4', 'bx-ring-progress__track--s5', 'bx-ring-progress__track--s6',
    'bx-ring-progress__track--s7', 'bx-ring-progress__track--s8',
  ],
});
