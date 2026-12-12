import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './task-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './task-list.samples.ts';

describe('task-list', () => {
  it('renders bx-task-list with its defaults', async () => {
    const host = await mount('<bx-task-list></bx-task-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['submitHeading'],
  classes: ['bx-task-list__page', 'bx-task-list__task-page'],
});
