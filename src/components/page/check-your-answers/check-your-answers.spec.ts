import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './check-your-answers-row.tsx';
import './check-your-answers-section.tsx';
import './check-your-answers.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './check-your-answers.samples.ts';

describe('check-your-answers', () => {
  it('renders bx-check-your-answers with its defaults', async () => {
    const host = await mount('<bx-check-your-answers></bx-check-your-answers>');
    expect(host.classList.contains('hydrated')).toBe(true);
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
