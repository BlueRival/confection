import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './callout.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './callout.samples.ts';

describe('callout', () => {
  it('renders cf-callout with its defaults', async () => {
    const host = await mount('<cf-callout></cf-callout>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  const bodyOf = (host: Element) => host.shadowRoot?.querySelector('[part="body"]');

  it('lets a body of text flow as a sentence, and spaces the blocks of any other body', async () => {
    const text = await mount('<cf-callout>Read <a href="#guide">the guide</a> before Friday.</cf-callout>');
    const blocks = await mount('<cf-callout><p>Read the guide.</p> <p>Then ask.</p></cf-callout>');
    expect(bodyOf(text)?.classList.contains('cf-callout__body--text')).toBe(true);
    expect(bodyOf(blocks)?.classList.contains('cf-callout__body--text')).toBe(false);
  });
});

checkContract(import.meta.dirname, samples, {
});
