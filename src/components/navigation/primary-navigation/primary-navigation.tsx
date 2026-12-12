// Implements components/primary-navigation/spec.md, spec version 0.1.0. Renders the css-elements primary navigation
// inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import type { PrimaryNavigationItem } from './primary-navigation.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { items: [] as PrimaryNavigationItem[] };

/**
 * The main sections of an application. It is a horizontal row at the wide range and a vertical list below it. It
 * responds to the width of the nearest container, so inside an app header it follows the header.
 *
 * @part navigation - The native nav element.
 * @part list - The list of links.
 * @part link - One link.
 */
@Component({
  tag: 'bx-primary-navigation',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'primary-navigation.css', 'primary-navigation.host.css'],
  shadow: true,
})
export class BxPrimaryNavigation {
  @Element() host!: HTMLElement;

  /** The entries to show, as a list. */
  @Prop({ mutable: true }) items: PrimaryNavigationItem[] = [];
  /** The accessible name of the navigation. */
  @Prop() label = 'Primary';
  /** The look of the navigation: default or on-brand. */
  @Prop({ reflect: true }) variant: 'default' | 'on-brand' = 'default';

  componentWillRender(): void {
    applyDefaults<BxPrimaryNavigation>(this, DEFAULTS);
  }

  render() {
    return (
      <nav part="navigation" class={{
        'bx-primary-navigation': true,
        'bx-primary-navigation--on-brand': this.variant === 'on-brand',
      }} aria-label={this.label}>
        <ul part="list" class="bx-primary-navigation__list">
          {this.items.map((item) => (
            <li><a part="link" class="bx-primary-navigation__link" href={item.href}
              aria-current={item.current ? 'page' : undefined}>{item.label}</a></li>
          ))}
        </ul>
      </nav>
    );
  }
}
