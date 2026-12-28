// Implements layouts/chart-page/spec.md, spec version 0.2.0. Renders the css-elements chart page inside its shadow root.
import { Component, Element, Prop, State, Watch, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { SlotWatcher } from '../../../shared/slots';
import { textOf } from '../../../shared/language/language';

/**
 * A chart page shows several charts of one subject under shared filters. The eyebrow, the title, and the lead text
 * are attributes. The filters are the content of the `filters` slot, normally two or three `cf-select` tags. The
 * `statement` says which period and scope the charts show, and the page announces it when it changes. The charts are
 * `cf-chart-page-item` tags between the tags, each holding a `cf-card` with one `cf-chart-layout`.
 *
 * @slot - The charts, as `cf-chart-page-item` tags.
 * @slot filters - The filter controls. They apply to every chart on the page.
 * @part base - The page. It is a container, so its columns follow its own width.
 * @part header - The page header.
 * @part filters - The filter form.
 * @part statement - The heading that says which period and scope the charts show.
 * @part grid - The grid of charts.
 * @part status - The live region that announces a change of the statement.
 */
@Component({
  tag: 'cf-chart-page',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'chart-page.css', 'chart-page.host.css'],
  shadow: true,
})
export class CfChartPage {
  @Element() host!: HTMLElement;

  /** A short line above the heading that names the category. */
  @Prop() eyebrow = '';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** The opening sentence under the title. */
  @Prop() lead = '';
  /** The heading under the title that states the period and the scope of the charts. */
  @Prop() statement = '';
  /** The label of the filter. Without it, the text `filters` of the language of the page: "Filters" in English. */
  @Prop() filterLabel?: string;

  @State() announcement = '';

  private readonly slots = new SlotWatcher(() => this.host);

  private readonly preventSubmit = (event: Event): void => {
    event.preventDefault();
  };

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  // The first statement is the page as it loads. A later statement is a change that the user made, so it is announced.
  @Watch('statement')
  statementChanged(next: string, previous: string | undefined): void {
    if (previous !== undefined && next) {
      this.announcement = textOf(this.host, 'showingPeriod', { period: next });
    }
  }

  render(): VNode {
    const level = Number(this.headingLevel) || 1;
    const Statement = headingTag(Math.min(6, level + 1), 2);
    return (
      <div part="base" class="cf-chart-page">
        {this.heading ? (
          <cf-page-header
            part="header"
            eyebrow={this.eyebrow || undefined}
            heading={this.heading}
            heading-level={level}
            lead={this.lead || undefined}
          ></cf-page-header>
        ) : null}
        {this.slots.has('filters') ? (
          <form
            part="filters"
            class="cf-chart-page__filters"
            aria-label={this.filterLabel ?? textOf(this.host, 'filters')}
            onSubmit={this.preventSubmit}
          >
            <slot name="filters"></slot>
          </form>
        ) : null}
        {this.statement ? (
          <Statement part="statement" class="cf-chart-page__statement">
            {this.statement}
          </Statement>
        ) : null}
        <div part="grid" class="cf-chart-page__grid">
          <slot></slot>
        </div>
        <p part="status" class="cf-visually-hidden-text" role="status">
          {this.announcement}
        </p>
      </div>
    );
  }
}
