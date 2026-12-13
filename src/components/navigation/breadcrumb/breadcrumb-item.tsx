// Implements components/breadcrumb/spec.md, spec version 0.2.0. One level of a breadcrumb trail.
import { Component, Element, Prop, h } from '@stencil/core';

/**
 * One level of a breadcrumb trail. The text between the tags is the link text. An item with no `href` is the current
 * page. The breadcrumb draws it, so this tag shows nothing by itself.
 *
 * @slot - The text of the level.
 */
@Component({
  tag: 'bx-breadcrumb-item',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'breadcrumb-item.host.css'],
  shadow: true,
})
export class BxBreadcrumbItem {
  @Element() host!: HTMLElement;

  /** The address the link opens. */
  @Prop({ reflect: true }) href = '';

  render() {
    return <slot></slot>;
  }
}
