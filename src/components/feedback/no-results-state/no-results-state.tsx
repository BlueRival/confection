// Implements components/no-results-state/spec.md, spec version 0.2.0. Renders the css-elements no results state inside its shadow root.
import type { TextKey } from '../../../shared/language/english';
import { Component, Element, Fragment, Prop, Event, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { textOf } from '../../../shared/language/language';

// The suggestions the tag shows when the page gives none: fixes for the search text first, then for the filters.
const SUGGESTIONS = {
  query: ['checkSpelling', 'shorterTerm', 'differentWord'] as TextKey[],
  filters: ['removeAFilter', 'widerFilter', 'checkAccess'] as TextKey[],
};

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { filters: [] as string[], suggestions: [] as string[] };

/**
 * A no results state tells the user that a search or a set of filters matched nothing, and offers to change them. The
 * tag builds the title, the text, the list of fixes, and the Clear button from `noun`, `query`, and `filters`. A
 * query is shown as typed and cut at 60 characters. The `actions` slot holds extra buttons beside the Clear button.
 *
 * @fires clear - The user selected Clear search or Clear filters. The page resets the search and the filters.
 * @slot actions - Extra buttons beside the Clear button.
 * @part base - The no results state.
 * @part art - The circle that holds the search icon.
 * @part title - The heading element.
 * @part query - The query inside the title.
 * @part text - The sentence that names the filters, or what was searched.
 * @part suggestions - The list of fixes.
 * @part actions - The actions row.
 * @part clear - The Clear button.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-no-results-state',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../empty-state/empty-state.css',
    'no-results-state.css',
    'no-results-state.host.css',
  ],
  shadow: true,
})
export class CfNoResultsState {
  @Element() host!: HTMLElement;

  /** The name of the things that were not found, such as results or orders. Without it, the text `results` of the language of the page: "results" in English. */
  @Prop() noun?: string;
  /** The text that was searched for. */
  @Prop() query = '';
  /** What was searched, shown when no filters are set. */
  @Prop() searched = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 2;
  /** The filters that are set, as a list of names. */
  @Prop({ mutable: true }) filters: string[] = [];
  /** Suggestions to show, as a list. */
  @Prop({ mutable: true }) suggestions: string[] = [];
  /** The user selected Clear search or Clear filters. The page resets the search and the filters. */
  @Event({ eventName: 'clear', bubbles: true, composed: true, cancelable: false }) clear!: EventEmitter<void>;

  componentWillRender(): void {
    applyDefaults<CfNoResultsState>(this, DEFAULTS);
  }

  private readonly handleClear = (): void => {
    this.clear.emit();
  };

  private fixes(): string[] {
    if (this.suggestions.length) {
      return this.suggestions;
    }
    const filters = this.filters.length;
    return [...(this.query ? SUGGESTIONS.query.slice(0, filters ? 1 : 3) : []), ...(filters ? SUGGESTIONS.filters.slice(0, this.query ? 1 : 3) : [])]
      .slice(0, 3)
      .map((key) => textOf(this.host, key));
  }

  private renderTitle() {
    const shown = this.query.length > 60 ? `${this.query.slice(0, 60)}...` : this.query;
    const query = (
      <span part="query" class="cf-no-results-state__query">
        "{shown}"
      </span>
    );
    const [before, after] = textOf(
      this.host,
      !this.query ? 'noneMatchFilters' : this.filters.length ? 'noneMatchQueryAndFilters' : 'noneMatchQuery',
      { noun: this.noun ?? textOf(this.host, 'results') },
    ).split('{query}');
    return (
      <Fragment>
        {before}
        {this.query ? query : null}
        {after}
      </Fragment>
    );
  }

  render() {
    const Heading = headingTag(this.headingLevel, 2);
    const searchOnly = this.query && !this.filters.length;
    const text = this.filters.length
      ? `${this.filters.join(' and ')}.`
      : this.searched
        ? textOf(this.host, 'weSearched', { place: this.searched })
        : '';
    const fixes = this.fixes();
    return (
      <section part="base" class="cf-empty-state cf-empty-state--bordered" aria-labelledby="title">
        <span part="art" class="cf-empty-state__art" aria-hidden="true">
          <Icon name="search" class="cf-empty-state__icon" />
        </span>
        <Heading part="title" class="cf-empty-state__title" id="title">
          {this.renderTitle()}
        </Heading>
        {text ? (
          <p part="text" class="cf-empty-state__text">
            {text}
          </p>
        ) : null}
        {fixes.length ? (
          <ul part="suggestions" class="cf-no-results-state__suggestions">
            {fixes.map((fix) => (
              <li>{fix}</li>
            ))}
          </ul>
        ) : null}
        <div part="actions" class="cf-empty-state__actions">
          <cf-button part="clear" variant={searchOnly ? 'secondary' : 'primary'} onClick={this.handleClear}>
            {textOf(this.host, searchOnly ? 'clearSearch' : 'clearFilters')}
          </cf-button>
          <slot name="actions"></slot>
        </div>
      </section>
    );
  }
}
