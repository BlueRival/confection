// Implements layouts/list-page/spec.md, spec version 0.2.0. Renders the css-elements list page inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { SlotWatcher } from '../../../shared/slots';
import { textOf } from '../../../shared/language/language';

/**
 * A list page shows a set of records the reader can filter, sort, and page through: a page header with the title and the
 * count, the actions of the page, a row of filters, a live count line, and the results. The eyebrow, the title, and the
 * total are attributes. The actions, the filters, and the results are the content of the slots. The page changes the
 * content of the slots when the reader filters: the results are a `cf-data-table`, and the `empty` slot takes the place of
 * the results when there is nothing to show. A region with nothing in it is not drawn.
 *
 * @slot - The results: normally a `cf-data-table` with a `cf-pagination` in its footer.
 * @slot actions - The actions of the page: a primary action, then secondary ones.
 * @slot filters - The filter controls: `cf-text-input`, `cf-select`, and a `cf-button` to clear them. A control with `type="search"` grows wider.
 * @slot empty - The empty state. It takes the place of the results when it has content.
 * @part base - The page.
 * @part header - The page header.
 * @part actions - The region of the actions.
 * @part filters - The region of the filters, a search landmark.
 * @part results - The region that holds the count line and the results.
 * @part summary - The count line, a polite status.
 * @part empty - The region of the empty state.
 */
@Component({
  tag: 'cf-list-page',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'list-page.css', 'list-page.host.css'],
  shadow: true,
})
export class CfListPage {
  @Element() host!: HTMLElement;

  /** A short line above the heading that names the category. */
  @Prop() eyebrow = '';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** The number of records in all. It shows in brackets after the title. Leave it out to show no count. */
  @Prop() total: number | null = null;
  /** The text that states how many results there are. */
  @Prop() countText = '';
  /** The accessible name of the region that holds the filters. Without it, the text `filters` of the language of the page: "Filters" in English. */
  @Prop() filtersLabel?: string;

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  private renderResults(hasFilters: boolean, hasEmpty: boolean): VNode | null {
    if (!(hasEmpty || this.slots.has())) {
      return null;
    }
    return (
      <div part="results" class="cf-list-page__results">
        {hasFilters || this.countText ? (
          <p part="summary" class="cf-list-page__summary" role="status">
            {this.countText}
          </p>
        ) : null}
        {hasEmpty ? (
          <div part="empty">
            <slot name="empty"></slot>
          </div>
        ) : (
          <slot></slot>
        )}
      </div>
    );
  }

  render(): VNode {
    const hasTotal = this.total !== null && Number.isFinite(Number(this.total));
    const hasFilters = this.slots.has('filters');
    return (
      <div part="base" class="cf-list-page">
        <cf-page-header
          part="header"
          eyebrow={this.eyebrow || undefined}
          heading={hasTotal ? `${this.heading} (${this.total})` : this.heading}
          heading-level={this.headingLevel}
        >
          {this.slots.has('actions') ? (
            <div slot="actions" part="actions" class="cf-list-page__actions">
              <slot name="actions"></slot>
            </div>
          ) : null}
        </cf-page-header>
        {hasFilters ? (
          <div part="filters" class="cf-list-page__filters" role="search" aria-label={this.filtersLabel ?? textOf(this.host, 'filters')}>
            <slot name="filters"></slot>
          </div>
        ) : null}
        {this.renderResults(hasFilters, this.slots.has('empty'))}
      </div>
    );
  }
}
