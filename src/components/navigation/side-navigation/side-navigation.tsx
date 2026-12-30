// Implements components/side-navigation/spec.md, spec version 0.1.0. Renders the css-elements side navigation inside
// its shadow root.
import { Component, Element, Event, Prop, State, Watch, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import type { SideNavigationItem } from './side-navigation.types';
import { textOf } from '../../../shared/language/language';
import { CfInteractive } from '../../../shared/interactive';
import { StickyRegion } from '../../../shared/sticky-region';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { items: [] as SideNavigationItem[] };

interface LinkOptions {
  readonly child?: boolean;
  readonly parent?: boolean;
}

/**
 * The links for the pages of one section of an application. At the wide range it is a list of fixed width, or a rail
 * of icons when `collapsed` is set. Below the wide range it is one button, "In this section", that opens the list.
 * It responds to the width of the nearest container, so place it in a layout where that container spans the page.
 *
 * @part navigation - The native nav element.
 * @part toggle - The button that opens the list in the narrow range.
 * @part list - The top-level list.
 * @part link - One link.
 * @part expander - The chevron button of a group.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-side-navigation',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'side-navigation.css',
    'side-navigation.host.css',
    '../../../shared/sticky-region.css',
  ],
  shadow: true,
})
export class CfSideNavigation extends CfInteractive {
  @Element() host!: HTMLElement;

  /** The entries to show, as a list. */
  @Prop({ mutable: true }) items: SideNavigationItem[] = [];
  /** The accessible name of the navigation. Without it, the text `section` of the language of the page: "Section" in English. */
  @Prop() label?: string;
  /** The text of the button that opens the list in the narrow range. Without it, the text `inThisSection` of the language of the page: "In this section" in English. */
  @Prop() toggleLabel?: string;
  /** Draws a rail of icons in place of the list of fixed width. */
  @Prop({ reflect: true }) collapsed = false;
  /** Whether the list is open in the narrow range. */
  @Prop({ reflect: true, mutable: true }) open = false;

  /** Keeps the menu in view while the page scrolls, below a header that stays at the top. */
  @Prop({ reflect: true }) sticky = false;

  @State() openGroups = new Set<number>();
  /** When a group or the narrow list opens. `detail.label` is the label of the group. */
  @Event({ eventName: 'cf-open', bubbles: true, composed: true, cancelable: false }) cfOpen!: EventEmitter<{ label?: string }>;
  /** When a group or the narrow list closes. `detail.label` is the label of the group. */
  @Event({ eventName: 'cf-close', bubbles: true, composed: true, cancelable: false }) cfClose!: EventEmitter<{ label?: string }>;

  private readonly region = new StickyRegion();

  connectedCallback(): void {
    this.stickyChanged();
  }

  disconnectedCallback(): void {
    this.region.stop();
  }

  @Watch('sticky')
  stickyChanged(): void {
    this.region.watch(this.sticky);
  }

  // The group that holds the current page starts open.
  @Watch('items')
  itemsChanged(): void {
    const open = new Set(this.openGroups);
    (this.items ?? []).forEach((item, index) => {
      if (item.children?.some((child) => child.current)) {
        open.add(index);
      }
    });
    this.openGroups = open;
  }

  componentWillLoad(): void {
    applyDefaults<CfSideNavigation>(this, DEFAULTS);
    this.itemsChanged();
  }

  componentWillRender(): void {
    applyDefaults<CfSideNavigation>(this, DEFAULTS);
  }

  // Every caller asks for the state the element is not in.
  private setOpen(open: boolean): void {
    this.open = open;
    (open ? this.cfOpen : this.cfClose).emit({});
  }

  private toggleGroup(index: number): void {
    const open = new Set(this.openGroups);
    const opening = !open.has(index);
    if (opening) {
      open.add(index);
    } else {
      open.delete(index);
    }
    this.openGroups = open;
    (opening ? this.cfOpen : this.cfClose).emit({ label: this.items[index]?.label });
  }

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.open) {
      event.preventDefault();
      this.setOpen(false);
      this.host.shadowRoot?.querySelector<HTMLElement>('.cf-side-navigation__toggle')?.focus();
    }
  };

  private renderLink(item: SideNavigationItem, { child = false, parent = false }: LinkOptions = {}) {
    const showIcon = !child && (item.icon || this.collapsed);
    return (
      <a
        part="link"
        class={{
          'cf-side-navigation__link': true,
          'cf-side-navigation__link--child': child,
          'cf-side-navigation__link--parent': parent,
          'cf-side-navigation__link--has-current': parent && Boolean(item.children?.some((entry) => entry.current)),
        }}
        href={item.href ?? item.children?.[0]?.href ?? '#'}
        aria-current={item.current ? 'page' : undefined}
        title={this.collapsed && !child ? item.label : undefined}
      >
        {showIcon ? <Icon name={item.icon ?? 'document'} class="cf-side-navigation__icon" /> : null}
        <span class="cf-side-navigation__label">{item.label}</span>
      </a>
    );
  }

  private renderGroup(item: SideNavigationItem, index: number) {
    const open = this.openGroups.has(index);
    const id = `group-${index}`;
    return (
      <li class="cf-side-navigation__item">
        <div class="cf-side-navigation__row">
          {this.renderLink(item, { parent: true })}
          <button
            part="expander"
            class="cf-side-navigation__expander"
            type="button"
            aria-expanded={open ? 'true' : 'false'}
            aria-controls={id}
            aria-label={textOf(this.host, 'groupPages', { name: item.label })}
            onClick={() => this.toggleGroup(index)}
          >
            <Icon name={open ? 'chevron-up' : 'chevron-down'} class="cf-side-navigation__icon" />
          </button>
        </div>
        <ul class="cf-side-navigation__sublist" id={id} hidden={!open}>
          {(item.children ?? []).map((child) => (
            <li>{this.renderLink(child, { child: true })}</li>
          ))}
        </ul>
      </li>
    );
  }

  private renderItem(item: SideNavigationItem, index: number) {
    if (!item.children?.length) {
      return (
        <li class="cf-side-navigation__item">
          <div class="cf-side-navigation__row">{this.renderLink(item)}</div>
        </li>
      );
    }
    return this.renderGroup(item, index);
  }

  render() {
    const classes = {
      'cf-side-navigation': true,
      'cf-side-navigation--adaptive': true,
      'cf-side-navigation--collapsed': this.collapsed,
      'cf-side-navigation--open': this.open,
    };
    return (
      <nav part="navigation" class={classes} aria-label={this.label ?? textOf(this.host, 'section')} onKeyDown={this.handleKeydown}>
        <button
          part="toggle"
          class="cf-side-navigation__toggle"
          type="button"
          aria-expanded={this.open ? 'true' : 'false'}
          aria-controls="list"
          onClick={() => this.setOpen(!this.open)}
        >
          <span>{this.toggleLabel ?? textOf(this.host, 'inThisSection')}</span>
          <Icon name={this.open ? 'chevron-up' : 'chevron-down'} class="cf-side-navigation__icon" />
        </button>
        <ul part="list" class="cf-side-navigation__list" id="list">
          {this.items.map((item, index) => this.renderItem(item, index))}
        </ul>
      </nav>
    );
  }
}
