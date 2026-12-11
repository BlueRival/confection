import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './create-resource-flow.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './create-resource-flow.samples.ts';

const TAGS = ['bx-create-resource-flow'];

describe('create-resource-flow', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-create-resource-flow with its defaults', async () => {
    const host = await mount('<bx-create-resource-flow></bx-create-resource-flow>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['primary-button'],
  settings: ['eyebrow', 'form', 'heading', 'lead', 'listLabel', 'view'],
  classes: ['bx-create-resource-flow__errors', 'bx-create-resource-flow__new-badge', 'bx-create-resource-flow__row--new'],
});
