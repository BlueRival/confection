import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Hint under a field",
    html: "<p class=\"bx-helper-text\">Use the 12-digit project number from the console. For example, 483517844487.</p>",
  },
  {
    name: "Note under a heading",
    html: "<p class=\"bx-helper-text\">The platform team reviews each request within 2 business days.</p>",
  },
  {
    name: "Hint for a naming rule",
    html: "<p class=\"bx-helper-text\">Use lowercase letters, digits, and hyphens. The ID cannot change later.</p>",
  },
];
