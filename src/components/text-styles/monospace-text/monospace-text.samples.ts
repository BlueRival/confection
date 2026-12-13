import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Project identifier",
    html: "<p class=\"cf-monospace-text\">records-storefront-prod</p>",
  },
  {
    name: "Long resource path",
    html: "<p class=\"cf-monospace-text\">projects/483517844487/locations/region-one/services/records-storefront-api/revisions/records-storefront-api-00042-xaz</p>",
  },
  {
    name: "Command",
    html: "<p class=\"cf-monospace-text\">list-projects --filter=\"labels.team=records\" --format=\"value(projectId)\"</p>",
  },
];
