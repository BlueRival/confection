import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './callout.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './callout.samples.ts';

describe('callout', () => {
  it('renders bx-callout with its defaults', async () => {
    const host = await mount('<bx-callout></bx-callout>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  const bodyOf = (host: Element) => host.shadowRoot?.querySelector('[part="body"]');

  it('lets a body of text flow as a sentence, and spaces the blocks of any other body', async () => {
    const text = await mount('<bx-callout>Read <a href="#guide">the guide</a> before Friday.</bx-callout>');
    const blocks = await mount('<bx-callout><p>Read the guide.</p> <p>Then ask.</p></bx-callout>');
    expect(bodyOf(text)?.classList.contains('bx-callout__body--text')).toBe(true);
    expect(bodyOf(blocks)?.classList.contains('bx-callout__body--text')).toBe(false);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
  classes: ['bx-callout--brand'],
});
