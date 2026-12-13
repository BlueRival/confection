import { itemText } from '../../../shared/slots';
import type { OverallStatus } from './status-page.types';

// The overall status is the most severe status of any service. The order here is the order of severity.
const OVERALL: readonly (readonly [string, OverallStatus])[] = [
  ['Outage', { tone: 'error', icon: 'error', title: 'Some services are down' }],
  ['Degraded', { tone: 'warning', icon: 'warning', title: 'Some services are degraded' }],
  ['Maintenance', { tone: 'info', icon: 'info', title: 'Planned maintenance is in progress' }],
  ['Operational', { tone: 'success', icon: 'success', title: 'All systems are operational' }],
];
export const SERVICE_TONE: Readonly<Record<string, string>> = { Operational: 'success', Degraded: 'warning', Outage: 'error', Maintenance: 'info' };
export const STAGE_TONE: Readonly<Record<string, string>> = { Investigating: 'error', Identified: 'warning', Monitoring: 'warning', Resolved: 'success', 'In progress': 'info' };

// The kind of a notice tag: incident unless it says otherwise.
export const kindOf = (notice: Element): string => itemText(notice, 'kind') || 'incident';

// The overall status: the first state of the severity order that any service has. No services, no overall status.
export const overallOf = (services: readonly Element[]): OverallStatus | null => {
  const states = services.map((service) => itemText(service, 'state'));
  return OVERALL.find(([state]) => states.includes(state))?.[1] ?? null;
};
