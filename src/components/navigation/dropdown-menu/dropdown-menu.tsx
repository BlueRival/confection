// Implements components/dropdown-menu/spec.md, spec version 0.1.0. Renders the css-elements dropdown menu and the
// button inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfMenuBase } from '../../../shared/dropdown-menu/menu-base';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { textOf } from '../../../shared/language/language';
import type { ButtonShow, MenuAlign, MenuButtonVariant, Size } from '../../../shared/setting-types';
import { SlotWatcher } from '../../../shared/slots';

/**
 * A button that opens a list of actions. Follows the Menu Button pattern of the WAI-ARIA Authoring Practices.
 *
 * The button shows its label and a chevron. `icon-start` puts an icon before the label, and `show="icon"` shows only the icon: 3 dots when there is no other.
 * With `icon-start="menu"`, for the navigation of a narrow header, the button is named "Menu" and its icon becomes a cross while the menu is open.
 *
 * Each entry of `items` is `{ label, value, icon, href, warning, disabled, divider, heading, shortcut, type, checked, items }`. An item with `items` opens a
 * submenu. `divider: true` draws a line above the item.
 *
 * `heading` shows a heading above the item and names the group of items from there to the next heading or line. `shortcut` is the text of the keys at the end
 * of the item: the page listens for them. `type` is `checkbox` or `radio`, for an item that shows a mark when it is `checked`. A checkbox leaves the menu open.
 *
 * What opens the menu can be anything: an element with `slot="trigger"` takes the place of the label, the icon and the chevron inside the button, such as an
 * avatar and a name. `variant="plain"` then takes the frame, the fill and the padding of a button away, so the element is all that shows. An element with
 * `slot="header"` shows above the items, such as the name and the account of the person who is signed in.
 *
 * @slot trigger - What the button holds, in place of its label, icon and chevron. Give the button a `label` when this content has no text.
 * @slot header - Content above the items of the open menu.
 * @fires cf-select - When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has
 *   no value.
 * @part trigger - The button that opens the menu.
 * @part menu - The raised list of items.
 * @part header - What holds the content above the items.
 * @part item - One menu item.
 * @part divider - A line between groups of items.
 * @part heading - The words above a group of items.
 * @part shortcut - The keys at the end of an item.
 * @part mark - The place of the check or the dot of an item that a person checks.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-dropdown-menu',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../actions/button/button.css',
    'dropdown-menu.css',
    'dropdown-menu.host.css',
  ],
  shadow: true,
})
export class CfDropdownMenu extends CfMenuBase {
  @Element() host!: HTMLElement;

  /** The look of the button that opens the menu: primary, secondary, tertiary, or plain. Plain has no frame, fill or padding: for content of the `trigger` slot that brings its own look. */
  @Prop({ reflect: true }) variant: MenuButtonVariant | 'plain' = 'secondary';
  /** The size of the button that opens the menu: sm, md, or lg. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** The edge of the trigger that the menu lines up with: start or end. */
  @Prop({ reflect: true }) align: MenuAlign = 'start';
  /** Turns the menu off: it cannot be used and the keyboard skips it. */
  @Prop({ reflect: true }) disabled = false;
  /** What the button shows: both, icon, or label. The label stays the accessible name. */
  @Prop({ reflect: true }) show: ButtonShow = 'both';
  /** The icon before the label. With `show="icon"` it is the icon of the button. */
  @Prop() iconStart?: IconName;

  private readonly slots = new SlotWatcher(() => this.host);

  override connectedCallback(): void {
    super.connectedCallback();
    this.slots.connect();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.slots.disconnect();
  }

  protected override edge(): MenuAlign {
    return this.align;
  }

  protected override blocked(): boolean {
    return this.disabled;
  }

  private get shownLabel(): string {
    return this.label ?? textOf(this.host, this.iconStart === 'menu' ? 'menu' : 'actions');
  }

  // The name of a button whose content does not name it: the label of a button with only an icon, and the label given beside content of the page.
  private get buttonName(): string | undefined {
    if (this.slots.has('trigger')) {
      return this.label;
    }
    return this.show === 'icon' ? this.shownLabel : undefined;
  }

  // The menu icon says by itself that the button opens a menu, so it has no chevron, and it shows a cross while the menu is open.
  private renderTriggerContent(): Array<VNode | null> {
    if (this.slots.has('trigger')) {
      return [<slot name="trigger" />];
    }
    const hasMenuIcon = this.iconStart === 'menu';
    const glyph = hasMenuIcon && this.open ? 'close' : this.iconStart;
    if (this.show === 'icon') {
      return [<Icon name={glyph ?? 'more-horizontal'} class={`cf-button__icon${glyph ? '' : ' cf-dropdown-menu__dots'}`} />];
    }
    const hasIcons = this.show !== 'label';
    return [
      hasIcons && glyph ? <Icon name={glyph} class="cf-button__icon" /> : null,
      <span>{this.shownLabel}</span>,
      hasIcons && !hasMenuIcon ? <Icon name="chevron-down" class="cf-button__icon cf-dropdown-menu__chevron" /> : null,
    ];
  }

  // What opens: the list of items, or a panel that holds the content of the page above the list.
  private renderPanel(): VNode {
    if (!this.slots.has('header')) {
      return this.renderMenu();
    }
    return (
      <div class="cf-dropdown-menu__menu cf-dropdown-menu__panel" popover="manual">
        <div part="header" class="cf-dropdown-menu__header">
          <slot name="header" />
        </div>
        <div part="menu" id={`${this.uid}-menu`} role="menu" aria-labelledby="trigger" onKeyDown={this.list.handleKeydown}>
          {this.list.render()}
        </div>
      </div>
    );
  }

  render() {
    const isPlain = this.variant === 'plain';
    const buttonClasses = {
      'cf-button': true,
      [`cf-button--${this.variant}`]: !isPlain,
      'cf-dropdown-menu__trigger--plain': isPlain,
      'cf-button--sm': !isPlain && this.size === 'sm',
      'cf-button--lg': !isPlain && this.size === 'lg',
      'cf-button--icon-only': this.show === 'icon' && !this.slots.has('trigger'),
    };
    return (
      <div class={this.wrapperClasses()} onFocusout={this.handleFocusout}>
        <button
          part="trigger"
          id="trigger"
          type="button"
          class={buttonClasses}
          disabled={this.disabled}
          aria-haspopup="menu"
          aria-expanded={this.open ? 'true' : 'false'}
          aria-controls={`${this.uid}-menu`}
          aria-label={this.buttonName}
          onClick={this.handleTriggerClick}
          onKeyDown={this.handleTriggerKeydown}
        >
          {this.renderTriggerContent()}
        </button>
        {this.renderPanel()}
      </div>
    );
  }
}
