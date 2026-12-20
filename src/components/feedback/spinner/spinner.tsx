// Implements components/spinner/spec.md, spec version 0.1.0. Renders the css-elements spinner inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { Size } from '../../../shared/setting-types';
import { textOf } from '../../../shared/language/language';

/**
 * A turning ring that shows work in progress in a button-sized or small region. The host has `role="status"`.
 *
 * @part container - The ring and the label together.
 * @part ring - The turning ring.
 * @part label - The text label. Visually hidden unless `show-label` is set, and visible under reduced motion.
 */
@Component({
  tag: 'cf-spinner',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'spinner.css', 'spinner.host.css'],
  shadow: true,
})
export class CfSpinner {
  @Element() host!: HTMLElement;

  /** The text that names what is loading. Without it, the text `loading` of the language of the page: "Loading" in English. */
  @Prop() label?: string;
  /** The size of the ring: sm, md, or lg. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** Shows the label beside the ring. */
  @Prop({ reflect: true }) showLabel = false;

  connectedCallback(): void {
    if (!this.host.hasAttribute('role')) {
      this.host.setAttribute('role', 'status');
    }
  }

  render() {
    return (
      <span part="container" class={{ 'cf-spinner': true, 'cf-spinner--sm': this.size === 'sm', 'cf-spinner--lg': this.size === 'lg' }}>
        <span part="ring" class="cf-spinner__ring" aria-hidden="true"></span>
        <span part="label" class={{ 'cf-spinner__label': true, 'cf-spinner__label--hidden': !this.showLabel }}>
          {this.label ?? textOf(this.host, 'loading')}
        </span>
      </span>
    );
  }
}
