// Implements components/accordion/spec.md, spec version 0.1.0. Renders the css-elements accordion inside its shadow root.
import { Component, Element, Prop, State, Watch, forceUpdate, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { mutationObserver } from '../../../shared/observers';
import { textOf } from '../../../shared/language/language';

// The item element as this accordion uses it: its open state and its method.
interface ItemElement extends HTMLElement {
  open: boolean;
  setOpen(open: boolean, emit?: boolean): Promise<void>;
}

const isItem = (node: Node): node is ItemElement => node instanceof HTMLElement && node.localName === 'cf-accordion-item';

/**
 * An accordion is a stack of `cf-accordion-item` sections that each open to show content.
 *
 * @slot - The `cf-accordion-item` children.
 * @fires cf-toggle - An item opened or closed. Bubbles from the item. `detail.open` is the new state.
 * @part base - The list that holds the items.
 * @part controls - The row that holds the show all control.
 * @part toggle-all - The show all and hide all button.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-accordion',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'accordion.css', 'accordion.host.css'],
  shadow: true,
})
export class CfAccordion {
  @Element() host!: HTMLElement;

  /** The heading level of the items, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 3;
  /** Shows a button that opens or closes every item. */
  @Prop({ reflect: true }) showAll = false;
  /** Keeps one item open at a time. */
  @Prop({ reflect: true }) single = false;

  @State() allOpen = false;

  private readonly observer = mutationObserver((records) => this.onMutations(records));

  private items(): ItemElement[] {
    return [...this.host.querySelectorAll(':scope > cf-accordion-item')].filter(isItem);
  }

  connectedCallback(): void {
    this.observer.observe(this.host, { attributes: true, attributeFilter: ['open'], subtree: true });
  }

  disconnectedCallback(): void {
    this.observer.disconnect();
  }

  componentDidLoad(): void {
    this.items().forEach((item) => forceUpdate(item));
    this.enforceSingle();
  }

  @Watch('headingLevel')
  headingLevelChanged(): void {
    this.items().forEach((item) => forceUpdate(item));
  }

  @Watch('single')
  singleChanged(): void {
    this.enforceSingle();
  }

  // With `single`, the item that opened last keeps its section open and the others close.
  private enforceSingle(keep?: ItemElement): void {
    if (!this.single) {
      return;
    }
    const open = this.items().filter((item) => item.open);
    const winner = keep ?? open[0];
    open
      .filter((item) => item !== winner)
      .forEach((item) => {
        void item.setOpen(false, true);
      });
  }

  private updateAllOpen(): void {
    const items = this.items();
    this.allOpen = items.length > 0 && items.every((item) => item.open);
  }

  private onMutations(records: MutationRecord[]): void {
    const opened = records
      .map((r) => r.target)
      .filter((t): t is ItemElement => isItem(t) && t.open)
      .pop();
    this.enforceSingle(opened);
    this.updateAllOpen();
  }

  private readonly handleSlotChange = (): void => {
    this.items().forEach((item) => forceUpdate(item));
    this.enforceSingle();
    this.updateAllOpen();
  };

  private readonly handleToggleAll = (): void => {
    const open = !this.allOpen;
    this.items().forEach((item) => {
      void item.setOpen(open, true);
    });
  };

  private renderControls(): VNode | null {
    if (!this.showAll || this.single) {
      return null;
    }
    return (
      <div class="cf-accordion__controls" part="controls">
        <button
          type="button"
          class="cf-accordion__toggle-all"
          part="toggle-all"
          aria-expanded={this.allOpen ? 'true' : 'false'}
          onClick={this.handleToggleAll}
        >
          {textOf(this.host, this.allOpen ? 'hideAllSections' : 'showAllSections')}
          <Icon name={this.allOpen ? 'chevron-up' : 'chevron-down'} class="cf-accordion__icon" />
        </button>
      </div>
    );
  }

  render(): VNode[] {
    return [
      this.renderControls(),
      <div class="cf-accordion" part="base">
        <slot onSlotchange={this.handleSlotChange}></slot>
      </div>,
    ];
  }
}
