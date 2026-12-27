import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Paragraph about project structure',
    html: '<p class="cf-body-text">Each team workload runs in its own project inside the team folder. The project holds the workload resources, its service accounts, and its budget. The platform team manages the folder structure, and the workload team manages everything inside the project. Access is granted to groups, and each group maps to a role in the identity provider.</p>',
  },
  {
    name: 'Short paragraph',
    html: '<p class="cf-body-text">Access is granted to groups. Each group maps to a role in the identity provider, and the mapping is reviewed every quarter.</p>',
  },
  {
    name: 'Paragraph about ownership',
    html: '<p class="cf-body-text">The platform team owns the landing zone and the organization policies. The workload team owns the workload, including the code and the data. When a fault crosses that line, the team that finds it opens the ticket, and both teams stay on it until the service runs again.</p>',
  },
];
