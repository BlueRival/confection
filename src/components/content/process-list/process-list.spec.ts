import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './process-list-step.tsx';
import './process-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './process-list.samples.ts';

describe('process-list', () => {
  it('renders bx-process-list with its defaults', async () => {
    const host = await mount('<bx-process-list></bx-process-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
});
