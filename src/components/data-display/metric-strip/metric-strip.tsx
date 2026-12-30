// Implements components/metric-strip/spec.md, spec version 0.2.0. Renders the css-elements metric strip inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { statBlockTemplate } from '../../../shared/stat-block/stat-block.helpers';
import type { StatBlockData } from '../../../shared/stat-block/stat-block.types';
import { textOf } from '../../../shared/language/language';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = {
  items: [] as StatBlockData[],
};

/**
 * A metric strip shows 2 to 4 stat blocks in one bordered strip, with the period they share. The stat blocks are
 * `cf-stat-block` tags between the tags, or the `items` property: [{ label, value, direction, sentiment, delta,
 * context, href }]. An entry with an `href` has its label as a link that covers the whole item, as in a drill-down.
 *
 * @slot - The stat blocks, as `cf-stat-block` tags.
 * @part base - The strip. It is a container, so its columns follow its own width.
 * @part period - The period that all items share.
 * @part items - The list that holds the items.
 * @part item - One item of the `items` property.
 * @part context - What the change of an item is compared with.
 * @part delta - The change of an item, with its direction mark and hidden direction text.
 * @part footer - The row of an item that holds the change and the context.
 * @part label - What the number of an item counts or measures. It holds the link when the item has an `href`.
 * @part link - The link of an item, drawn with its `href`.
 * @part unit - The unit after the number of an item.
 * @part value - The number of an item and its unit.
 */
@Component({
  tag: 'cf-metric-strip',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'metric-strip.css',
    '../stat-block/stat-block.css',
    '../drill-down/drill-down.css',
    'metric-strip.host.css',
  ],
  shadow: true,
})
export class CfMetricStrip {
  @Element() host!: HTMLElement;

  /** The period that all items share. It is also the name of the strip for assistive technology. */
  @Prop() period = '';
  /** The entries to show, as a list. */
  @Prop({ mutable: true }) items: StatBlockData[] = [];

  componentWillRender(): void {
    applyDefaults<CfMetricStrip>(this, DEFAULTS);
  }

  // A stat block between the tags is a list item for assistive technology.
  private readonly markItems = (): void => {
    [...this.host.children].forEach((child) => {
      if (!child.hasAttribute('role')) {
        child.setAttribute('role', 'listitem');
      }
    });
  };

  render(): VNode {
    return (
      <section part="base" class="cf-metric-strip" aria-label={this.period || textOf(this.host, 'keyFigures')}>
        {this.period ? (
          <p part="period" class="cf-metric-strip__period">
            {this.period}
          </p>
        ) : null}
        <ul part="items" class="cf-metric-strip__items" role="list">
          {this.items.map((item) => (
            <li part="item" class={{ 'cf-metric-strip__item': true, 'cf-drill-down__item': Boolean(item.href) }}>
              {statBlockTemplate(item, { host: this.host, cover: false })}
            </li>
          ))}
          <slot onSlotchange={this.markItems}></slot>
        </ul>
      </section>
    );
  }
}
