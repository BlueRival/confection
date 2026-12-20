// Implements components/block-quote/spec.md, spec version 0.2.0. Renders the css-elements block quote inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';

/**
 * A block quote sets a passage from another source apart from the text around it. The quote is the content between
 * the tags. The name, the detail, and the source label are attributes. A quote with no `name` has no attribution.
 *
 * @slot - The quoted passage, exactly as the source wrote it. Use one `p` element for each paragraph.
 * @part base - The figure that holds the quote and its attribution.
 * @part quote - The blockquote element.
 * @part source - The attribution line.
 * @part cite - The name of the person or document quoted.
 * @part detail - The detail and the source label, each after a thin rule.
 */
@Component({
  tag: 'cf-block-quote',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'block-quote.css', 'block-quote.host.css'],
  shadow: true,
})
export class CfBlockQuote {
  @Element() host!: HTMLElement;

  /** The name of the source of the quote. Without it no source line is shown. */
  @Prop() name = '';
  /** The role, organization, or date of the source, after the name. Needs a name. */
  @Prop() detail = '';
  /** Where and when it was said or published, at the end of the source line. Needs a name. */
  @Prop() sourceLabel = '';

  private renderSource(): VNode | null {
    if (!this.name) {
      return null;
    }
    return (
      <figcaption part="source" class="cf-block-quote__source">
        <cite part="cite" class="cf-block-quote__cite">
          {this.name}
        </cite>
        {this.detail ? (
          <span part="detail" class="cf-block-quote__detail">
            {this.detail}
          </span>
        ) : null}
        {this.sourceLabel ? (
          <span part="detail" class="cf-block-quote__detail">
            {this.sourceLabel}
          </span>
        ) : null}
      </figcaption>
    );
  }

  render() {
    return (
      <figure part="base" class="cf-block-quote">
        <blockquote part="quote" class="cf-block-quote__text">
          <slot></slot>
        </blockquote>
        {this.renderSource()}
      </figure>
    );
  }
}
