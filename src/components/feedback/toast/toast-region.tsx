// Implements components/toast/spec.md, spec version 0.1.0. Renders the css-elements toast region inside its shadow root.
import { Component, h } from '@stencil/core';

/**
 * The container that holds every visible toast. The `showToast` function of `toast.helpers` creates one on `document.body`.
 *
 * @slot - The toasts, oldest first.
 * @part region - The fixed container.
 * @part list - The column of toasts.
 */
@Component({
  tag: 'cf-toast-region',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'toast.css', 'toast-region.host.css'],
  shadow: true,
})
export class CfToastRegion {
  render() {
    return (
      <div part="region" class="cf-toast-region">
        <div part="list" class="cf-toast-region__list">
          <slot></slot>
        </div>
      </div>
    );
  }
}
