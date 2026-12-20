// Implements components/pull-quote/spec.md, spec version 0.2.0. Renders the css-elements pull quote inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';

/**
 * A pull quote repeats a short excerpt of the page text in large type, to draw the eye. The excerpt is the content
 * between the tags. The name and the detail are attributes. The quote repeats text that is already on the page, so
 * assistive technology skips it.
 *
 * @slot - The excerpt, 25 words or fewer, which also appears in the page text.
 * @part base - The figure that holds the excerpt and its source.
 * @part quote - The blockquote element.
 * @part source - The line that names who said it.
 * @part cite - The name.
 * @part detail - The detail under the name.
 */
@Component({
  tag: 'cf-pull-quote',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'pull-quote.css', 'pull-quote.host.css'],
  shadow: true,
})
export class CfPullQuote {
  @Element() host!: HTMLElement;

  /** Centers the quote. */
  @Prop({ reflect: true }) centered = false;
  /** Who said it. */
  @Prop() name = '';
  /** The role or organization of the person, after the name. */
  @Prop() detail = '';

  private renderSource(): VNode | null {
    if (!this.name) {
      return null;
    }
    return (
      <figcaption part="source" class="cf-pull-quote__source">
        <cite part="cite" class="cf-pull-quote__cite">
          {this.name}
        </cite>
        {this.detail ? <span part="detail">{this.detail}</span> : null}
      </figcaption>
    );
  }

  render() {
    return (
      <figure part="base" class={{ 'cf-pull-quote': true, 'cf-pull-quote--centered': this.centered }} aria-hidden="true">
        <blockquote part="quote" class="cf-pull-quote__text">
          <slot></slot>
        </blockquote>
        {this.renderSource()}
      </figure>
    );
  }
}
