// A bx-tabs-panel as the tabs read it. The panel is a component, so these settings are on the element.
export interface TabsPanelElement extends HTMLElement {
  label?: string;
  badge?: string;
  disabled?: boolean;
  variant?: string;
}
