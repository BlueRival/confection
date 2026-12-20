// Implements components/draft-marker/spec.md, spec version 0.2.0. Renders the css-elements draft marker inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';

const VARIANTS = ['label', 'banner', 'lg'];

/**
 * A draft marker states that a page, a document, or a slide is not approved. The label and the detail are
 * attributes. The `variant` attribute is `label` (inline), `banner` (the full width of its container), or `lg`
 * (larger type for a cover).
 *
 * @part base - The marker.
 * @part label - The word "Draft".
 * @part detail - The version or the date, when `detail` is set.
 */
@Component({
  tag: 'cf-draft-marker',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'draft-marker.css', 'draft-marker.host.css'],
  shadow: true,
})
export class CfDraftMarker {
  @Element() host!: HTMLElement;

  /** The word that states the draft, such as "Draft". */
  @Prop() label = '';
  /** The version or the date. */
  @Prop() detail = '';
  /** The look of the marker: label (inline), banner (the full width of its container), or lg (larger type for a cover). */
  @Prop({ reflect: true }) variant: 'label' | 'banner' | 'lg' = 'label';

  render() {
    const variant = VARIANTS.includes(this.variant) ? this.variant : 'label';
    const classes = { 'cf-draft-marker': true, [`cf-draft-marker--${variant}`]: variant !== 'label' };
    return (
      <p part="base" class={classes}>
        <span part="label" class="cf-draft-marker__label">
          {this.label}
        </span>
        {this.detail ? (
          <span part="detail" class="cf-draft-marker__detail">
            {this.detail}
          </span>
        ) : null}
      </p>
    );
  }
}
