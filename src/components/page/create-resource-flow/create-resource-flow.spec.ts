import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './create-resource-flow.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './create-resource-flow.samples.ts';

describe('create-resource-flow', () => {
  it('renders bx-create-resource-flow with its defaults', async () => {
    const host = await mount('<bx-create-resource-flow></bx-create-resource-flow>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['primary-button'],
  settings: ['eyebrow', 'form', 'heading', 'lead', 'listLabel', 'view'],
  classes: ['bx-create-resource-flow__errors', 'bx-create-resource-flow__new-badge', 'bx-create-resource-flow__row--new'],
});
