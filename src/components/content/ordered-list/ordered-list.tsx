// Implements components/ordered-list/spec.md, spec version 0.2.0. Renders the css-elements ordered list inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { levelOf, listsAround, markerStyles, valueOn } from '../../../shared/list-markers';

/**
 * An ordered list shows items in a sequence. The items are the `li` elements between the tags. A nested list is
 * another list with `nested`, bulleted or ordered, placed inside an item. In HTML that a browser reads, write the nested list
 * as `<ol class="cf-ordered-list cf-ordered-list--nested">`: the browser ends an item at the first `li` inside any
 * element that is not a list.
 *
 * @slot - The list items: `li` elements. An item may hold a nested `cf-ordered-list`.
 * @part base - The list, an `ol` element.
 */
@Component({
  tag: 'cf-ordered-list',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../text-styles/body-text/body-text.css',
    'ordered-list.css',
    'ordered-list.host.css',
  ],
  shadow: true,
})
export class CfOrderedList {
  @Element() host!: HTMLElement;

  /** The look of the list: default, plain, or spaced. */
  @Prop({ reflect: true }) variant: 'default' | 'plain' | 'spaced' = 'default';
  /** Marks a list that sits inside another list. */
  @Prop({ reflect: true }) nested = false;
  /**
   * The marker of each level, split by spaces, for this list and the lists inside it, down to the third level: `1`, `a`, `i`, `A` or `I` for an ordered list, as in `1 a i`, and the name of an icon or a character for a bulleted list.
   */
  @Prop() markers = '';

  render() {
    const around = this.nested ? listsAround(this.host) : [];
    const level = levelOf(around);
    const ordered = around.filter((list) => list.matches('cf-ordered-list, .cf-ordered-list')).length;
    const classes = {
      'cf-ordered-list': true,
      'cf-body-text': true,
      'cf-ordered-list--plain': this.variant === 'plain',
      'cf-ordered-list--spaced': this.variant === 'spaced',
      'cf-ordered-list--nested': this.nested,
      'cf-ordered-list--deep': level === 3,
      'cf-ordered-list--letters': ordered === 1,
      'cf-ordered-list--roman': ordered > 1,
    };
    // Some screen readers stop announcing a list with no markers, so the plain variant says it is a list.
    return (
      <ol
        part="base"
        class={classes}
        style={markerStyles(this.markers, level, valueOn(this.host))}
        role={this.variant === 'plain' ? 'list' : undefined}
      >
        <slot></slot>
      </ol>
    );
  }
}
