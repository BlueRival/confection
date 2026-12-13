import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './card.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './card.samples.ts';

describe('card', () => {
  it('renders cf-card with its defaults', async () => {
    const host = await mount('<cf-card></cf-card>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('lets a body of text flow as a sentence, and spaces the blocks of any other body', async () => {
    const isSentence = (host: Element) => host.shadowRoot?.querySelector('[part="body"]')?.classList.contains('cf-card__body--text');
    expect(isSentence(await mount('<cf-card>Read <a href="#guide">the guide</a> before Friday.</cf-card>'))).toBe(true);
    expect(isSentence(await mount('<cf-card><p>Read the guide.</p> <p>Then ask.</p></cf-card>'))).toBe(false);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-card__body--text'],
});
