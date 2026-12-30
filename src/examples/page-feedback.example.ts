import type { Example } from '../../spec-support/sample.ts';

const question = (text: string, value = ''): string => `<span class="cf-label-text">${text}</span>
    <cf-button-group label="${text}" selection="single"${value ? ` value="${value}"` : ''}>
      <cf-button value="yes">Yes</cf-button>
      <cf-button value="no">No</cf-button>
    </cf-button-group>`;

export const example: Example = {
  title: 'Page feedback',
  group: 'Forms',
  description:
    'A question at the end of a page, "Was this page helpful?", with Yes and No, then a place for a comment, then thanks. The question is a `label-text` above a `button-group` that keeps one choice. After No, the page shows a `textarea` and a button under it. After the reader sends, an `inline-message` takes the place of all of it and a screen reader says it. The page listens for `change` on the group, shows the next part, and sends the answer and the comment.',
  samples: [
    {
      name: 'The question',
      html: `<cf-card><div class="cf-stack">
    ${question('Was this page helpful?')}
</div></cf-card>`,
    },
    {
      name: 'After No: a place for a comment',
      html: `<cf-card><div class="cf-stack">
    ${question('Did this guide answer your question?', 'no')}
    <hr class="cf-divider">
    <cf-textarea name="comment" label="How can we improve this page?" optional hint="Do not include personal information such as your password or payment card number." rows="3" maxlength="500"></cf-textarea>
    <div class="cf-cluster"><cf-button>Send feedback</cf-button><cf-button variant="tertiary">Skip</cf-button></div>
</div></cf-card>`,
    },
    {
      name: 'After sending',
      html: `<cf-card><cf-inline-message variant="success" live="status">Thank you for your feedback.</cf-inline-message></cf-card>`,
    },
  ],
};
