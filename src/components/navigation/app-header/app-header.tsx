// Implements components/app-header/spec.md, spec version 0.1.0. Renders the css-elements app header and brand band
// inside its shadow root.
import { Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { SlotWatcher } from '../../../shared/slots';

/**
 * The top of an application: the brand band, the account and service name, navigation, search, and actions.
 * Below the wide range the navigation opens from a menu button as a full-width panel under the bar.
 *
 * @slot logo - An img with the logo, supplied by the consumer and used as supplied. Use the mark on a light surface and the lockup on a dark one.
 * @slot navigation - The main sections, normally a `bx-primary-navigation` with `variant="on-brand"`.
 * @slot search - A search field.
 * @slot actions - Buttons for the user menu and help.
 * @fires bx-toggle - When the navigation panel opens or closes. The detail holds `open`.
 * @part header - The native header element.
 * @part band - The brand band along the top edge.
 * @part bar - The bar that holds the content.
 * @part identity - The account and service name, a link when `href` is set.
 * @part menu-button - The button that opens the navigation panel.
 * @part navigation - The wrapper of the navigation slot, which is the panel below the wide range.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-app-header',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../../brand-identity/brand-band/brand-band.css',
    'app-header.css', 'app-header.host.css',
  ],
  shadow: true,
})
export class BxAppHeader {
  @Element() host!: HTMLElement;

  /** The name of the service. */
  @Prop() serviceName = '';
  /** The name of the account. */
  @Prop() accountName = '';
  /** The address the link opens. */
  @Prop() href?: string;
  /** The look of the header: default or light. */
  @Prop({ reflect: true }) variant: 'default' | 'light' = 'default';
  /** Hides the brand band along the top edge. */
  @Prop({ reflect: true }) hideBrandBand = false;
  /** The accessible name of the menu. */
  @Prop() menuLabel = 'Menu';
  /** Whether the navigation panel is open. */
  @Prop({ reflect: true, mutable: true }) menuOpen = false;
  /** When the navigation panel opens or closes. The detail holds `open`. */
  @Event({ eventName: 'bx-toggle', bubbles: true, composed: true, cancelable: false }) bxToggle!: EventEmitter<{ open: boolean }>;

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
    this.host.addEventListener('keydown', this.handleKeydown);
    this.host.addEventListener('focusout', this.handleFocusOut);
    document.addEventListener('pointerdown', this.handleOutside);
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
    this.host.removeEventListener('keydown', this.handleKeydown);
    this.host.removeEventListener('focusout', this.handleFocusOut);
    document.removeEventListener('pointerdown', this.handleOutside);
  }

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.menuOpen) {
      event.preventDefault();
      this.setMenu(false);
      this.host.shadowRoot?.querySelector<HTMLElement>('.bx-app-header__menu-button')?.focus();
    }
  };

  private readonly handleOutside = (event: PointerEvent): void => {
    if (this.menuOpen && !event.composedPath().includes(this.host)) this.setMenu(false);
  };

  private readonly handleFocusOut = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (this.menuOpen && next instanceof Node && !this.host.contains(next)) this.setMenu(false);
  };

  private setMenu(open: boolean): void {
    if (open === this.menuOpen) return;
    this.menuOpen = open;
    this.bxToggle.emit({ open });
  }

  // A click on a link in the panel closes it, for single-page applications that do not reload.
  private readonly handleNavigationClick = (event: MouseEvent): void => {
    if (this.menuOpen && event.composedPath().some((node) => node instanceof HTMLAnchorElement)) this.setMenu(false);
  };

  private renderIdentity() {
    const names = [
      <span class="bx-app-header__service">{this.serviceName}</span>,
      this.accountName ? <span class="bx-app-header__account">{this.accountName}</span> : null,
    ];
    return this.href
      ? <a part="identity" class="bx-app-header__identity" href={this.href}>{names}</a>
      : <div part="identity" class="bx-app-header__identity">{names}</div>;
  }

  private renderMenuButton() {
    return (
      <button part="menu-button" class="bx-app-header__menu-button" type="button" aria-controls="navigation"
        aria-expanded={this.menuOpen ? 'true' : 'false'} aria-label={this.menuLabel}
        onClick={() => this.setMenu(!this.menuOpen)}>
        <Icon name={this.menuOpen ? 'close' : 'menu'} class="bx-app-header__icon" />
      </button>
    );
  }

  render() {
    const hasNavigation = this.slots.has('navigation');
    const classes = {
      'bx-app-header': true,
      'bx-app-header--light': this.variant === 'light',
      'bx-app-header--collapsible': hasNavigation,
      'bx-app-header--menu-open': hasNavigation && this.menuOpen,
    };
    return (
      <header part="header" class={classes}>
        {this.hideBrandBand ? null : <div part="band" class="bx-brand-band" aria-hidden="true"></div>}
        <div part="bar" class="bx-app-header__bar">
          <div class="bx-app-header__inner">
            <div class="bx-app-header__start">
              {hasNavigation ? this.renderMenuButton() : null}
              <div class="bx-app-header__logo" hidden={!this.slots.has('logo')}>
                <slot name="logo" {...{ class: 'bx-app-header__logo-slot' }}></slot>
              </div>
              {this.renderIdentity()}
            </div>
            {hasNavigation ? (
              <div part="navigation" id="navigation" class="bx-app-header__navigation" onClick={this.handleNavigationClick}>
                <slot name="navigation"></slot>
              </div>
            ) : null}
            <div class="bx-app-header__search" hidden={!this.slots.has('search')}><slot name="search"></slot></div>
            <div class="bx-app-header__actions" hidden={!this.slots.has('actions')}><slot name="actions"></slot></div>
          </div>
        </div>
      </header>
    );
  }
}
