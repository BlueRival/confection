import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Heading, lead, and an action",
    tag: "bx-page-header",
    settings: {"eyebrow": "Records portal", "heading": "Overview", "lead": "You manage 4 projects for 3 teams. 1 project needs a budget review before November 15, 2026."},
    html: "<bx-button slot=\"actions\" icon-start=\"plus\">Request a project</bx-button>",
  },
  {
    name: "Heading only",
    tag: "bx-page-header",
    settings: {"heading": "Project requests"},
    html: "",
  },
  {
    name: "Second-level heading with two actions",
    tag: "bx-page-header",
    settings: {"eyebrow": "Cost reports", "heading": "Spend by team", "headingLevel": 2, "lead": "Monthly cloud spend for each team, October 2026."},
    html: "<bx-button slot=\"actions\">Export report</bx-button><bx-button slot=\"actions\" variant=\"secondary\">Share</bx-button>",
  },
];
