import type { IconName } from '../../../shared/icon/icon-paths';

// A cf-tabs-panel as the tabs read it. The panel is a component, so these settings are on the element.
export interface TabsPanelElement extends HTMLElement {
  label?: string;
  badge?: string;
  iconStart?: IconName;
  disabled?: boolean;
  variant?: string;
}
