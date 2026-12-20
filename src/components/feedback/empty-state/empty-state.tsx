// Implements components/empty-state/spec.md, spec version 0.2.0. Renders the css-elements empty state inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { SlotWatcher } from '../../../shared/slots';

/**
 * An empty state tells the user why a list, table, or page has nothing to show and what to do next. The title is an
 * attribute. The text is the content between the tags. The buttons go in the `actions` slot.
 *
 * @slot - The text: why the area is empty and what happens next, in 1 or 2 sentences.
 * @slot actions - The buttons: one primary action and one tertiary link.
 * @part base - The empty state.
 * @part art - The circle that holds the icon.
 * @part title - The heading element.
 * @part text - The text region.
 * @part actions - The actions row.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-empty-state',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'empty-state.css', 'empty-state.host.css'],
  shadow: true,
})
export class CfEmptyState {
  @Element() host!: HTMLElement;

  /** The title of the empty state. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 2;
  /** The name of the icon in the circle. */
  @Prop() iconName: IconName = 'folder';
  /** Draws a border around the empty state. */
  @Prop({ reflect: true }) bordered = false;

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  render() {
    const Heading = headingTag(this.headingLevel, 2);
    return (
      <section
        part="base"
        class={{ 'cf-empty-state': true, 'cf-empty-state--bordered': this.bordered }}
        aria-labelledby={this.heading ? 'title' : undefined}
      >
        <span part="art" class="cf-empty-state__art" aria-hidden="true">
          <Icon name={this.iconName} class="cf-empty-state__icon" />
        </span>
        {this.heading ? (
          <Heading part="title" class="cf-empty-state__title" id="title">
            {this.heading}
          </Heading>
        ) : null}
        {this.slots.has() ? (
          <p part="text" class="cf-empty-state__text">
            <slot></slot>
          </p>
        ) : null}
        {this.slots.has('actions') ? (
          <div part="actions" class="cf-empty-state__actions">
            <slot name="actions"></slot>
          </div>
        ) : null}
      </section>
    );
  }
}
