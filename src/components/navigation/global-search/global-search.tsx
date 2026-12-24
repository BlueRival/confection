// Implements components/global-search/spec.md, spec version 0.1.0. Renders the css-elements global search and the
// button inside its shadow root.
import { Component, Element, Event, Prop, State, Watch, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { values } from '../../../generated/values';
import { spaced } from '../../../shared/words';
import type { SearchOption, SearchSuggestion } from './global-search.types';
import { textOf } from '../../../shared/language/language';
import { targetOf } from '../../../shared/event-target';

const MAX_SUGGESTIONS = 8;
let nextId = 0;

/**
 * The search field of the app header. It suggests results grouped by type and sends the full query to a results page.
 * It follows the Combobox with Listbox Popup pattern of the WAI-ARIA Authoring Practices.
 *
 * `suggestions` is an array of `{ label, type, href, description }`.
 *
 * @fires cf-search-input - The query changed. `detail.query` is the text.
 * @fires cf-search-select - The user chose a suggestion. Cancelable. `detail` is `{ label, type, href }`. Unless canceled, the page goes to `href`.
 * @fires cf-search - The user sent the query. Cancelable. `detail.query` is the text. Unless canceled, the page goes to `action` with the query.
 * @part form - The search form.
 * @part label - The field label.
 * @part field - The bordered area around the input and button.
 * @part input - The combobox input.
 * @part submit - The search button.
 * @part popup - The listbox of suggestions.
 * @part group - One group of suggestions of a type.
 * @part option - One suggestion.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-global-search',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../actions/button/button.css',
    'global-search.css',
    'global-search.host.css',
  ],
  shadow: true,
})
export class CfGlobalSearch {
  @Element() host!: HTMLElement;

  /** The query changed. `detail.query` is the text. */
  @Event({ eventName: 'cf-search-input', bubbles: true, composed: true, cancelable: false }) cfSearchInput!: EventEmitter<{ query: string }>;
  /** The user chose a suggestion. Cancelable. `detail` is `{ label, type, href }`. Unless canceled, the page goes to `href`. */
  @Event({ eventName: 'cf-search-select', bubbles: true, composed: true, cancelable: true }) cfSearchSelect!: EventEmitter<{
    label: string;
    type: string;
    href: string;
  }>;
  /** The user sent the query. Cancelable. `detail.query` is the text. Unless canceled, the page goes to `action` with the query. */
  @Event({ eventName: 'cf-search', bubbles: true, composed: true, cancelable: true }) cfSearch!: EventEmitter<{ query: string }>;

  /** Suggestions to show, as a list. */
  @Prop() suggestions: SearchSuggestion[] = [];
  /** The text typed in the field. */
  @Prop({ mutable: true }) value = '';
  /** The accessible name of the item, read by a screen reader. */
  @Prop() label?: string;
  /** Example text shown while the field is empty. Without it, the text `searchPlaceholder` of the language of the page: "Projects, budgets" in English. */
  @Prop() placeholder?: string;
  /** The address of the results page. The search is sent to it. */
  @Prop() action = '';
  /** The name the value is sent under with a form. */
  @Prop() name = 'q';
  /** How many characters must be typed before suggestions show. */
  @Prop() minChars = 2;
  /** Narrows the suggestions by the typed text. Off means the application sets the suggestions. */
  @Prop() filter = true;
  /** Shows the label above the field. */
  @Prop({ reflect: true }) showLabel = false;
  /** Turns the field off. */
  @Prop({ reflect: true }) disabled = false;
  /** Whether the list of suggestions is open. */
  @Prop({ reflect: true, mutable: true }) open = false;

  @State() _active = -1;

  private readonly uid = `cf-global-search-${++nextId}`;

  // The suggestions shown now, in display order: grouped by type, types in order of first appearance.
  private get shown(): SearchSuggestion[] {
    const query = this.value.trim().toLowerCase();
    if (query.length < this.minChars) {
      return [];
    }
    let list = this.suggestions ?? [];
    if (this.filter) {
      list = list.filter((s) => `${s.label} ${s.description ?? ''}`.toLowerCase().includes(query));
    }
    const types = [...new Set(list.map((s) => s.type ?? ''))];
    return types.flatMap((type) => list.filter((s) => (s.type ?? '') === type)).slice(0, MAX_SUGGESTIONS);
  }

  // The options in order, ending with the "See all results" option.
  private get options(): SearchOption[] {
    return [...this.shown, { all: true, label: textOf(this.host, 'seeAllResults', { text: this.value.trim() }) }];
  }

  private get canOpen(): boolean {
    return this.value.trim().length >= this.minChars;
  }

  // What a screen reader hears about the list: how many suggestions it shows, and nothing while it is closed.
  private status(count: number): string {
    if (!this.open) {
      return '';
    }
    return textOf(this.host, count ? 'suggestionsAvailable' : 'noSuggestions', { count });
  }

  // The same position in another list is another option, so none stays active.
  @Watch('suggestions')
  @Watch('value')
  @Watch('filter')
  forgetActive(): void {
    this._active = -1;
  }

  private move(step: number): void {
    const count = this.options.length;
    if (!this.open) {
      if (!this.canOpen) {
        return;
      }
      this.open = true;
    }
    // The positions are -1 (the input text), then each option.
    const next = this._active + step;
    this._active = next >= count ? -1 : next < -1 ? count - 1 : next;
  }

  private choose(option: SearchOption): void {
    this.open = false;
    this._active = -1;
    const proceed = !this.cfSearchSelect.emit({ label: option.label, type: option.type ?? '', href: option.href ?? '' }).defaultPrevented;
    if (proceed && option.href) {
      window.location.assign(option.href);
    }
  }

  private send(): void {
    const query = this.value.trim();
    if (!query) {
      return;
    }
    this.open = false;
    this._active = -1;
    const proceed = !this.cfSearch.emit({ query }).defaultPrevented;
    if (proceed && this.action) {
      const url = new URL(this.action, window.location.href);
      url.searchParams.set(this.name, query);
      window.location.assign(url);
    }
  }

  private readonly handleInput = (event: Event): void => {
    this.value = targetOf(event, HTMLInputElement).value;
    this.open = this.canOpen;
    this.cfSearchInput.emit({ query: this.value });
  };

  private pressEnter(): void {
    const option = this.options[this._active];
    if (option && !option.all) {
      this.choose(option);
    } else {
      this.send();
    }
  }

  private pressEscape(): void {
    if (this.open) {
      this.open = false;
      this._active = -1;
    } else if (this.value) {
      this.value = '';
      this.cfSearchInput.emit({ query: '' });
    }
  }

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    const { key } = event;
    if (key === 'ArrowDown') {
      event.preventDefault();
      this.move(1);
    } else if (key === 'ArrowUp') {
      event.preventDefault();
      this.move(-1);
    } else if (key === 'Enter') {
      event.preventDefault();
      this.pressEnter();
    } else if (key === 'Escape') {
      event.preventDefault();
      this.pressEscape();
    } else if (key === 'Tab') {
      this.open = false;
      this._active = -1;
    }
  };

  private readonly handleSubmit = (event: Event): void => {
    event.preventDefault();
    this.send();
  };

  private readonly handleFocusin = (): void => {
    if (this.canOpen) {
      this.open = true;
    }
  };

  private readonly handleFocusout = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (!next || !(next instanceof Node) || !this.host.shadowRoot?.contains(next)) {
      this.open = false;
      this._active = -1;
    }
  };

  private readonly keepFocus = (event: Event): void => {
    event.preventDefault();
  };

  private renderOption(option: SearchOption, index: number) {
    const id = `${this.uid}-option-${index}`;
    const selected = index === this._active ? 'true' : 'false';
    if (option.all) {
      return (
        <div
          part="option"
          id={id}
          role="option"
          aria-selected={selected}
          class="cf-global-search__option cf-global-search__all"
          onPointerDown={this.keepFocus}
          onClick={() => this.send()}
        >
          <Icon name="search" class="cf-global-search__all-icon" />
          <span>{option.label}</span>
        </div>
      );
    }
    return (
      <div
        part="option"
        id={id}
        role="option"
        aria-selected={selected}
        class="cf-global-search__option"
        onPointerDown={this.keepFocus}
        onClick={() => this.choose(option)}
      >
        <span class="cf-global-search__option-title">{option.label}</span>
        {option.description ? <span class="cf-global-search__option-detail">{option.description}</span> : null}
      </div>
    );
  }

  private renderGroups(shown: SearchSuggestion[]) {
    if (!shown.length) {
      return <div class="cf-global-search__empty">{textOf(this.host, 'noSuggestionsHint')}</div>;
    }
    const types = [...new Set(shown.map((s) => s.type ?? ''))];
    let index = -1;
    return types.map((type, g) => (
      <div part="group" class="cf-global-search__group" role="group" aria-labelledby={type ? `${this.uid}-group-${g}` : undefined}>
        {type ? (
          <div id={`${this.uid}-group-${g}`} class="cf-global-search__group-label" role="presentation">
            {type}
          </div>
        ) : null}
        {shown.filter((s) => (s.type ?? '') === type).map((s) => this.renderOption(s, ++index))}
      </div>
    ));
  }

  render() {
    const shown = this.shown;
    const all = this.options[shown.length];
    const activeId = this.open && this._active >= 0 ? `${this.uid}-option-${this._active}` : undefined;
    return (
      <form
        part="form"
        role="search"
        class={{ 'cf-global-search': true, 'cf-global-search--open': this.open }}
        onSubmit={this.handleSubmit}
        onFocusin={this.handleFocusin}
        onFocusout={this.handleFocusout}
      >
        <label part="label" htmlFor="input" class={this.showLabel ? 'cf-global-search__label' : 'cf-visually-hidden-text'}>
          {this.label ?? textOf(this.host, 'searchService', { name: spaced(values.brand.name, values.brand.serviceName) }).trim()}
        </label>
        <div part="field" class="cf-global-search__field">
          <Icon name="search" class="cf-global-search__icon" />
          <input
            part="input"
            id="input"
            class="cf-global-search__input"
            type="text"
            name={this.name}
            value={this.value}
            placeholder={this.placeholder ?? textOf(this.host, 'searchPlaceholder')}
            autocomplete="off"
            disabled={this.disabled}
            role="combobox"
            aria-expanded={this.open ? 'true' : 'false'}
            aria-controls={`${this.uid}-popup`}
            aria-autocomplete="list"
            aria-activedescendant={activeId}
            onInput={this.handleInput}
            onKeyDown={this.handleKeydown}
          />
          <button
            part="submit"
            type="submit"
            class="cf-button cf-button--primary cf-button--icon-only cf-global-search__submit"
            aria-label={textOf(this.host, 'search')}
            disabled={this.disabled}
          >
            <Icon name="search" class="cf-button__icon" />
          </button>
        </div>
        <div part="popup" id={`${this.uid}-popup`} class="cf-global-search__popup" role="listbox" aria-label={textOf(this.host, 'suggestions')}>
          {this.renderGroups(shown)}
          {all ? this.renderOption(all, shown.length) : null}
        </div>
        <div class="cf-visually-hidden-text" role="status" aria-live="polite">
          {this.status(shown.length)}
        </div>
      </form>
    );
  }
}
