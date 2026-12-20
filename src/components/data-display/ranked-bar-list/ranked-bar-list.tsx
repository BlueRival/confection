// Implements components/ranked-bar-list/spec.md, spec version 0.2.0. Renders the css-elements ranked bar list inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import type { RankedBarItem } from './ranked-bar-list.types';
import { textOf } from '../../../shared/language/language';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = {
  items: [] as RankedBarItem[],
};

/**
 * A ranked bar list compares items on one measure: each item has a label, a value, and a bar as wide as its share of the
 * largest item. The list order is the rank order. The items are a property: `items` is [{ label, value, percent }]. The
 * value is the figure with its unit, and the percent is the bar width from 0 to 100, where the largest item is 100.
 *
 * @part base - The ordered list.
 * @part item - One item.
 * @part label - The name of the item.
 * @part value - The figure of the item.
 * @part bar - The full-width track, hidden from assistive technology.
 * @part fill - The proportional part of the bar.
 */
@Component({
  tag: 'cf-ranked-bar-list',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'ranked-bar-list.css', 'ranked-bar-list.host.css'],
  shadow: true,
})
export class CfRankedBarList {
  @Element() host!: HTMLElement;

  /** The name of the list for assistive technology. The default is "Ranked list". */
  @Prop() label = '';
  /** Shows the rank number before each item. */
  @Prop({ reflect: true }) numbered = false;
  /** The size of the list: medium or small. */
  @Prop({ reflect: true }) size: 'medium' | 'small' = 'medium';
  /** The entries to show, as a list. */
  @Prop({ mutable: true }) items: RankedBarItem[] = [];

  componentWillRender(): void {
    applyDefaults<CfRankedBarList>(this, DEFAULTS);
  }

  // Each fill width is the custom property --ranked-bar-list-value, set on the fill after each render.
  componentDidRender(): void {
    this.host.shadowRoot?.querySelectorAll<HTMLElement>('.cf-ranked-bar-list__fill').forEach((fill, index) => {
      fill.style.setProperty('--ranked-bar-list-value', String(this.items[index]?.percent ?? 0));
    });
  }

  render(): VNode {
    const classes = {
      'cf-ranked-bar-list': true,
      'cf-ranked-bar-list--numbered': this.numbered,
      'cf-ranked-bar-list--sm': this.size === 'small',
    };
    return (
      <ol part="base" class={classes} aria-label={this.label || textOf(this.host, 'rankedList')}>
        {this.items.map((item) => (
          <li part="item" class="cf-ranked-bar-list__item">
            <span part="label" class="cf-ranked-bar-list__label">
              {item.label}
            </span>
            <span part="value" class="cf-ranked-bar-list__value">
              {item.value}
            </span>
            <div part="bar" class="cf-ranked-bar-list__bar" aria-hidden="true">
              <div part="fill" class="cf-ranked-bar-list__fill"></div>
            </div>
          </li>
        ))}
      </ol>
    );
  }
}
