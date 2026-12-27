// Implements components/unordered-list/spec.md, spec version 0.2.0. Renders the css-elements unordered list inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { levelOf, listsAround, markerStyles, valueOn } from '../../../shared/list-markers';

/**
 * An unordered list shows items that have no sequence. The items are the `li` elements between the tags. A nested list is
 * another list with `nested`, bulleted or ordered, placed inside an item. In HTML that a browser reads, write the nested list
 * as `<ul class="cf-unordered-list cf-unordered-list--nested">`: the browser ends an item at the first `li` inside any
 * element that is not a list.
 *
 * @slot - The list items: `li` elements. An item may hold a nested `cf-unordered-list`.
 * @part base - The list, a `ul` element.
 */
@Component({
  tag: 'cf-unordered-list',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../text-styles/body-text/body-text.css',
    'unordered-list.css',
    'unordered-list.host.css',
  ],
  shadow: true,
})
export class CfUnorderedList {
  @Element() host!: HTMLElement;

  /** The look of the list: default, plain, or spaced. */
  @Prop({ reflect: true }) variant: 'default' | 'plain' | 'spaced' = 'default';
  /** Marks a list that sits inside another list. */
  @Prop({ reflect: true }) nested = false;
  /**
   * The marker of each level, split by spaces, for this list and the lists inside it, down to the third level: the name of an icon or a character for a bulleted list, as in `check - +`, and `1`, `a`, `i`, `A` or `I` for an ordered list.
   */
  @Prop() markers = '';

  render() {
    const around = this.nested ? listsAround(this.host) : [];
    const level = levelOf(around);
    const classes = {
      'cf-unordered-list': true,
      'cf-body-text': true,
      'cf-unordered-list--plain': this.variant === 'plain',
      'cf-unordered-list--spaced': this.variant === 'spaced',
      'cf-unordered-list--nested': this.nested,
      'cf-unordered-list--deep': level === 3,
    };
    // Some screen readers stop announcing a list with no markers, so the plain variant says it is a list.
    return (
      <ul
        part="base"
        class={classes}
        style={markerStyles(this.markers, level, valueOn(this.host))}
        role={this.variant === 'plain' ? 'list' : undefined}
      >
        <slot></slot>
      </ul>
    );
  }
}
