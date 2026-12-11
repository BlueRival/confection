import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './code-block.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './code-block.samples.ts';

const TAGS = ['bx-code-block'];

describe('code-block', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-code-block with its defaults', async () => {
    const host = await mount('<bx-code-block></bx-code-block>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['more', 'toggle'],
  slots: [''],
  settings: ['maxLines'],
  classes: [
    'bx-code-block__more', 'bx-code-block__syntax--comment', 'bx-code-block__syntax--keyword', 'bx-code-block__syntax--number',
    'bx-code-block__syntax--property', 'bx-code-block__syntax--tag',
  ],
});
