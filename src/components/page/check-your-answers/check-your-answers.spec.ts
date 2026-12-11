import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './check-your-answers-row.tsx';
import './check-your-answers-section.tsx';
import './check-your-answers.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './check-your-answers.samples.ts';

const TAGS = ['bx-check-your-answers', 'bx-check-your-answers-row', 'bx-check-your-answers-section'];

describe('check-your-answers', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-check-your-answers with its defaults', async () => {
    const host = await mount('<bx-check-your-answers></bx-check-your-answers>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['content', 'declaration'],
  slots: ['status'],
  settings: ['declarationError', 'declarationLabel', 'eyebrow', 'heading', 'progress', 'progressLabel'],
  classes: [
    'bx-check-your-answers', 'bx-check-your-answers__action', 'bx-check-your-answers__declaration', 'bx-check-your-answers__empty',
    'bx-check-your-answers__link', 'bx-check-your-answers__list', 'bx-check-your-answers__row', 'bx-check-your-answers__section',
  ],
});
