import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './ring-progress.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './ring-progress.samples.ts';

describe('ring-progress', () => {
  it('renders cf-ring-progress with its defaults', async () => {
    const host = await mount('<cf-ring-progress></cf-ring-progress>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: [
    'cf-ring-progress__arc--s3',
    'cf-ring-progress__arc--s4',
    'cf-ring-progress__arc--s5',
    'cf-ring-progress__arc--s6',
    'cf-ring-progress__arc--s7',
    'cf-ring-progress__arc--s8',
    'cf-ring-progress__track--s4',
    'cf-ring-progress__track--s5',
    'cf-ring-progress__track--s6',
    'cf-ring-progress__track--s7',
    'cf-ring-progress__track--s8',
  ],
});
