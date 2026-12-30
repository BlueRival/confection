// Implements components/scroll-wrapper/spec.md, spec version 0.2.0. Renders the css-elements scroll wrapper inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { CfInteractive } from '../../../shared/interactive';

/**
 * A scroll wrapper lets content that is wider than the page, such as a table or a code sample, scroll sideways inside
 * its own region, so the page does not scroll sideways. The content is what is between the tags. The region has a
 * name: the visible `label`, or the `hidden-label` when there is no visible one. Edge shadows show where more content
 * lies past an edge.
 *
 * @slot - The content that scrolls: a table, a chart, or a code sample.
 * @part base - The wrapper.
 * @part label - The visible name of the region.
 * @part frame - The box around the scroller, with the edge shadows.
 * @part scroller - The region that scrolls and takes keyboard focus.
 */
@Component({
  tag: 'cf-scroll-wrapper',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../text-styles/caption-text/caption-text.css',
    'scroll-wrapper.css',
    'scroll-wrapper.host.css',
  ],
  shadow: true,
})
export class CfScrollWrapper extends CfInteractive {
  @Element() host!: HTMLElement;

  /** Draws a border and a surface around the scrolling region. */
  @Prop({ reflect: true }) framed = false;
  /** The accessible name of the item, read by a screen reader. */
  @Prop() label = '';
  /** The accessible name of the scrolling region when it has no visible label. */
  @Prop() hiddenLabel = '';

  render() {
    return (
      <div part="base" class={{ 'cf-scroll-wrapper': true, 'cf-scroll-wrapper--framed': this.framed }}>
        {this.label ? (
          <p part="label" class="cf-scroll-wrapper__label cf-caption-text" id="label">
            {this.label}
          </p>
        ) : null}
        <div part="frame" class="cf-scroll-wrapper__frame">
          <div
            part="scroller"
            class="cf-scroll-wrapper__scroller"
            role="region"
            tabindex="0"
            aria-labelledby={this.label ? 'label' : undefined}
            aria-label={this.label ? undefined : this.hiddenLabel || undefined}
          >
            <slot></slot>
          </div>
        </div>
      </div>
    );
  }
}
