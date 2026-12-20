// An email as the library gives it: each layout filled with one message, with the HTML part and the text part.
import { describe, expect, it } from 'vitest';
import { EMAIL_LAYOUTS, MAX_HTML_BYTES, renderEmail } from './index.ts';
import { findUnresolved, resolveTokens, tokenMap } from './token-values.ts';

const link = { url: 'https://example.com/a?b=1&c=2', label: 'See the plan' };
const contact = { text: 'Write to', mailbox: 'help@example.com', phone: '555 0100', hours: '9 to 5' };

// The data of one message that holds every name of every layout.
const message = {
  subject: 'Planned work',
  preheader: 'Tonight',
  account: 'Main account',
  tone: 'warning',
  status: 'In progress',
  timestamp: '9:00',
  title: 'Planned work tonight',
  impact: 'Reports are late.',
  response: 'We move the store.',
  steps: ['Save your work', 'Sign out'],
  lead: 'A short note',
  eyebrow: 'News',
  detail: ['One', 'Two'],
  paragraphs: ['One', 'Two'],
  list: ['First'],
  facts: [{ label: 'Start', value: '22:00' }],
  button: link,
  callout: { tone: 'info', title: 'Note', text: 'Read this', link },
  needsAction: { tone: 'info', title: 'Act', text: 'Now' },
  masthead: 'Weekly',
  issue: '12',
  summary: 'What changed',
  figures: [{ label: 'Orders', value: '40' }],
  items: [{ category: 'Store', url: link.url, title: 'Moved', summary: 'It moved', date: 'May 1' }],
  contact,
  signoff: { team: 'The team', contact: 'Write to', mailbox: 'help@example.com' },
  footer: {
    reason: 'You have an account.',
    reasonLink: link,
    account: 'Example',
    address: '1 Main Street',
    links: [
      { label: 'Terms', url: link.url },
      { label: 'Help', url: '/help' },
    ],
    legal: 'All rights reserved.',
  },
  unsubscribe: { text: 'Too many?', url: link.url, label: 'Stop', preferencesUrl: '/choose', preferencesLabel: 'Choose' },
};

describe('the emails', () => {
  it('each come out of one message with every value in place and nothing that an email client refuses', () => {
    expect(EMAIL_LAYOUTS.length).toBeGreaterThan(0);
    for (const layout of EMAIL_LAYOUTS) {
      const email = renderEmail(layout, message);
      expect(email.problems, layout).toEqual([]);
      expect(email.html, layout).not.toMatch(/var\(|\{\{/);
      expect(email.text, layout).not.toMatch(/[<>{}]|&\w+;/);
    }
  });

  it('say the same in the text part, with addresses that a person can open', () => {
    const { text } = renderEmail('alert-email', message);
    expect(text).toContain('Planned work tonight\n--------------------\n\nReports are late.\n\nStart: 22:00\n');
    expect(text).toContain('1. Save your work\n2. Sign out\n');
    expect(text).toContain('See the plan:\nhttps://example.com/a?b=1&c=2\n');
    expect(text).toContain('Terms: https://example.com/a?b=1&c=2\nHelp: /help\n');
    expect(text).toContain('Too many?\nStop: https://example.com/a?b=1&c=2\nChoose: /choose\n');
  });

  it('keep a reference to a token that a person wrote in the message as words', () => {
    const impact = 'Use var(--cf-space-1) or var(--mine), not VAR(x).';
    const { html, text } = renderEmail('alert-email', { ...message, impact });
    expect(text).toContain(impact);
    expect(findUnresolved(html)).toEqual([]);
  });

  it('leave out the parts that a message does not have', () => {
    const { text } = renderEmail('alert-email', { ...message, steps: [], button: undefined, unsubscribe: undefined });
    expect(text).toContain('No action is required.');
    expect(text).not.toMatch(/See the plan:|Too many/);
  });

  it('say what is wrong: too long, a character that is not plain, a value that is missing, and a tone that has no colors', () => {
    const { problems } = renderEmail('alert-email', { ...message, impact: '\u00e9'.repeat(MAX_HTML_BYTES) });
    expect(problems).toEqual([expect.stringMatching(/^\d+ bytes of HTML is over the 102 KB limit$/), 'the HTML has a non-ASCII character']);
    expect(() => renderEmail('alert-email', { ...message, title: undefined })).toThrow('Template value is missing: title');
    expect(() => renderEmail('alert-email', { ...message, tone: 'loud' })).toThrow('Unknown token: color-status-loud-background');
  });

  it('refuse a message whose raw value leaves a token reference that has no value', () => {
    expect(() => renderEmail('alert-email', { ...message, preheaderPad: 'var(--x, 1px)' })).toThrow(
      'alert-email: 1 var( reference(s) remain, first: var(--x, 1px)',
    );
  });
});

describe('the token values of an email', () => {
  it('are lengths in pixels, quotes that fit in an attribute, and the value behind another name', () => {
    const map = tokenMap({ 'space.1': '0.75rem', 'space.gap': '{space.1}', 'type.body': '"Open Sans", sans-serif', 'space.back': '-.5rem' });
    expect(resolveTokens('a:var(--x-space-gap);b:var( --x-type-body );c:var(--x-space-back)', map)).toBe("a:12px;b:'Open Sans', sans-serif;c:-8px");
  });

  it('name a reference that leads nowhere or back to itself', () => {
    const map = tokenMap({ a: '{b}', b: '{a}' });
    expect(() => resolveTokens('var(--x-a)', map)).toThrow('Token alias loop at a');
    expect(() => resolveTokens('var(--x-none)', map)).toThrow('Unknown token: none');
    expect(findUnresolved('a:var(--x, 1px);b')).toEqual(['var(--x, 1px)']);
  });
});
