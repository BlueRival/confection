// Implements components/primary-navigation/spec.md, spec version 0.1.0. Renders the css-elements primary navigation
// inside its shadow root.
import { Component, Element, Prop, State, h } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import { placePopup } from '../../../shared/popup';
import type { PrimaryNavigationGroup, PrimaryNavigationItem, PrimaryNavigationLink } from './primary-navigation.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { items: [] as PrimaryNavigationItem[] };

const isGroup = (item: PrimaryNavigationItem): item is PrimaryNavigationGroup => 'children' in item;
// In the row the panel floats over the page. In the vertical list it is part of the list. The CSS decides which.
const floats = (panel: HTMLElement): boolean => getComputedStyle(panel).position === 'absolute';

/**
 * The main sections of an application. It is a horizontal row at the wide range and a vertical list below it. It
 * responds to the width of the nearest container, so inside an app header it follows the header. An entry with
 * `children` is a group: a button that opens a panel of links, below the button in the row and in place in the list.
 * It follows the Disclosure Navigation pattern of the WAI-ARIA Authoring Practices.
 *
 * @part navigation - The native nav element.
 * @part list - The list of links.
 * @part link - One link.
 * @part group - The button of a group.
 * @part panel - The list of links that a group opens.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-primary-navigation',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'primary-navigation.css', 'primary-navigation.host.css'],
  shadow: true,
})
export class BxPrimaryNavigation {
  @Element() host!: HTMLElement;

  /** The entries to show, as a list. An entry with `children` is a group that opens a panel of links. */
  @Prop({ mutable: true }) items: PrimaryNavigationItem[] = [];
  /** The accessible name of the navigation. */
  @Prop() label = 'Primary';
  /** The look of the navigation: default or on-brand. */
  @Prop({ reflect: true }) variant: 'default' | 'on-brand' = 'default';

  /** The place of the open group in the list, or null. One group is open at a time. */
  @State() openGroup: number | null = null;
  /** Whether the panel lines up with the end edge of its button. */
  @State() _end = false;

  private placed: number | null = null;

  connectedCallback(): void {
    document.addEventListener('pointerdown', this.handlePointer, true);
  }

  disconnectedCallback(): void {
    document.removeEventListener('pointerdown', this.handlePointer, true);
  }

  componentWillRender(): void {
    applyDefaults<BxPrimaryNavigation>(this, DEFAULTS);
  }

  // The panel has a size only once it is open and drawn.
  componentDidRender(): void {
    if (this.placed === this.openGroup) return;
    this.placed = this.openGroup;
    const panel = this.openPanel();
    const button = this.openButton();
    if (panel && button && floats(panel)) this._end = placePopup(panel, button).end;
  }

  private openButton(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('.bx-primary-navigation__group[aria-expanded="true"]') ?? null;
  }

  private openPanel(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('.bx-primary-navigation__panel--open') ?? null;
  }

  private readonly handlePointer = (event: PointerEvent): void => {
    const group = this.openPanel()?.parentElement;
    if (group && !event.composedPath().includes(group)) this.closeFloating();
  };

  private readonly handleFocusout = (event: FocusEvent): void => {
    const group = this.openPanel()?.parentElement;
    // With no next element the window lost the focus, or a pointer took it, which handlePointer handles.
    if (group && event.relatedTarget instanceof Node && !group.contains(event.relatedTarget)) this.closeFloating();
  };

  // Escape closes the panel and nothing around it, such as the menu of an app header.
  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape' || this.openGroup === null) return;
    event.preventDefault();
    event.stopPropagation();
    this.openButton()?.focus();
    this.openGroup = null;
  };

  // A panel in the list stays open when a person moves on: closing it would move everything below it.
  private closeFloating(): void {
    const panel = this.openPanel();
    if (panel && floats(panel)) this.openGroup = null;
  }

  private renderLink(item: PrimaryNavigationLink, child = false) {
    return (
      <li><a part="link" class={{ 'bx-primary-navigation__link': true, 'bx-primary-navigation__link--child': child }} href={item.href}
        aria-current={item.current ? 'page' : undefined} onClick={() => this.closeFloating()}>{item.label}</a></li>
    );
  }

  private renderGroup(group: PrimaryNavigationGroup, index: number) {
    const open = this.openGroup === index;
    const button = {
      'bx-primary-navigation__link': true,
      'bx-primary-navigation__group': true,
      'bx-primary-navigation__group--has-current': group.children.some((child) => child.current),
    };
    const panel = { 'bx-primary-navigation__panel': true, 'bx-primary-navigation__panel--open': open, 'bx-primary-navigation__panel--end': this._end };
    return (
      <li class="bx-primary-navigation__item" onFocusout={this.handleFocusout}>
        <button part="group" type="button" class={button} aria-expanded={open ? 'true' : 'false'} aria-controls={`panel-${index}`}
          onClick={() => { this.openGroup = open ? null : index; }}>
          {group.label}
          <Icon name="chevron-down" class="bx-primary-navigation__chevron" />
        </button>
        <ul part="panel" id={`panel-${index}`} class={panel}>{group.children.map((child) => this.renderLink(child, true))}</ul>
      </li>
    );
  }

  render() {
    return (
      <nav part="navigation" class={{
        'bx-primary-navigation': true,
        'bx-primary-navigation--on-brand': this.variant === 'on-brand',
      }} aria-label={this.label} onKeyDown={this.handleKeydown}>
        <ul part="list" class="bx-primary-navigation__list">
          {this.items.map((item, index) => (isGroup(item) ? this.renderGroup(item, index) : this.renderLink(item)))}
        </ul>
      </nav>
    );
  }
}
