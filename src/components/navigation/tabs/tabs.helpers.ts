import type { TabsPanelElement } from './tabs.types';

// Whether a child of the tabs is one of its panels.
export const isTabsPanel = (element: Element): element is TabsPanelElement => element.localName === 'cf-tabs-panel';
