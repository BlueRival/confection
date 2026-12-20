// Implements components/ordered-list/spec.md, spec version 0.2.0. Renders the css-elements ordered list inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';

/**
 * An ordered list shows items in a sequence. The items are the `li` elements between the tags. A nested list is
 * another `cf-ordered-list` with `nested`, placed inside an item. In HTML that a browser reads, write the nested list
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

  render() {
    const classes = {
      'cf-ordered-list': true,
      'cf-body-text': true,
      'cf-ordered-list--plain': this.variant === 'plain',
      'cf-ordered-list--spaced': this.variant === 'spaced',
      'cf-ordered-list--nested': this.nested,
    };
    // Some screen readers stop announcing a list with no markers, so the plain variant says it is a list.
    return (
      <ol part="base" class={classes} role={this.variant === 'plain' ? 'list' : undefined}>
        <slot></slot>
      </ol>
    );
  }
}
