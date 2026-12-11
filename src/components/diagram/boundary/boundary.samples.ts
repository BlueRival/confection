import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: "Project zone", html: "<svg viewBox=\"0 0 400 150\" width=\"600\" height=\"225\" role=\"img\" aria-label=\"Boundary: Records production project\" focusable=\"false\"><g class=\"bx-boundary\"><rect class=\"bx-boundary__frame\" x=\"10\" y=\"10\" width=\"380\" height=\"130\"></rect><text class=\"bx-boundary__label\" x=\"24\" y=\"30\">Records production project (Records IT team)</text></g></svg>" },
  { name: "Corporate environment", html: "<svg viewBox=\"0 0 400 150\" width=\"600\" height=\"225\" role=\"img\" aria-label=\"Boundary: corporate environment\" focusable=\"false\"><g class=\"bx-boundary bx-boundary--brand\"><rect class=\"bx-boundary__frame\" x=\"10\" y=\"10\" width=\"380\" height=\"130\"></rect><text class=\"bx-boundary__label\" x=\"24\" y=\"30\">Cloud organization (Platform team)</text></g></svg>" },
  { name: "Third-party zone", html: "<svg viewBox=\"0 0 400 150\" width=\"600\" height=\"225\" role=\"img\" aria-label=\"Boundary: Vendor network\" focusable=\"false\"><g class=\"bx-boundary\"><rect class=\"bx-boundary__frame\" x=\"10\" y=\"10\" width=\"380\" height=\"130\"></rect><text class=\"bx-boundary__label\" x=\"24\" y=\"30\">Vendor network (vendor-operated)</text></g></svg>" },
];
