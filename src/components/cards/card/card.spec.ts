import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './card.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './card.samples.ts';

describe('card', () => {
  it('renders bx-card with its defaults', async () => {
    const host = await mount('<bx-card></bx-card>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('lets a body of text flow as a sentence, and spaces the blocks of any other body', async () => {
    const isSentence = (host: Element) => host.shadowRoot?.querySelector('[part="body"]')?.classList.contains('bx-card__body--text');
    expect(isSentence(await mount('<bx-card>Read <a href="#guide">the guide</a> before Friday.</bx-card>'))).toBe(true);
    expect(isSentence(await mount('<bx-card><p>Read the guide.</p> <p>Then ask.</p></bx-card>'))).toBe(false);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-card--subtle', 'bx-card__body--text'],
});
