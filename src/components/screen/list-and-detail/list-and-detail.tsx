// Implements layouts/list-and-detail/spec.md, spec version 0.2.0. Renders the css-elements list and detail inside its shadow root.
import { Component, Element, Event, forceUpdate, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { ChildItems, SlotWatcher, itemText } from '../../../shared/slots';
import { isMoveKey, targetValue } from './list-and-detail.helpers';
import type { ListAndDetailView } from './list-and-detail.types';

/**
 * A list and a detail side by side: a list of records on one side and the selected record on the other. Below the wide
 * range only one of them shows, and a back button returns from the detail to the list. The records are
 * `bx-list-and-detail-item` tags between the tags. The detail of the selected record is the content of the default slot,
 * the status next to its title is the `status` slot, and its actions are the `actions` slot. The consumer puts in the
 * detail of the record that `selected` names, and changes it when `bx-select` fires.
 *
 * @slot - The body of the detail: the facts and the sections about the selected record.
 * @slot status - The status of the selected record, shown next to its title, as a status pill.
 * @slot actions - The actions on the selected record. The first one is the primary action.
 * @fires bx-select - The reader chose a record, with the pointer or the keyboard. The detail holds `value`.
 * @fires bx-view-change - The view changed below the wide range. The detail holds `view`, `list` or `detail`.
 * @part base - The layout.
 * @part list-pane - The pane that holds the list header and the list.
 * @part list-header - The header of the list.
 * @part list-title - The heading of the list.
 * @part summary - The count of the records.
 * @part list - The listbox.
 * @part item - One record of the list, an option.
 * @part detail - The pane of the selected record.
 * @part back - The button that returns from the detail to the list.
 * @part detail-header - The header of the detail.
 * @part eyebrow - The line above the title of the detail.
 * @part detail-title - The heading of the detail, which takes focus when the detail view opens.
 * @part actions - The region of the actions.
 * @part empty - The message of the detail when no record is selected.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-list-and-detail',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'list-and-detail.css', '../../cards/card/card.css',
    '../../text-styles/caption-text/caption-text.css', '../../text-styles/eyebrow-label/eyebrow-label.css',
    '../../text-styles/section-heading/section-heading.css', 'list-and-detail.host.css',
  ],
  shadow: true,
})
export class BxListAndDetail {
  @Element() host!: HTMLElement;

  /** The reader chose a record, with the pointer or the keyboard. The detail holds `value`. */
  @Event({ eventName: 'bx-select', bubbles: true, composed: true, cancelable: false }) bxSelect!: EventEmitter<{ value: string }>;
  /** The view changed below the wide range. The detail holds `view`, `list` or `detail`. */
  @Event({ eventName: 'bx-view-change', bubbles: true, composed: true, cancelable: false }) bxViewChange!: EventEmitter<{ view: ListAndDetailView }>;

  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 2;
  /** The line above the list that states how many items there are. */
  @Prop() summary = '';
  /** The accessible name of the layout. The default is the heading. */
  @Prop() label = '';
  /** The value of the selected item. */
  @Prop({ reflect: true, mutable: true }) selected = '';
  /** The pane shown below the wide range: list or detail. */
  @Prop({ reflect: true, mutable: true }) view: ListAndDetailView = 'list';
  /** The text of the link that goes back. */
  @Prop() backLabel = 'Back to the list';
  /** A short line above the heading of the detail pane. */
  @Prop() detailEyebrow = '';
  /** The text shown when there is nothing to show. */
  @Prop() emptyText = 'Select an item to see its details.';
  /** A message announced to screen readers politely, such as the result of an action on a record. */
  @Prop() status = '';

  private readonly items = new ChildItems(() => this.host, 'bx-list-and-detail-item', 'item');
  private readonly slots = new SlotWatcher(() => this.host);
  // Focus that moves once the next draw is done: to the selected option, or to the heading of the detail.
  private pendingFocus: 'selected' | 'detail' | null = null;

  connectedCallback(): void {
    this.items.connect();
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.items.disconnect();
    this.slots.disconnect();
  }

  componentDidRender(): void {
    const task = this.pendingFocus;
    this.pendingFocus = null;
    if (task === 'selected') this.focusSelected();
    else if (task === 'detail' && this.listHidden()) this.focusDetailTitle();
  }

  private listHidden(): boolean {
    const pane = this.host.shadowRoot?.querySelector('.bx-list-and-detail__list-pane');
    return pane ? getComputedStyle(pane).display === 'none' : false;
  }

  private focusSelected(): void {
    const options = [...(this.host.shadowRoot?.querySelectorAll('[role="option"]') ?? [])];
    const selected = options.find((option) => option.getAttribute('aria-selected') === 'true');
    if (selected instanceof HTMLElement) selected.focus();
  }

  private focusDetailTitle(): void {
    const title = this.host.shadowRoot?.querySelector('#detail-title');
    if (title instanceof HTMLElement) title.focus();
  }

  // The focus moves after the next draw. A draw is asked for, so it happens even when nothing else changed.
  private focusAfterRender(task: 'selected' | 'detail'): void {
    this.pendingFocus = task;
    forceUpdate(this.host);
  }

  private setView(view: ListAndDetailView): void {
    if (view === this.view) return;
    this.view = view;
    this.bxViewChange.emit({ view });
  }

  private select(value: string): void {
    if (value === this.selected) return;
    this.selected = value;
    this.bxSelect.emit({ value });
  }

  // Below the wide range the detail is its own view, so focus moves to its heading.
  private openDetail(): void {
    this.setView('detail');
    this.focusAfterRender('detail');
  }

  private choose(value: string): void {
    this.select(value);
    this.openDetail();
  }

  private readonly handleBack = (): void => {
    this.setView('list');
    this.focusAfterRender('selected');
  };

  private readonly handleListKeydown = (event: KeyboardEvent): void => {
    if (isMoveKey(event.key)) {
      event.preventDefault();
      const values = this.items.elements.map((item) => itemText(item, 'value'));
      const target = targetValue(values, this.selected, event.key);
      if (target !== undefined) this.select(target);
      this.focusAfterRender('selected');
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.openDetail();
    }
  };

  // Escape in the detail view returns to the list when the list pane is hidden.
  private readonly handleEscape = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.listHidden()) {
      this.setView('list');
      this.focusAfterRender('selected');
    }
  };

  private renderItem(item: Element, index: number, found: boolean): VNode {
    const value = itemText(item, 'value');
    const isSelected = value === this.selected;
    return (
      <li part="item" class="bx-list-and-detail__item" role="option" aria-selected={isSelected ? 'true' : 'false'}
        tabindex={isSelected || (!found && index === 0) ? '0' : '-1'}
        onClick={() => this.choose(value)}>
        <span class="bx-list-and-detail__item-title" title={itemText(item, 'heading')}>{itemText(item, 'heading')}</span>
        <span class="bx-list-and-detail__item-aside"><slot name={this.items.slotName(index)}></slot></span>
        {itemText(item, 'meta') ? <span class="bx-list-and-detail__item-meta">{itemText(item, 'meta')}</span> : null}
      </li>
    );
  }

  private renderListPane(items: Element[], found: boolean): VNode {
    const Title = headingTag(this.headingLevel, 2);
    return (
      <div part="list-pane" class="bx-list-and-detail__list-pane">
        <div part="list-header" class="bx-list-and-detail__list-header">
          <Title part="list-title" class="bx-card__title" id="list-title">{this.heading}</Title>
          {this.summary ? <span part="summary" class="bx-caption-text">{this.summary}</span> : null}
        </div>
        <ul part="list" class="bx-list-and-detail__list" role="listbox" aria-labelledby="list-title" onKeyDown={this.handleListKeydown}>
          {items.map((item, index) => this.renderItem(item, index, found))}
        </ul>
      </div>
    );
  }

  private renderDetail(found: Element | undefined): VNode | (VNode | null)[] {
    if (!found) return <p part="empty" class="bx-list-and-detail__empty" id="detail-title">{this.emptyText}</p>;
    const Title = headingTag(this.headingLevel, 2);
    const heading = itemText(found, 'heading');
    return [
        <button part="back" class="bx-list-and-detail__back" type="button" onClick={this.handleBack}>
          <Icon name="arrow-left" class="bx-list-and-detail__back-icon" />{this.backLabel}
        </button>,
        <header part="detail-header" class="bx-list-and-detail__detail-header">
          {this.detailEyebrow ? <p part="eyebrow" class="bx-eyebrow-label">{this.detailEyebrow}</p> : null}
          <div class="bx-list-and-detail__detail-title">
            <Title part="detail-title" class="bx-section-heading bx-list-and-detail__heading" id="detail-title" tabindex="-1" title={heading}>{heading}</Title>
            <slot name="status"></slot>
          </div>
        </header>,
        <slot></slot>,
        this.slots.has('actions') ? <div part="actions" class="bx-list-and-detail__actions"><slot name="actions"></slot></div> : null,
    ];
  }

  render(): VNode {
    const items = this.items.elements;
    const found = items.find((item) => itemText(item, 'value') === this.selected);
    return (
      <section part="base" class="bx-list-and-detail" data-view={this.view} aria-label={this.label || this.heading || undefined} onKeyDown={this.handleEscape}>
        {this.renderListPane(items, Boolean(found))}
        <article part="detail" class="bx-list-and-detail__detail" aria-labelledby="detail-title">
          {this.renderDetail(found)}
        </article>
        <p class="bx-visually-hidden-text" role="status">{this.status}</p>
      </section>
    );
  }
}
