import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './feedback-widget.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './feedback-widget.samples.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, enter, heard, inside, textsOf } from '../../../../spec-support/user.ts';

describe('feedback-widget', () => {
  it('renders bx-feedback-widget with its defaults', async () => {
    const host = await mount('<bx-feedback-widget></bx-feedback-widget>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const answerWith = (host: HTMLElement, answer: 'yes' | 'no'): Promise<MouseEvent> => click(allInside(host, '[part="choice"]')[answer === 'yes' ? 0 : 1]!);

describe('how a person gives feedback', () => {
  it('sends a yes at once, thanks the person, and puts the focus on the thanks', async () => {
    const host = await mountElement('bx-feedback-widget');
    const sent = heard(host, 'bx-feedback');
    await answerWith(host, 'yes');
    expect([sent, textsOf(host, '[role="status"]')]).toEqual([[{ helpful: true, comment: '' }], ['Thank you for your feedback.']]);
    expect(host.shadowRoot?.activeElement).toBe(inside(host, '[part="thanks"]'));
    expect(allInside(host, '[part="choice"]')).toEqual([]);
  });

  it('asks for a comment after a no, and sends the comment without the space around it', async () => {
    const host = await mountElement('bx-feedback-widget');
    const sent = heard(host, 'bx-feedback');
    await answerWith(host, 'no');
    expect([sent, allInside(host, '[part="choice"]').map((one) => one.getAttribute('aria-pressed'))]).toEqual([[], ['false', 'true']]);
    await enter(inside(host, '[part="comment"]'), '  Add a map  ');
    await click(inside(host, '[part="send"]'));
    expect(sent).toEqual([{ helpful: false, comment: 'Add a map' }]);
  });

  it.each([
    { commentOn: 'both', answer: 'yes', asks: true }, { commentOn: 'none', answer: 'no', asks: false },
  ] as const)('with commentOn $commentOn, a $answer leads to a comment: $asks', async ({ commentOn, answer, asks }) => {
    const host = await mountElement('bx-feedback-widget', { commentOn });
    await answerWith(host, answer);
    expect(allInside(host, '[part="comment"]')).toHaveLength(asks ? 1 : 0);
  });

  it('returns to the question when the page resets it, with no answer and no comment', async () => {
    const host = await mountElement<HTMLElement & { reset(): Promise<void> }>('bx-feedback-widget');
    await answerWith(host, 'no');
    await enter(inside(host, '[part="comment"]'), 'Old text');
    await click(inside(host, '[part="send"]'));
    await host.reset();
    await rendered();
    await answerWith(host, 'no');
    expect([Reflect.get(inside(host, '[part="comment"]'), 'value'), Reflect.get(host, 'answer')]).toEqual(['', 'no']);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['thanks'],
  settings: ['answer', 'commentOn', 'maxlength', 'state'],
  classes: ['bx-feedback-widget--sent', 'bx-feedback-widget__thanks', 'bx-feedback-widget__thanks-icon'],
});
