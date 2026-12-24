// Implements components/tabs/spec.md, spec version 0.1.0. Renders the css-elements tabs inside its shadow root.
import { Component, Element, Event, Listen, Prop, State, forceUpdate, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { isTabsPanel } from './tabs.helpers';
import type { TabsPanelElement } from './tabs.types';
import { Icon } from '../../../shared/icon/icon';
import { resizeObserver } from '../../../shared/observers';
import { targetOf } from '../../../shared/event-target';

/**
 * A set of tabs that switch between panels of related content. Put one `cf-tabs-panel` for each tab inside it.
 *
 * @slot - The `cf-tabs-panel` elements.
 * @fires cf-tab-change - When the user selects a tab. `detail.index` is the zero-based index of the new tab.
 * @part container - The wrapper around the tab bar and the panels.
 * @part header - The tab bar with its bottom hairline.
 * @part tablist - The scrolling list of tabs.
 * @part tab - One tab.
 * @part icon - The icon before the text of a tab.
 * @part label - The text of a tab.
 * @part badge - The count on a tab.
 */
@Component({
  tag: 'cf-tabs',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'tabs.css', 'tabs.host.css'],
  shadow: true,
})
export class CfTabs {
  @Element() host!: HTMLElement;

  /** The position of the selected tab, counted from 0. */
  @Prop({ reflect: true, mutable: true }) selected = 0;
  /** The look of the tabs and their panels: default or contained. */
  @Prop({ reflect: true }) variant: 'default' | 'contained' = 'default';
  /** Where the tabs stand: horizontal, in a row above the panel, or vertical, in a column beside it. In a narrow space the column stands above the panel. */
  @Prop({ reflect: true }) orientation: 'horizontal' | 'vertical' = 'horizontal';
  /** The accessible name of the list of tabs. */
  @Prop() label?: string;

  @State() _panels: TabsPanelElement[] = [];
  @State() _fadeStart = false;
  @State() _fadeEnd = false;
  /** When the user selects a tab. `detail.index` is the zero-based index of the new tab. */
  @Event({ eventName: 'cf-tab-change', bubbles: true, composed: true, cancelable: false }) cfTabChange!: EventEmitter<{ index: number }>;

  private readonly resize = resizeObserver(() => this.updateFades());
  // What the last drawing saw, to find what changed since then.
  private seen: { panels: TabsPanelElement[]; variant: string; selected: number } | null = null;
  private focusAfterRender: number | null = null;

  @Listen('cf-tabs-panel-update')
  panelUpdated(): void {
    forceUpdate(this.host);
  }

  connectedCallback(): void {
    this.collectPanels();
  }

  disconnectedCallback(): void {
    this.resize.disconnect();
  }

  private list(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('.cf-tabs__list') ?? null;
  }

  private tabs(): HTMLElement[] {
    return [...(this.host.shadowRoot?.querySelectorAll<HTMLElement>('[role="tab"]') ?? [])];
  }

  componentDidLoad(): void {
    const list = this.list();
    if (list) {
      this.resize.observe(list);
    }
    this.updateFades();
  }

  private readonly collectPanels = (): void => {
    this._panels = [...this.host.children].filter(isTabsPanel);
  };

  // If the selected tab is missing or disabled, the first enabled tab is selected.
  componentWillRender(): void {
    if (this._panels.length && !this.enabled(this.selected)) {
      const first = this._panels.findIndex((panel) => !panel.disabled);
      if (first >= 0) {
        this.selected = first;
      }
    }
  }

  // Syncs the panels with the selection after every render.
  componentDidRender(): void {
    const before = this.seen;
    this.seen = { panels: this._panels, variant: this.variant, selected: this.selected };
    this.syncPanels();
    if (!before || before.panels !== this._panels || before.variant !== this.variant) {
      this.updateFades();
    }
    if (!before || before.selected !== this.selected) {
      const moved = before !== null;
      if (moved || this.selected > 0) {
        this.revealSelected(moved);
      }
    }
    if (this.focusAfterRender !== null) {
      this.tabs()[this.focusAfterRender]?.focus({ preventScroll: true });
      this.focusAfterRender = null;
    }
  }

  private syncPanels(): void {
    const tabs = this.tabs();
    this._panels.forEach((panel, i) => {
      panel.hidden = i !== this.selected;
      panel.variant = this.variant;
      // aria-controls reaches from the shadow root out to the light DOM, where browsers allow element references.
      const tab = tabs[i];
      if (tab && 'ariaControlsElements' in tab) {
        Reflect.set(tab, 'ariaControlsElements', [panel]);
      }
    });
  }

  private enabled(index: number): boolean {
    const panel = this._panels[index];
    return panel !== undefined && !panel.disabled;
  }

  // Finds the nearest enabled tab from `from`, moving by `step` and wrapping around the ends. Returns -1 if none.
  private step(from: number, step: number): number {
    const count = this._panels.length;
    for (let n = 1; n <= count; n++) {
      const index = (((from + step * n) % count) + count) % count;
      if (this.enabled(index)) {
        return index;
      }
    }
    return -1;
  }

  private select(index: number, focus = false): void {
    if (!this.enabled(index)) {
      return;
    }
    const changed = index !== this.selected;
    this.selected = index;
    if (focus) {
      if (changed) {
        this.focusAfterRender = index;
      } else {
        this.tabs()[index]?.focus({ preventScroll: true });
      }
    }
    if (changed) {
      this.cfTabChange.emit({ index });
    }
  }

  // The keys that move to the tab before and the tab after.
  private arrows(): readonly [string, string] {
    if (this.orientation === 'vertical') {
      return ['ArrowUp', 'ArrowDown'];
    }
    return getComputedStyle(this.host).direction === 'rtl' ? ['ArrowRight', 'ArrowLeft'] : ['ArrowLeft', 'ArrowRight'];
  }

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    const [back, forward] = this.arrows();
    const tab = targetOf(event, globalThis.Element).closest<HTMLElement>('[role="tab"]');
    const current = Math.max(0, tab ? this.tabs().indexOf(tab) : -1);
    let next = -1;
    if (event.key === forward) {
      next = this.step(current, 1);
    } else if (event.key === back) {
      next = this.step(current, -1);
    } else if (event.key === 'Home') {
      next = this.step(-1, 1);
    } else if (event.key === 'End') {
      next = this.step(this._panels.length, -1);
    } else {
      return;
    }
    event.preventDefault();
    if (next >= 0) {
      this.select(next, true);
    }
  };

  private readonly updateFades = (): void => {
    const list = this.list();
    if (list) {
      const distance = Math.abs(list.scrollLeft);
      this._fadeStart = distance > 1;
      this._fadeEnd = list.scrollWidth - list.clientWidth - distance > 1;
    }
  };

  private revealSelected(animate: boolean): void {
    const tab = this.tabs()[this.selected];
    const smooth = animate && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    tab?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: smooth ? 'smooth' : 'auto' });
  }

  private renderTab(panel: TabsPanelElement, i: number) {
    return (
      <button
        part="tab"
        type="button"
        role="tab"
        class="cf-tabs__tab"
        aria-selected={i === this.selected ? 'true' : 'false'}
        aria-disabled={panel.disabled ? 'true' : undefined}
        tabindex={i === this.selected ? '0' : '-1'}
        onClick={() => this.select(i)}
      >
        {panel.iconStart ? <Icon name={panel.iconStart} class="cf-tabs__icon" /> : null}
        <span part="label" class="cf-tabs__label" data-label={panel.label ?? ''}>
          {panel.label}
        </span>
        {panel.badge ? (
          <span part="badge" class="cf-tabs__badge">
            {panel.badge}
          </span>
        ) : null}
      </button>
    );
  }

  render() {
    const vertical = this.orientation === 'vertical';
    return (
      <div part="container" class={{ 'cf-tabs': true, 'cf-tabs--contained': this.variant === 'contained', 'cf-tabs--vertical': vertical }}>
        <div part="header" class="cf-tabs__header">
          <div
            part="tablist"
            role="tablist"
            aria-label={this.label || undefined}
            aria-orientation={vertical ? 'vertical' : undefined}
            class={{ 'cf-tabs__list': true, 'cf-tabs__list--fade-start': this._fadeStart, 'cf-tabs__list--fade-end': this._fadeEnd }}
            onKeyDown={this.handleKeydown}
            onScroll={this.updateFades}
          >
            {this._panels.map((panel, i) => this.renderTab(panel, i))}
          </div>
        </div>
        <slot onSlotchange={this.collectPanels}></slot>
      </div>
    );
  }
}
