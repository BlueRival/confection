// What the combobox, the multiselect, and the time picker share. It is in a file of its own because Stencil reads the
// settings of a base class only through an import. The three components extend it and add what is theirs.
import { Prop, State, Event, h, getElement } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfTextControl } from '../text-control';
import { Icon } from '../icon/icon';
import { liveValue } from '../live';
import { followAnchor, isDrawn, pageRoomOf, placeOnPage } from '../page-popup';
import { flatten, gather, matches } from './combobox.helpers';
import type { ActiveStart, ComboEntry, ComboFilter, ComboOption } from './combobox.types';
import { textOf } from '../language/language';
import type { NativeControl } from '../field';
import { fieldText } from '../event-target';
import { watchPresses } from '../outside-press';
import type { PressPath } from '../outside-press';

export abstract class CfComboboxBase extends CfTextControl {
  /** The choices, as a list. */
  @Prop() options: ComboEntry[] = [];
  /** A function that gets the typed text and returns the choices, in place of matching in the list. */
  @Prop() filter: ComboFilter | null = null;
  /** Text shown in the empty field. */
  @Prop() placeholder = '';
  /** The text shown when a search finds nothing. Without it, the text `noResults` of the language of the page: "No results found" in English. */
  @Prop() noResultsText?: string;
  /** The text shown while results load. Without it, the text `loadingResults` of the language of the page: "Loading results" in English. */
  @Prop() loadingText?: string;
  /** The text shown when the filter function fails. Without it, the text `resultsFailed` of the language of the page: "Results could not be loaded. Try again." in English. */
  @Prop() filterErrorText?: string;
  /** The name of the value column in the table of the data. */
  @Prop() valueLabel = '';
  /** How long to wait after typing before searching, in milliseconds. */
  @Prop() debounce = 250;
  /** Whether the item is open. */
  @Prop({ reflect: true, mutable: true }) open = false;

  @State() _text = '';
  @State() _query = '';
  @State() _results: ComboOption[] = [];
  @State() _loading = false;
  @State() _failed = false;
  @State() _active = -1;
  @State() _above = false;
  @State() _announce = '';
  /** When the `filter` function fails. `detail.text` is the failure message and `detail.error` is the error. */
  @Event({ eventName: 'cf-filter-error', bubbles: true, composed: true, cancelable: false }) cfFilterError!: EventEmitter<{
    text: string;
    error: Error;
  }>;

  protected editing = false;
  protected chosen: ComboOption | null = null;
  // What the last drawing saw, to find what changed since then.
  protected seenValue: string | undefined;
  private seenOptions: ComboEntry[] | undefined;
  private seenValueLabel: string | undefined;
  private seenOpen = false;
  private seenActive = -1;
  private request = 0;
  private timer = 0;

  private stopPresses?: () => void;
  private anchorDrawn = false;
  private stopFollowing?: () => void;

  private readonly outsidePointer = (path: PressPath): void => {
    if (this.open && !path.includes(this.host)) {
      this.dismiss();
    }
  };

  override connectedCallback(): void {
    super.connectedCallback();
    this.stopPresses = watchPresses(this.outsidePointer);
  }

  disconnectedCallback(): void {
    this.stopPresses?.();
    this.stopFollowing?.();
    clearTimeout(this.timer);
  }

  // Overridden by subclasses that choose many values.
  protected get multiple(): boolean {
    return false;
  }
  protected get inputClasses(): Record<string, boolean> {
    return { 'cf-text-input': true, 'cf-combobox__input': true };
  }
  protected get fieldClass(): string {
    return '';
  }
  protected get wrapperClass(): string {
    return '';
  }
  protected get hasValue(): boolean {
    return this.value !== '' && this.value !== null && this.value !== undefined;
  }
  protected override get isEmpty(): boolean {
    return !this.hasValue && !this._text;
  }
  protected isSelected(option: ComboOption): boolean {
    return this.hasValue && option.value === this.value;
  }
  // Overridden by the combobox: whether the first match is active while a person types, so that Enter chooses it.
  protected get firstIsReady(): boolean {
    return true;
  }
  // Overridden by the combobox: an option that is the typed text itself and not one of the options.
  protected isCustom(_option: ComboOption): boolean {
    return false;
  }
  protected renderTags(): VNode | null {
    return null;
  }
  protected renderSuffix(): VNode | null {
    return null;
  }
  protected renderCount(): VNode | null {
    return null;
  }
  protected renderToggleIcon(): VNode {
    return <Icon name="chevron-down" class="cf-combobox__toggle-icon" />;
  }

  protected get popup(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('.cf-combobox__popup') ?? null;
  }

  // Every option the control knows: the consumer's options and the last results.
  protected get known(): ComboOption[] {
    return flatten([...(this.options ?? []), ...(this.filter ? this._results : [])]);
  }

  // The options in the list now, in the order they show.
  protected get listed(): ComboOption[] {
    let list = this.filter ? flatten(this._results) : flatten(this.options);
    const query = this._query.trim();
    if (!this.filter && query) {
      list = list.filter((o) => matches(o, query));
    }
    return gather(list);
  }

  protected labelOf(value: string): string {
    return this.known.find((o) => o.value === value)?.label ?? (this.chosen?.value === value ? this.chosen.label : this.valueLabel);
  }

  // The text a chosen value shows in the field.
  protected textFor(value: string): string {
    return value ? this.labelOf(value) : '';
  }

  componentWillRender(): void {
    const changed = this.value !== this.seenValue || this.options !== this.seenOptions || this.valueLabel !== this.seenValueLabel;
    if (!this.editing && changed) {
      this._text = this.textFor(this.value);
    }
    this.seenValue = this.value;
    this.seenOptions = this.options;
    this.seenValueLabel = this.valueLabel;
  }

  protected override copyValidity(control: NativeControl): void {
    if (this.error) {
      this.internals.setValidity({ customError: true }, this.error, control);
    } else if (this.required && !this.hasValue) {
      this.internals.setValidity({ valueMissing: true }, textOf(getElement(this), 'chooseOption'), control);
    } else {
      this.internals.setValidity({});
    }
  }

  override componentDidRender(): void {
    super.componentDidRender();
    const opened = this.open !== this.seenOpen;
    const moved = this._active !== this.seenActive;
    this.seenOpen = this.open;
    this.seenActive = this._active;
    if (opened) {
      this.showList();
    }
    // What the list holds changes with every letter, and its height with it, so it takes its place after every drawing.
    this.placeList();
    if ((opened || moved) && this.open && this._active >= 0) {
      this.scrollToActive(opened);
    }
  }

  // The list is a popover: the browser draws it in the top layer of the page, where no dialog and no part that scrolls cuts it off.
  // While it is open it follows the field, which also moves without a scroll: while a dialog around it opens, and when what is above it grows.
  private showList(): void {
    const anchor = this.host.shadowRoot?.querySelector('.cf-combobox__control');
    this.stopFollowing?.();
    if (this.open && anchor) {
      this.popup?.showPopover?.();
      this.anchorDrawn = isDrawn(anchor);
      this.stopFollowing = followAnchor(anchor, () => this.followed(anchor));
    } else {
      this.popup?.hidePopover?.();
    }
  }

  // The field moved. A field that was not drawn and now is, sits in a dialog that just opened: the dialog lies above everything that was open before
  // it, so the list is shown again, which puts it above the dialog.
  private followed(anchor: Element): void {
    const drawn = isDrawn(anchor);
    if (drawn && !this.anchorDrawn) {
      this.popup?.hidePopover?.();
      this.popup?.showPopover?.();
    }
    this.anchorDrawn = drawn;
    this.placeList();
  }

  // Puts the open list under the field, or above it where there is no room below.
  private readonly placeList = (): void => {
    const popup = this.popup;
    const root = this.host.shadowRoot;
    const [anchor, styled] = [root?.querySelector('.cf-combobox__control'), root?.querySelector('.cf-combobox')];
    if (this.open && popup && anchor && styled) {
      this._above = placeOnPage(popup, anchor, pageRoomOf(styled));
    }
  };

  // The list is the part that scrolls. An option's place is counted from the popup, as the place of the list is. A list that
  // just opened centers the active option; after that the option only moves into view.
  private scrollToActive(centered: boolean): void {
    const root = this.host.shadowRoot;
    const option = root?.getElementById(`option-${this._active}`);
    const list = root?.getElementById('listbox');
    if (option && list && centered) {
      list.scrollTop = option.offsetTop - list.offsetTop - (list.clientHeight - option.offsetHeight) / 2;
    } else {
      option?.scrollIntoView({ block: 'nearest' });
    }
  }

  protected firstEnabled(): number {
    return this.listed.findIndex((o) => !o.disabled);
  }

  // Loads the options for the typed text from the consumer's `filter` function. A newer request replaces an older one.
  protected async load(query: string): Promise<void> {
    const filter = this.filter;
    if (!filter) {
      return;
    }
    const request = ++this.request;
    this._loading = true;
    this._failed = false;
    let results: ComboOption[] = [];
    let failure: Error | null = null;
    try {
      results = flatten((await filter(query)) ?? []);
    } catch (error) {
      console.error('cf-combobox: the filter function failed.', error);
      failure = error instanceof Error ? error : new Error(String(error), { cause: error });
    }
    if (request !== this.request) {
      return;
    }
    this._results = failure ? [] : results;
    this._loading = false;
    if (failure) {
      this.fail(failure);
    } else {
      this.listUpdated();
    }
  }

  // The filter function failed: the popup says so, the status region announces it, and the page is told.
  private fail(error: Error): void {
    this._failed = true;
    this._active = -1;
    this._announce = this.filterErrorText ?? textOf(getElement(this), 'resultsFailed');
    this.cfFilterError.emit({ text: this.filterErrorText ?? textOf(getElement(this), 'resultsFailed'), error });
  }

  // Runs after the list changed: highlights the first match while the user types, and announces the count.
  protected listUpdated(): void {
    if (this.editing) {
      this._active = this.firstIsReady ? this.firstEnabled() : -1;
    }
    if (this.open && this.editing) {
      const count = this.listed.length;
      this._announce = count
        ? textOf(getElement(this), 'resultsAvailable', { count })
        : (this.noResultsText ?? textOf(getElement(this), 'noResults'));
    }
  }

  // Opens the list. `active` is the option to highlight: 'selected', 'last', or nothing.
  protected show(active: ActiveStart = 'selected'): void {
    if (this.disabled) {
      return;
    }
    if (!this.open) {
      if (!this.editing) {
        this._query = '';
      }
      this.open = true;
      if (this.filter) {
        void this.load(this._query);
      }
    }
    const list = this.listed;
    if (active === 'last') {
      this._active = list.findLastIndex((o) => !o.disabled);
    } else if (active === 'selected') {
      this._active = list.findIndex((o) => this.isSelected(o));
    }
  }

  protected close(): void {
    this.open = false;
    this._active = -1;
  }

  // Closes the list and keeps what the user typed until focus leaves.
  protected dismiss(): void {
    this.close();
    this.commit();
  }

  private move(step: number): void {
    const list = this.listed;
    if (!list.some((o) => !o.disabled)) {
      return;
    }
    let next = this._active;
    do {
      next = (next + step + list.length) % list.length;
      if (next === this._active) {
        break;
      }
    } while (list[next]?.disabled);
    this._active = next;
  }

  // The option that the typed text names.
  protected optionFor(text: string): ComboOption | undefined {
    return this.known.find((o) => !o.disabled && o.label.toLowerCase() === text.toLowerCase());
  }

  private setValue(value: string): void {
    if (value === this.value) {
      return;
    }
    this.value = value;
    this.internals.setFormValue(this.formValue);
    this.host.dispatchEvent(new globalThis.Event('input', { bubbles: true, composed: true }));
    this.host.dispatchEvent(new globalThis.Event('change', { bubbles: true }));
  }

  // The user chose an option.
  protected pick(option: ComboOption): void {
    this.chosen = option;
    this.editing = false;
    this._query = '';
    this.setValue(option.value);
    // The page may have set another value in answer to the choice: a command palette empties the field.
    this._text = this.value === option.value ? option.label : this.textFor(this.value);
    this.close();
  }

  private choose(option: ComboOption): void {
    if (!option.disabled) {
      this.pick(option);
    }
  }

  // Focus leaves the field: text that names an option chooses it, empty text clears the value, and any other text goes
  // back to the chosen option's name.
  protected commit(): void {
    if (!this.editing) {
      return;
    }
    this.editing = false;
    const text = this._text.trim();
    const exact = text ? this.optionFor(text) : undefined;
    if (exact) {
      this.pick(exact);
    } else if (!text) {
      this.setValue('');
      this._text = '';
    } else {
      this._text = this.textFor(this.value);
    }
    this._query = '';
  }

  // The text of the field changed. This is not the base class's `handleInput`, which a subclass of CfTextControl may not redeclare.
  protected handleTextInput(event: Event): void {
    this.editing = true;
    this._text = fieldText(event);
    this._query = this._text;
    this.open = true;
    if (this.filter) {
      this._loading = true;
      clearTimeout(this.timer);
      this.timer = window.setTimeout(() => {
        void this.load(this._query);
      }, this.debounce);
    } else {
      this.listUpdated();
    }
  }

  private keyArrowDown(event: KeyboardEvent): void {
    event.preventDefault();
    if (event.altKey) {
      this.show('none');
    } else if (!this.open) {
      this.show('selected');
      if (this._active < 0) {
        this._active = this.firstEnabled();
      }
    } else {
      this.move(1);
    }
  }

  private keyArrowUp(event: KeyboardEvent): void {
    event.preventDefault();
    if (event.altKey) {
      this.dismiss();
    } else if (!this.open) {
      this.show('last');
    } else {
      this.move(-1);
    }
  }

  private keyEnter(event: KeyboardEvent): void {
    if (this.open && this._active >= 0) {
      event.preventDefault();
      const option = this.listed[this._active];
      if (option) {
        this.choose(option);
      }
    } else if (!event.isComposing) {
      // No option is active: Enter keeps what the text names, as leaving the field does, and sends the form of the field.
      event.preventDefault();
      this.dismiss();
      this.internals.setFormValue(this.formValue);
      this.form?.requestSubmit();
    }
  }

  // Takes away the value and the typed text.
  protected clear(): void {
    this.close();
    this.editing = true;
    this._text = '';
    this.commit();
  }

  private keyEscape(event: KeyboardEvent): void {
    if (this.open) {
      event.preventDefault();
      event.stopPropagation();
      this.close();
    } else if (this._text) {
      event.preventDefault();
      this.clear();
    }
  }

  protected handleKeydown(event: KeyboardEvent): void {
    const { key } = event;
    if (key === 'ArrowDown') {
      this.keyArrowDown(event);
    } else if (key === 'ArrowUp') {
      this.keyArrowUp(event);
    } else if (key === 'Enter') {
      this.keyEnter(event);
    } else if (key === 'Escape') {
      this.keyEscape(event);
    } else if (key === 'Tab') {
      this.dismiss();
    }
  }

  private handleFocusout(event: FocusEvent): void {
    const next = event.relatedTarget;
    if (next instanceof Node && this.host.shadowRoot?.contains(next)) {
      return;
    }
    this.dismiss();
  }

  private toggle(): void {
    if (this.open) {
      this.close();
    } else {
      this.show('selected');
    }
    this.control?.focus();
  }

  private renderOption(option: ComboOption, index: number): VNode {
    const selected = this.isSelected(option);
    const mark = selected ? <Icon name="check" class="cf-combobox__mark-icon" /> : null;
    return (
      <div
        part="option"
        role="option"
        id={`option-${index}`}
        aria-selected={selected ? 'true' : 'false'}
        aria-disabled={option.disabled ? 'true' : undefined}
        class={{
          'cf-combobox__option': true,
          'cf-combobox__option--active': index === this._active,
          'cf-combobox__option--selected': selected,
          'cf-combobox__option--multiple': this.multiple,
          'cf-combobox__option--custom': this.isCustom(option),
        }}
        onMouseDown={(e: MouseEvent) => e.preventDefault()}
        onClick={() => this.choose(option)}
        onMouseMove={() => {
          if (this._active !== index) {
            this._active = index;
          }
        }}
      >
        {this.multiple ? (
          <span class="cf-combobox__checkbox" aria-hidden="true">
            {mark}
          </span>
        ) : null}
        {option.icon ? <Icon name={option.icon} class="cf-combobox__option-icon" /> : null}
        <span class="cf-combobox__option-text">
          <span class="cf-combobox__option-label">{option.label}</span>
          {option.hint ? <span class="cf-combobox__option-hint">{option.hint}</span> : null}
        </span>
        {this.multiple ? null : (
          <span class="cf-combobox__check" aria-hidden="true">
            {mark}
          </span>
        )}
      </div>
    );
  }

  private renderList(): VNode[] {
    const nodes: VNode[] = [];
    let group: string | undefined;
    this.listed.forEach((option, index) => {
      if (option.group && option.group !== group) {
        nodes.push(
          <div part="group" class="cf-combobox__group" role="presentation">
            {option.group}
          </div>,
        );
      }
      group = option.group;
      nodes.push(this.renderOption(option, index));
    });
    return nodes;
  }

  // Loading comes first, then a failure, then an empty list.
  private messageText(list: readonly ComboOption[]): string {
    if (this._loading) {
      return this.loadingText ?? textOf(getElement(this), 'loadingResults');
    }
    if (this._failed) {
      return this.filterErrorText ?? textOf(getElement(this), 'resultsFailed');
    }
    return list.length === 0 ? (this.noResultsText ?? textOf(getElement(this), 'noResults')) : '';
  }

  private renderInput(): VNode {
    return (
      <input
        part="input"
        id="control"
        class={this.inputClasses}
        type="text"
        role="combobox"
        autocomplete="off"
        aria-autocomplete="list"
        aria-expanded={this.open ? 'true' : 'false'}
        aria-controls="listbox"
        aria-activedescendant={this.open && this._active >= 0 ? `option-${this._active}` : undefined}
        value={this._text}
        ref={liveValue(this._text)}
        placeholder={this.placeholder || undefined}
        aria-required={this.required ? 'true' : undefined}
        disabled={this.disabled}
        aria-invalid={this.shownError ? 'true' : undefined}
        aria-describedby={this.describedBy}
        onInput={(e: Event) => this.handleTextInput(e)}
        onKeyDown={(e: KeyboardEvent) => this.handleKeydown(e)}
      />
    );
  }

  private renderPopup(): VNode {
    const list = this.listed;
    const message = this.messageText(list);
    return (
      <div part="popup" class="cf-combobox__popup" popover="manual">
        <div
          part="listbox"
          id="listbox"
          role="listbox"
          aria-label={this.label}
          aria-multiselectable={this.multiple ? 'true' : undefined}
          class="cf-combobox__listbox"
          hidden={list.length === 0}
        >
          {this.renderList()}
        </div>
        {message ? (
          <p part="message" class="cf-combobox__message" aria-live="off">
            {message}
          </p>
        ) : null}
      </div>
    );
  }

  render(): VNode {
    const wrapper = {
      'cf-combobox': true,
      [this.wrapperClass || 'cf-combobox']: true,
      'cf-combobox--open': this.open,
      'cf-combobox--above': this._above,
    };
    return (
      <div part="field" class={{ 'cf-form-field': true, 'cf-form-field--error': Boolean(this.shownError) }}>
        {this.renderAbove()}
        <div class={wrapper} onFocusout={(e: FocusEvent) => this.handleFocusout(e)}>
          {this.renderBox(
            <div part="control" class={`cf-combobox__control ${this.fieldClass}`}>
              {this.renderTags()}
              {this.renderInput()}
              {this.renderSuffix()}
              <button
                part="toggle"
                type="button"
                tabindex="-1"
                class="cf-combobox__toggle"
                disabled={this.disabled}
                aria-label={textOf(getElement(this), 'showOptions')}
                aria-expanded={this.open ? 'true' : 'false'}
                aria-controls="listbox"
                onMouseDown={(e: MouseEvent) => e.preventDefault()}
                onClick={() => this.toggle()}
              >
                {this.renderToggleIcon()}
              </button>
            </div>,
          )}
          {this.renderPopup()}
        </div>
        {this.renderCount()}
        <p class="cf-visually-hidden-text" role="status">
          {this._announce}
        </p>
      </div>
    );
  }
}
