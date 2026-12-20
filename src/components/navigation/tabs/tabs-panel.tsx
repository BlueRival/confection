// Implements components/tabs/spec.md, spec version 0.1.0. One panel of the tabs.
import { Component, Element, Prop, Watch, h } from '@stencil/core';
import type { IconName } from '../../../shared/icon/icon-paths';

/**
 * One panel of a `cf-tabs`. Its `label` names the tab that shows it. The panel is the tab panel in the
 * accessibility tree, named by its label.
 *
 * @slot - The panel content.
 * @part panel - The padded wrapper around the content.
 */
@Component({
  tag: 'cf-tabs-panel',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'tabs.css', 'tabs-panel.host.css'],
  shadow: true,
})
export class CfTabsPanel {
  @Element() host!: HTMLElement;

  /** The text of the tab that shows the panel. */
  @Prop({ reflect: true }) label?: string;
  /** A count after the label of the tab. */
  @Prop({ reflect: true }) badge?: string;
  /** An icon before the label of the tab. */
  @Prop() iconStart?: IconName;
  /** Turns the tab off: it cannot be used and the keyboard skips it. */
  @Prop({ reflect: true }) disabled = false;
  /** The look of the panel: default or contained. */
  @Prop({ reflect: true }) variant: 'default' | 'contained' = 'default';

  connectedCallback(): void {
    this.host.setAttribute('role', 'tabpanel');
    if (!this.host.hasAttribute('tabindex')) {
      this.host.setAttribute('tabindex', '0');
    }
  }

  componentDidLoad(): void {
    this.syncLabel();
    this.tellTabs();
  }

  @Watch('label')
  labelChanged(): void {
    this.syncLabel();
    this.tellTabs();
  }

  @Watch('badge')
  @Watch('iconStart')
  @Watch('disabled')
  tabChanged(): void {
    this.tellTabs();
  }

  private syncLabel(): void {
    if (this.label) {
      this.host.setAttribute('aria-label', this.label);
    } else {
      this.host.removeAttribute('aria-label');
    }
  }

  // The tabs element draws the tab from these settings, so it redraws when one changes.
  private tellTabs(): void {
    this.host.dispatchEvent(new CustomEvent('cf-tabs-panel-update', { bubbles: true }));
  }

  render() {
    return (
      <div part="panel" class={{ 'cf-tabs__panel': true, 'cf-tabs__panel--contained': this.variant === 'contained' }}>
        <slot></slot>
      </div>
    );
  }
}
