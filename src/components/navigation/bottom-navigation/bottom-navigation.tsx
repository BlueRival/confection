// The main sections of an application as a bar at the bottom edge of a narrow window, within reach of the thumb.
import { Component, Prop, h } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import type { BottomNavigationItem } from './bottom-navigation.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { items: [] as BottomNavigationItem[] };

/**
 * Links to the 3 to 5 main sections of an application on a phone, each with an icon and a name. The bar stays at the bottom edge of the window while the
 * page scrolls, and it takes its own room at the end of the page, so it never hides the last lines. Place it last in the page.
 *
 * Each item is `{ label, href, icon, current }`.
 *
 * @part navigation - The native nav element.
 * @part list - The list of links.
 * @part link - One link.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-bottom-navigation',
  styleUrls: ['../../../shared/shadow-base.css', 'bottom-navigation.css', 'bottom-navigation.host.css'],
  shadow: true,
})
export class BxBottomNavigation {
  /** The sections to show, as a list. */
  @Prop({ mutable: true }) items: BottomNavigationItem[] = [];
  /** The accessible name of the navigation. */
  @Prop() label = 'Main';

  componentWillRender(): void {
    applyDefaults<BxBottomNavigation>(this, DEFAULTS);
  }

  render() {
    return (
      <nav part="navigation" class="bx-bottom-navigation" aria-label={this.label}>
        <ul part="list" class="bx-bottom-navigation__list">
          {this.items.map(({ label, href, icon, current }) => (
            <li class="bx-bottom-navigation__item">
              <a part="link" class="bx-bottom-navigation__link" href={href} aria-current={current ? 'page' : undefined}>
                <Icon name={icon} class="bx-bottom-navigation__icon" />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    );
  }
}
