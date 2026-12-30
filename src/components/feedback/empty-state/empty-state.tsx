// What a region shows in place of its content: there is nothing yet, nothing was found, or it failed to load.
import { Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import type { EmptyKind } from '../../../shared/setting-types';
import { SlotWatcher } from '../../../shared/slots';
import { fixesFor, renderClear, renderNoResultsTitle, renderReference, renderRetry, searchedText } from './empty-state.kinds';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { filters: [] as string[], suggestions: [] as string[] };

const ICONS: Readonly<Record<EmptyKind, IconName>> = { empty: 'folder', 'no-results': 'search', error: 'error' };

/**
 * Says why a list, a region or a page has nothing to show, and what to do next. The title is `heading`, the text is the content between the tags, and the
 * buttons go in the `actions` slot.
 *
 * With `kind="no-results"` it writes the title, the text, up to 3 suggestions and the Clear button itself, from `noun`, `query` and `filters`. With
 * `kind="error"` it draws the Try again button, a link to the status of the service, and a line with a reference code, and a screen reader hears it at once.
 *
 * @fires clear - The user pressed Clear search or Clear filters. The page resets the search and the filters.
 * @fires retry - The user pressed Try again. The page repeats the request and sets `retrying` while it runs.
 * @slot - The text: why there is nothing and what happens next, in 1 or 2 sentences.
 * @slot actions - The buttons, after the ones that a kind draws itself.
 * @part base - The empty state.
 * @part art - The circle that holds the icon.
 * @part title - The heading element.
 * @part query - The search text inside the title.
 * @part text - The text region.
 * @part suggestions - The list of suggestions.
 * @part actions - The actions row.
 * @part clear - The Clear button.
 * @part retry - The Try again button.
 * @part status - The link to the status of the service.
 * @part reference - The line that holds the reference code and the time.
 * @part code - The reference code.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-empty-state',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'empty-state.css', 'empty-state.host.css'],
  shadow: true,
})
export class CfEmptyState {
  @Element() host!: HTMLElement;

  /** Why there is nothing: empty (nothing yet), no-results (a search or a filter matched nothing), or error (it failed to load). */
  @Prop({ reflect: true }) kind: EmptyKind = 'empty';
  /** The title. With `kind="no-results"` it writes one itself when this is not set. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. Without it, it is 2, or 1 with `page`. */
  @Prop() headingLevel?: number;
  /** The name of the icon in the circle. Each kind has its own when this is not set. */
  @Prop() iconName?: IconName;
  /** Draws a border around it. */
  @Prop({ reflect: true }) bordered = false;
  /** For a small region such as a chart or a card: a smaller icon and heading, less room around them, and the content in the middle of the height it is given. */
  @Prop({ reflect: true }) compact = false;
  /** It stands for the whole page and not for a region of it: there is more room around it, the heading is of level 1, and an error is no alert. */
  @Prop({ reflect: true }) page = false;
  /** No results: the name of the things that were not found, such as orders. Without it, the text `results` of the language of the page: "results" in English. */
  @Prop() noun?: string;
  /** No results: the text that was searched for. */
  @Prop() query = '';
  /** No results: the filters that are set, as a list of names. */
  @Prop({ mutable: true }) filters: string[] = [];
  /** No results: what was searched, shown when no filters are set. */
  @Prop() searched = '';
  /** What a person can try, as a list. With `kind="no-results"` it suggests something itself when this is not set. */
  @Prop({ mutable: true }) suggestions: string[] = [];
  /** Error: the reference code that a person can give to support. */
  @Prop() reference = '';
  /** Error: the time of the error, shown after the reference code. */
  @Prop() time = '';
  /** Error: the address of the status of the service. Without it there is no link. */
  @Prop() statusHref = '';
  /** Error: shows that the retry is running, and blocks the Try again button. */
  @Prop({ reflect: true }) retrying = false;
  /** The user pressed Clear search or Clear filters. The page resets the search and the filters. */
  @Event({ eventName: 'clear', bubbles: true, composed: true, cancelable: false }) clear!: EventEmitter<void>;
  /** The user pressed Try again. The page repeats the request and sets `retrying` while it runs. */
  @Event({ eventName: 'retry', bubbles: true, composed: true, cancelable: false }) retry!: EventEmitter<void>;

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  componentWillRender(): void {
    applyDefaults<CfEmptyState>(this, DEFAULTS);
  }

  private renderTitle() {
    const title = this.heading || (this.kind === 'no-results' ? renderNoResultsTitle(this) : null);
    const Heading = headingTag(this.headingLevel ?? (this.page ? 1 : 2), 2);
    return title ? (
      <Heading part="title" class="cf-empty-state__title" id="title">
        {title}
      </Heading>
    ) : null;
  }

  private renderText() {
    const text = this.slots.has() ? <slot></slot> : this.kind === 'no-results' ? searchedText(this) : '';
    return text ? (
      <p part="text" class="cf-empty-state__text">
        {text}
      </p>
    ) : null;
  }

  private renderSuggestions() {
    const fixes = this.kind === 'no-results' ? fixesFor(this) : this.suggestions;
    return fixes.length > 0 ? (
      <ul part="suggestions" class="cf-empty-state__suggestions">
        {fixes.map((fix) => (
          <li>{fix}</li>
        ))}
      </ul>
    ) : null;
  }

  private renderActions() {
    const isError = this.kind === 'error';
    const isSearch = this.kind === 'no-results';
    return isError || isSearch || this.slots.has('actions') ? (
      <div part="actions" class="cf-empty-state__actions">
        {isError ? renderRetry(this, () => this.retry.emit()) : null}
        {isSearch ? renderClear(this, () => this.clear.emit()) : null}
        <slot name="actions"></slot>
      </div>
    ) : null;
  }

  render() {
    const isError = this.kind === 'error';
    const classes = {
      'cf-empty-state': true,
      'cf-empty-state--bordered': this.bordered,
      'cf-empty-state--compact': this.compact,
      'cf-empty-state--page': this.page,
      'cf-empty-state--error': isError,
    };
    return (
      <section
        part="base"
        class={classes}
        aria-labelledby={this.heading || this.kind === 'no-results' ? 'title' : undefined}
        role={isError && !this.page ? 'alert' : undefined}
        aria-busy={isError && this.retrying ? 'true' : undefined}
      >
        <span part="art" class="cf-empty-state__art" aria-hidden="true">
          <Icon name={this.iconName ?? ICONS[this.kind] ?? ICONS.empty} class="cf-empty-state__icon" />
        </span>
        {this.renderTitle()}
        {this.renderText()}
        {this.renderSuggestions()}
        {this.renderActions()}
        {isError && this.reference ? renderReference(this) : null}
      </section>
    );
  }
}
