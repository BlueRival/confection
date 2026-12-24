// Two lists side by side. The user checks items in one list and moves them to the other with a button.
import { AttachInternals, Component, Element, Prop, State, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import { CfListControl } from '../../../shared/list-control';
import { liveChecked } from '../../../shared/live';
import { checkedIn, listsOf } from './transfer-list.helpers';
import type { Lists, Side } from './transfer-list.helpers';
import type { TransferItem } from './transfer-list.types';
import { textOf } from '../../../shared/language/language';
import { targetOf } from '../../../shared/event-target';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { value: [] as string[], items: [] as TransferItem[] };

/**
 * Two lists: what the user can choose from, and what is chosen. The user checks items in one list and moves them to
 * the other with a button. Nothing has to be dragged. The control submits every chosen value under its one `name`.
 *
 * @fires input - When items move from one list to the other.
 * @fires change - When items move from one list to the other.
 * @part group - The fieldset.
 * @part panel - Each of the two lists with its heading.
 * @part heading - The heading of a list.
 * @part count - How many items of a list are checked.
 * @part select-all - The row that checks every item of a list.
 * @part list - The box that holds the items.
 * @part item - Each item.
 * @part input - A native checkbox.
 * @part box - A drawn box.
 * @part label - The label of a checkbox.
 * @part empty - The text of a list with no items.
 * @part actions - The box that holds the two buttons.
 * @part add - The button that moves items to the chosen list.
 * @part remove - The button that moves items back.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-transfer-list',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    '../checkbox/checkbox.css',
    '../../actions/button/button.css',
    'transfer-list.css',
    'transfer-list.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfTransferList extends CfListControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** Every item, each with a value, a label, and optionally a disabled flag that keeps it in its list. */
  @Prop({ mutable: true }) items: TransferItem[] = [];
  /** The heading of the list to choose from. Without it, the text `available` of the language of the page: "Available" in English. */
  @Prop() availableLabel?: string;
  /** The heading of the list of chosen items. Without it, the text `chosen` of the language of the page: "Chosen" in English. */
  @Prop() chosenLabel?: string;

  @State() checked: readonly string[] = [];
  @State() announcement = '';

  override connectedCallback(): void {
    applyDefaults<CfTransferList>(this, DEFAULTS);
    super.connectedCallback();
  }

  componentWillRender(): void {
    applyDefaults<CfTransferList>(this, DEFAULTS);
  }

  // The first checkbox. The validity and the error anchor on it.
  override get control(): HTMLInputElement | null {
    return this.host.shadowRoot?.querySelector<HTMLInputElement>('input') ?? null;
  }

  private get lists(): Lists {
    return listsOf(this.items, this.value);
  }

  private check(values: readonly string[], on: boolean): void {
    const others = this.checked.filter((value) => !values.includes(value));
    this.checked = on ? [...others, ...values] : others;
  }

  // Checking an item does not change the answer, so the page does not hear the input event of the checkbox.
  private readonly keepInside = (event: Event): void => {
    event.stopPropagation();
  };

  private readonly handleItem = (event: Event): void => {
    const input = targetOf(event, HTMLInputElement);
    this.check([input.value], input.checked);
  };

  private move(from: Side): void {
    const moving = checkedIn(this.lists[from], this.checked);
    if (this.disabled || moving.length === 0) {
      return;
    }
    this.setValue(from === 'available' ? [...this.value, ...moving] : this.value.filter((value) => !moving.includes(value)));
    this.check(moving, false);
    const to: Side = from === 'available' ? 'chosen' : 'available';
    this.announcement = textOf(this.host, 'movedTo', { count: moving.length, list: this.headingOf(to), total: this.lists[to].length });
    this.host.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  }

  private headingOf(side: Side): string {
    return side === 'available' ? (this.availableLabel ?? textOf(this.host, 'available')) : (this.chosenLabel ?? textOf(this.host, 'chosen'));
  }

  // The native indeterminate state is a property only, so it is set after each drawing.
  override componentDidRender(): void {
    for (const box of this.host.shadowRoot?.querySelectorAll<HTMLInputElement>('[data-some]') ?? []) {
      box.indeterminate = box.dataset['some'] === 'true';
    }
    super.componentDidRender();
  }

  private renderBox(): VNode[] {
    return [
      <span part="box" class="cf-checkbox__box" aria-hidden="true"></span>,
      <Icon name="check" class="cf-checkbox__icon cf-checkbox__icon--check" />,
      <Icon name="minus" class="cf-checkbox__icon cf-checkbox__icon--minus" />,
    ];
  }

  private renderItem(item: TransferItem, id: string): VNode {
    const checked = !item.disabled && this.checked.includes(item.value);
    return (
      <div part="item" key={item.value} class="cf-checkbox">
        <input
          part="input"
          id={id}
          class="cf-checkbox__input"
          type="checkbox"
          value={item.value}
          checked={checked}
          ref={liveChecked(checked)}
          disabled={this.disabled || item.disabled}
          onInput={this.keepInside}
          onChange={this.handleItem}
        />
        {this.renderBox()}
        <label part="label" class="cf-checkbox__label" htmlFor={id}>
          {item.label}
        </label>
      </div>
    );
  }

  private renderSelectAll(side: Side): VNode {
    const movable = this.lists[side].filter((item) => !item.disabled).map((item) => item.value);
    const count = checkedIn(this.lists[side], this.checked).length;
    const all = count > 0 && count === movable.length;
    const id = `${side}-all`;
    return (
      <div part="select-all" class="cf-checkbox cf-transfer-list__select-all">
        <input
          part="input"
          id={id}
          class="cf-checkbox__input"
          type="checkbox"
          checked={all}
          ref={liveChecked(all)}
          data-some={String(count > 0 && !all)}
          disabled={this.disabled || movable.length === 0}
          onInput={this.keepInside}
          onChange={() => {
            this.check(movable, !all);
          }}
        />
        {this.renderBox()}
        <label part="label" class="cf-checkbox__label" htmlFor={id}>
          {textOf(this.host, 'selectAll')}
        </label>
      </div>
    );
  }

  private renderPanel(side: Side): VNode {
    const list = this.lists[side];
    return (
      <div part="panel" class="cf-transfer-list__panel" role="group" aria-labelledby={`${side}-heading`}>
        <div class="cf-transfer-list__header">
          <div part="heading" id={`${side}-heading`} class="cf-transfer-list__heading">
            {this.headingOf(side)}
          </div>
          <div part="count" class="cf-transfer-list__count">
            {textOf(this.host, 'selectedOf', { count: checkedIn(list, this.checked).length, total: list.length })}
          </div>
        </div>
        {this.renderSelectAll(side)}
        <div part="list" class="cf-transfer-list__list">
          {list.map((item) => this.renderItem(item, `item-${this.items.indexOf(item)}`))}
          {list.length === 0 ? (
            <p part="empty" class="cf-transfer-list__empty">
              {textOf(this.host, 'emptyList')}
            </p>
          ) : null}
        </div>
      </div>
    );
  }

  // A button with nothing to move says so and stays in the tab order, so focus is not lost when the last item moves.
  private renderButton(from: Side): VNode {
    const add = from === 'available';
    const idle = this.disabled || checkedIn(this.lists[from], this.checked).length === 0;
    return (
      <button
        part={add ? 'add' : 'remove'}
        class="cf-button cf-button--secondary cf-transfer-list__button"
        type="button"
        disabled={this.disabled}
        aria-disabled={idle ? 'true' : undefined}
        onClick={() => {
          this.move(from);
        }}
      >
        {add ? null : <Icon name="arrow-left" class="cf-transfer-list__arrow" />}
        {textOf(this.host, add ? 'add' : 'remove')}
        {add ? <Icon name="arrow-right" class="cf-transfer-list__arrow" /> : null}
      </button>
    );
  }

  render(): VNode {
    return (
      <fieldset
        part="group"
        class={{ 'cf-transfer-list': true, 'cf-transfer-list--error': Boolean(this.error) }}
        disabled={this.disabled}
        aria-describedby={this.describedBy}
      >
        {this.renderLabel('legend')}
        <div class="cf-transfer-list__body">
          {this.renderHint()}
          {this.renderError()}
          <div class="cf-transfer-list__panels">
            {this.renderPanel('available')}
            <div part="actions" class="cf-transfer-list__actions">
              {this.renderButton('available')}
              {this.renderButton('chosen')}
            </div>
            {this.renderPanel('chosen')}
          </div>
        </div>
        <p class="cf-visually-hidden-text" aria-live="polite">
          {this.announcement}
        </p>
      </fieldset>
    );
  }
}
