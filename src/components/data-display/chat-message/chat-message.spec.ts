import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, heard, inside, textsOf } from '../../../../spec-support/user.ts';
import './chat-message.tsx';
import { samples } from './chat-message.samples.ts';

const mountMessage = (settings: Record<string, string | boolean>, html = 'Text'): Promise<HTMLElement> =>
  mountElement('cf-chat-message', settings, html);

describe('a chat message', () => {
  it('is named by its author and time, also where it does not show them', async () => {
    const host = await mountMessage({ author: 'Mara', time: '9:41 AM', datetime: '2026-10-30T09:41', continued: true });
    const base = inside(host, '[role="article"]');
    const header = inside(host, `#${base.getAttribute('aria-labelledby') ?? ''}`);
    expect([header.textContent, header.classList.contains('cf-visually-hidden-text')]).toEqual(['Mara 9:41 AM', true]);
    expect(inside(host, 'time').getAttribute('datetime')).toBe('2026-10-30T09:41');
    expect(textsOf(await mountMessage({ own: true }), '[part="author"]')).toEqual(['You']);
  });

  it('says that a message was not sent, and tells the page when the user tries again', async () => {
    const host = await mountMessage({ own: true, state: 'failed' });
    const retries = heard(host, 'cf-retry');
    expect(inside(host, '[part="state"]').textContent).toContain('Not sent');
    await click(inside(host, '[part="retry"]'));
    expect(retries).toHaveLength(1);
  });

  it('says that a message is on its way, or still being written', async () => {
    expect(textsOf(await mountMessage({ own: true, state: 'sending' }), '[part="state"]')).toEqual(['Sending']);
    const writing = await mountMessage({ author: 'Mara', state: 'writing' }, '');
    expect(inside(writing, '[part="writing"]').textContent).toBe('Mara is writing');
    expect(inside(writing, '[role="article"]').getAttribute('aria-busy')).toBe('true');
  });
});

checkContract(import.meta.dirname, samples);
