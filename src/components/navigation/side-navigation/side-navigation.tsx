// Implements components/side-navigation/spec.md, spec version 0.1.0. Renders the css-elements side navigation inside
// its shadow root.
import { Component, Element, Event, Prop, State, Watch, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import type { SideNavigationItem } from './side-navigation.types';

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
 * @fires bx-toggle - When a group or the narrow list opens or closes. The detail holds `open` and, for a group, `label`.
 * @part navigation - The native nav element.
 * @part toggle - The button that opens the list in the narrow range.
 * @part list - The top-level list.
 * @part link - One link.
 * @part expander - The chevron button of a group.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-side-navigation',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'side-navigation.css', 'side-navigation.host.css'],
  shadow: true,
})
export class BxSideNavigation {
  @Element() host!: HTMLElement;

  /** The entries to show, as a list. */
  @Prop({ mutable: true }) items: SideNavigationItem[] = [];
  /** The accessible name of the navigation. */
  @Prop() label = 'Section';
  /** The text of the button that opens the list in the narrow range. */
  @Prop() toggleLabel = 'In this section';
  /** Draws a rail of icons in place of the list of fixed width. */
  @Prop({ reflect: true }) collapsed = false;
  /** Whether the list is open in the narrow range. */
  @Prop({ reflect: true, mutable: true }) open = false;

  @State() openGroups = new Set<number>();
  /** When a group or the narrow list opens or closes. The detail holds `open` and, for a group, `label`. */
  @Event({ eventName: 'bx-toggle', bubbles: true, composed: true, cancelable: false }) bxToggle!: EventEmitter<{ open: boolean; label?: string }>;

  // The group that holds the current page starts open.
  @Watch('items')
  itemsChanged(): void {
    const open = new Set(this.openGroups);
    (this.items ?? []).forEach((item, index) => {
      if (item.children?.some((child) => child.current)) open.add(index);
    });
    this.openGroups = open;
  }

  componentWillLoad(): void {
    applyDefaults<BxSideNavigation>(this, DEFAULTS);
    this.itemsChanged();
  }

  componentWillRender(): void {
    applyDefaults<BxSideNavigation>(this, DEFAULTS);
  }

  private setOpen(open: boolean): void {
    if (open === this.open) return;
    this.open = open;
    this.bxToggle.emit({ open });
  }

  private toggleGroup(index: number): void {
    const open = new Set(this.openGroups);
    const opening = !open.has(index);
    if (opening) open.add(index); else open.delete(index);
    this.openGroups = open;
    this.bxToggle.emit({ open: opening, label: this.items[index]?.label });
  }

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.open) {
      event.preventDefault();
      this.setOpen(false);
      this.host.shadowRoot?.querySelector<HTMLElement>('.bx-side-navigation__toggle')?.focus();
    }
  };

  private renderLink(item: SideNavigationItem, { child = false, parent = false }: LinkOptions = {}) {
    const showIcon = !child && (item.icon || this.collapsed);
    return (
      <a part="link" class={{
        'bx-side-navigation__link': true,
        'bx-side-navigation__link--child': child,
        'bx-side-navigation__link--parent': parent,
        'bx-side-navigation__link--has-current': parent && Boolean(item.children?.some((entry) => entry.current)),
      }} href={item.href ?? item.children?.[0]?.href ?? '#'} aria-current={item.current ? 'page' : undefined}
        title={this.collapsed && !child ? item.label : undefined}>
        {showIcon ? <Icon name={item.icon ?? 'document'} class="bx-side-navigation__icon" /> : null}
        <span class="bx-side-navigation__label">{item.label}</span>
      </a>
    );
  }

  private renderGroup(item: SideNavigationItem, index: number) {
    const open = this.openGroups.has(index);
    const id = `group-${index}`;
    return (
      <li class="bx-side-navigation__item">
        <div class="bx-side-navigation__row">
          {this.renderLink(item, { parent: true })}
          <button part="expander" class="bx-side-navigation__expander" type="button" aria-expanded={open ? 'true' : 'false'}
            aria-controls={id} aria-label={`${item.label} pages`} onClick={() => this.toggleGroup(index)}>
            <Icon name={open ? 'chevron-up' : 'chevron-down'} class="bx-side-navigation__icon" />
          </button>
        </div>
        <ul class="bx-side-navigation__sublist" id={id} hidden={!open}>
          {(item.children ?? []).map((child) => <li>{this.renderLink(child, { child: true })}</li>)}
        </ul>
      </li>
    );
  }

  private renderItem(item: SideNavigationItem, index: number) {
    if (!item.children?.length) {
      return <li class="bx-side-navigation__item"><div class="bx-side-navigation__row">{this.renderLink(item)}</div></li>;
    }
    return this.renderGroup(item, index);
  }

  render() {
    const classes = {
      'bx-side-navigation': true,
      'bx-side-navigation--adaptive': true,
      'bx-side-navigation--collapsed': this.collapsed,
      'bx-side-navigation--open': this.open,
    };
    return (
      <nav part="navigation" class={classes} aria-label={this.label} onKeyDown={this.handleKeydown}>
        <button part="toggle" class="bx-side-navigation__toggle" type="button" aria-expanded={this.open ? 'true' : 'false'}
          aria-controls="list" onClick={() => this.setOpen(!this.open)}>
          <span>{this.toggleLabel}</span>
          <Icon name={this.open ? 'chevron-up' : 'chevron-down'} class="bx-side-navigation__icon" />
        </button>
        <ul part="list" class="bx-side-navigation__list" id="list">
          {this.items.map((item, index) => this.renderItem(item, index))}
        </ul>
      </nav>
    );
  }
}
