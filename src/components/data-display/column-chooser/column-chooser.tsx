// Implements components/column-chooser/spec.md, spec version 0.1.0. Renders the css-elements column chooser, the
// button, and the checkbox inside its shadow root.
import { Component, Element, Prop, State, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import { pageRoomOf, putBeside, showOnPage } from '../../../shared/page-popup';
import { placePopup } from '../../../shared/popup';
import type { ChooserColumn } from './column-chooser.types';
import type { ButtonShow, MenuAlign } from '../../../shared/setting-types';
import { textOf } from '../../../shared/language/language';
import { fieldChecked } from '../../../shared/event-target';
import { watchPresses } from '../../../shared/outside-press';
import type { PressPath } from '../../../shared/outside-press';

let nextId = 0;

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = {
  columns: [] as ChooserColumn[],
  hidden: [] as string[],
  defaultHidden: [] as string[],
};

/**
 * A button that opens a list of checkboxes that show and hide the columns of a data table. It does not change the
 * table: the page passes the visible columns to the table's `columns`.
 *
 * `columns` is an array of `{ key, label, locked }`. `hidden` is the array of hidden column keys.
 *
 * @fires cf-columns-change - A column was shown or hidden. `detail.hidden` lists the hidden keys and `detail.visible` lists the shown keys, in table order.
 * @part trigger - The button that opens the panel.
 * @part panel - The popover with the checkboxes.
 * @part option - One checkbox row.
 * @part status - The text that counts the shown columns.
 * @part reset - The button that restores the default columns.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-column-chooser',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../actions/button/button.css',
    '../../inputs/checkbox/checkbox.css',
    'column-chooser.css',
    'column-chooser.host.css',
  ],
  shadow: true,
})
export class CfColumnChooser {
  @Element() host!: HTMLElement;

  /** The columns to show, as a list. */
  @Prop({ mutable: true }) columns: ChooserColumn[] = [];
  /** The keys of the columns that are hidden now. */
  @Prop({ mutable: true }) hidden: string[] = [];
  /** The keys of the columns that are hidden after a reset. */
  @Prop({ mutable: true }) defaultHidden: string[] = [];
  /** The text of the button that opens the list. The accessible name when only the icon shows. Without it, the text `columns` of the language of the page: "Columns" in English. */
  @Prop() label?: string;
  /** Which edge of the button the panel lines up with: start or end. It takes the other edge when the panel would run past the side of the window. */
  @Prop({ reflect: true }) align: MenuAlign = 'start';
  /** What the button shows: both, icon, or label. The label stays the accessible name. */
  @Prop({ reflect: true }) show: ButtonShow = 'both';
  /** Whether the panel is open. */
  @Prop({ mutable: true, reflect: true }) open = false;

  @State() _end = false;

  /** A column was shown or hidden. `detail.hidden` lists the hidden keys and `detail.visible` lists the shown keys, in table order. */
  @Event({ eventName: 'cf-columns-change', bubbles: true, composed: true, cancelable: false }) cfColumnsChange!: EventEmitter<{
    hidden: string[];
    visible: string[];
  }>;

  private readonly uid = `cf-column-chooser-${++nextId}`;
  private placedFor = '';

  private stopPresses?: () => void;
  private hidePanel?: () => void;

  private readonly outside = (path: PressPath): void => {
    if (this.open && !path.includes(this.host)) {
      this.open = false;
    }
  };

  connectedCallback(): void {
    this.stopPresses = watchPresses(this.outside);
  }

  disconnectedCallback(): void {
    this.stopPresses?.();
    this.hidePanel?.();
    // An element that joins the page again with its panel open shows it again.
    this.placedFor = '';
  }

  componentWillRender(): void {
    applyDefaults<CfColumnChooser>(this, DEFAULTS);
  }

  // An open panel is measured once for each opening and each `align`, because a closed panel has no size.
  componentDidRender(): void {
    const wanted = this.open ? this.align : '';
    if (wanted === this.placedFor) {
      return;
    }
    this.placedFor = wanted;
    const panel = this.host.shadowRoot?.querySelector<HTMLElement>('.cf-column-chooser__panel');
    const trigger = this.host.shadowRoot?.querySelector('.cf-button');
    this.hidePanel?.();
    this.hidePanel = undefined;
    if (this.open && panel && trigger) {
      // The panel is a popover: the browser draws it in the top layer, where no dialog and no part that scrolls cuts it off.
      this.hidePanel = showOnPage(panel, trigger, () => this.place(panel, trigger));
    }
  }

  // The panel stands under the button, at the edge it asks for, or at the other edge when it would run past a side of the window.
  private place(panel: HTMLElement, trigger: Element): void {
    const room = pageRoomOf(panel);
    const placed = placePopup(panel, trigger, this.align, room.gap);
    putBeside(panel, trigger, { above: false, end: placed.end, ...room });
    this._end = placed.end;
  }

  private visibleKeys(): string[] {
    return this.columns.filter((c) => !this.hidden.includes(c.key)).map((c) => c.key);
  }

  private change(hidden: string[]): void {
    this.hidden = hidden;
    const visible = this.visibleKeys();
    this.cfColumnsChange.emit({ hidden: [...hidden], visible });
  }

  private toggle(column: ChooserColumn, shown: boolean): void {
    this.change(shown ? this.hidden.filter((k) => k !== column.key) : [...this.hidden, column.key]);
  }

  private readonly reset = (): void => {
    this.change([...this.defaultHidden]);
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape' || !this.open) {
      return;
    }
    event.stopPropagation();
    this.open = false;
    this.host.shadowRoot?.querySelector<HTMLElement>('.cf-button')?.focus();
  };

  private readonly handleFocusout = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (this.open && next instanceof Node && !this.host.shadowRoot?.contains(next)) {
      this.open = false;
    }
  };

  private readonly handleTrigger = (): void => {
    this.open = !this.open;
  };

  private renderOption(column: ChooserColumn, visibleCount: number): VNode {
    const shown = !this.hidden.includes(column.key);
    const locked = Boolean(column.locked);
    const lastVisible = shown && visibleCount === 1;
    return (
      <label part="option" class="cf-checkbox">
        <input
          type="checkbox"
          class="cf-checkbox__input"
          checked={shown}
          disabled={locked || lastVisible}
          onChange={(e: Event) => this.toggle(column, fieldChecked(e))}
        />
        <span class="cf-checkbox__box"></span>
        <Icon name="check" class="cf-checkbox__icon cf-checkbox__icon--check" />
        <Icon name="minus" class="cf-checkbox__icon cf-checkbox__icon--minus" />
        <span class="cf-checkbox__label">{column.label}</span>
        {locked ? <span class="cf-checkbox__hint">{textOf(this.host, 'alwaysShown')}</span> : null}
      </label>
    );
  }

  private renderTrigger(): VNode {
    const classes = { 'cf-button': true, 'cf-button--secondary': true, 'cf-button--sm': true, 'cf-button--icon-only': this.show === 'icon' };
    return (
      <button
        part="trigger"
        type="button"
        class={classes}
        aria-expanded={this.open ? 'true' : 'false'}
        aria-controls={`${this.uid}-panel`}
        aria-label={this.show === 'icon' ? (this.label ?? textOf(this.host, 'columns')) : undefined}
        onClick={this.handleTrigger}
      >
        {this.show === 'label' ? null : <Icon name="eye" class="cf-button__icon" />}
        {this.show === 'icon' ? null : <span>{this.label ?? textOf(this.host, 'columns')}</span>}
        {this.show === 'both' ? <Icon name="chevron-down" class="cf-button__icon cf-column-chooser__chevron" /> : null}
      </button>
    );
  }

  render(): VNode {
    const visible = this.visibleKeys();
    const same = this.hidden.length === this.defaultHidden.length && this.hidden.every((k) => this.defaultHidden.includes(k));
    const wrapper = { 'cf-column-chooser': true, 'cf-column-chooser--open': this.open, 'cf-column-chooser--end': this._end };
    return (
      <div class={wrapper} onKeyDown={this.handleKeydown} onFocusout={this.handleFocusout}>
        {this.renderTrigger()}
        <fieldset part="panel" id={`${this.uid}-panel`} class="cf-column-chooser__panel" popover="manual">
          <legend class="cf-column-chooser__legend">{textOf(this.host, 'showColumns')}</legend>
          <div class="cf-column-chooser__list">{this.columns.map((c) => this.renderOption(c, visible.length))}</div>
          <div class="cf-column-chooser__footer">
            <span part="status" class="cf-column-chooser__status" role="status" aria-live="polite">
              {textOf(this.host, 'columnsShown', { count: visible.length, total: this.columns.length })}
            </span>
            <button part="reset" type="button" class="cf-button cf-button--tertiary cf-button--sm" disabled={same} onClick={this.reset}>
              {textOf(this.host, 'resetToDefault')}
            </button>
          </div>
        </fieldset>
      </div>
    );
  }
}
