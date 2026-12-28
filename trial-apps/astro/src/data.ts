export const NAVIGATION = [
  { href: '#overview', label: 'Overview', current: true },
  { href: '#projects', label: 'Projects' },
  { href: '#reports', label: 'Reports' },
];

export const SPEND = [
  { label: 'Records team', value: 58280 },
  { label: 'Storefront', value: 43490 },
  { label: 'Billing', value: 73910 },
  { label: 'Support', value: 29890 },
  { label: 'Platform', value: 24010 },
];
export const BUDGET = [{ value: 60000, label: 'Monthly budget' }];

export const COLUMNS = [
  { key: 'name', label: 'Project', sortable: true },
  { key: 'owner', label: 'Owner', sortable: true },
  { key: 'cost', label: 'Monthly cost', numeric: true, align: 'end' as const },
];
export const PROJECTS = [
  { id: 'p1', name: 'storefront-prod', owner: 'Storefront', cost: '$32,480' },
  { id: 'p2', name: 'records-archive', owner: 'Records team', cost: '$21,920' },
  { id: 'p3', name: 'billing-export', owner: 'Billing', cost: '$48,340' },
  { id: 'p4', name: 'support-desk', owner: 'Support', cost: '$12,115' },
];

export const TEAMS = [
  { value: 'records', label: 'Records team' },
  { value: 'billing', label: 'Billing' },
  { value: 'support', label: 'Support' },
];
