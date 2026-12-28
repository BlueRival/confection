import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { EMAIL_EXAMPLE, emailExample } from '../../spec-support/email-example.ts';
import { EXAMPLE_EMAILS } from '../../spec-support/email-messages.ts';
import { example } from '../examples/email.example.ts';
import { EMAIL_LAYOUTS, renderEmail } from './index.ts';

describe('the example of the emails', () => {
  it('is what the templates give for its messages: after a change, run npm run emails:write', async () => {
    expect(fs.readFileSync(EMAIL_EXAMPLE, 'utf8')).toBe(await emailExample());
  });

  it('shows every layout, with a message that renderEmail takes', () => {
    expect(EXAMPLE_EMAILS.map(({ layout }) => layout).toSorted()).toEqual(EMAIL_LAYOUTS.toSorted());
    expect(EXAMPLE_EMAILS.flatMap(({ layout, message }) => renderEmail(layout, message).problems)).toEqual([]);
  });

  it('is plain HTML: no script, no component, no class, and nothing left of the template', () => {
    for (const { html } of example.samples) {
      expect(html).not.toMatch(/<script|<cf-|\son\w+=|\sclass=|\{\{/);
    }
  });
});
