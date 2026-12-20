// Implements components/figure-and-caption/spec.md, spec version 0.2.0. Renders the css-elements figure and caption inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { SlotWatcher } from '../../../shared/slots';

/**
 * A figure and caption pair a chart, image, or diagram with a caption that says what it shows. The picture is the
 * content between the tags. The figure number and the source line are attributes. The caption text is the `caption`
 * slot.
 *
 * @slot - The picture: an `img` or `svg` element, or a chart.
 * @slot caption - What the figure shows.
 * @part base - The figure.
 * @part media - The region that holds the picture and scrolls sideways when it is wider than the figure.
 * @part caption - The caption.
 * @part label - The figure number.
 * @part source - The line that names where the data comes from.
 */
@Component({
  tag: 'cf-figure-and-caption',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../text-styles/caption-text/caption-text.css',
    'figure-and-caption.css',
    'figure-and-caption.host.css',
  ],
  shadow: true,
})
export class CfFigureAndCaption {
  @Element() host!: HTMLElement;

  /** The number of the figure at the start of the caption, such as "Figure 2.". */
  @Prop() label = '';
  /** Where the data comes from, shown as a line of the caption. */
  @Prop() source = '';

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  render() {
    const hasCaption = Boolean(this.label || this.source || this.slots.has('caption'));
    return (
      <figure part="base" class="cf-figure-and-caption">
        <div part="media" class="cf-figure-and-caption__media">
          <slot></slot>
        </div>
        {hasCaption ? (
          <figcaption part="caption" class="cf-figure-and-caption__caption cf-caption-text">
            {this.label ? (
              <strong part="label" class="cf-figure-and-caption__label">
                {this.label}
              </strong>
            ) : null}{' '}
            <slot name="caption"></slot>
            {this.source ? (
              <span part="source" class="cf-figure-and-caption__source">
                {this.source}
              </span>
            ) : null}
          </figcaption>
        ) : null}
      </figure>
    );
  }
}
