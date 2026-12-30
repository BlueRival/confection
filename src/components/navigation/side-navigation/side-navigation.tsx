// The entries of a section of an application, at the side of its pages.
import { Component, Element, Event, Prop, State, Watch, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import { choiceOf, menuSections } from '../../../shared/dropdown-menu/menu-choice';
import type { MenuSection } from '../../../shared/dropdown-menu/menu-choice';
import { entryControl } from '../../../shared/entry-control';
import type { Entry, EntryChoice } from '../../../shared/entry.types';
import { textOf } from '../../../shared/language/language';
import { CfInteractive } from '../../../shared/interactive';
import { StickyRegion } from '../../../shared/sticky-region';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { items: [] as Entry[] };

interface LinkOptions {
  readonly child?: boolean;
  /** For the name of a group: opens and closes it. */
  readonly toggle?: () => void;
}

/**
 * The entries of one section of an application, which stay on the page. They are the same entries as those of `cf-dropdown-menu`: `{ label, href, value,
 * icon, current, disabled, warning, divider, heading, children }`. An entry without `href` is a button, and `cf-select` reports the choice.
 * At the wide range it is a list of fixed width, or a rail
 * of icons when `collapsed` is set. Below the wide range it is one button, "In this section", that opens the list.
 * It responds to the width of the nearest container, so place it in a layout where that container spans the page.
 *
 * @part navigation - The native nav element.
 * @part toggle - The button that opens the list in the narrow range.
 * @part list - The top-level list.
 * @part link - One link.
 * @part heading - The words above some of the entries.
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
  @Prop({ mutable: true }) items: Entry[] = [];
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

  /** When the user chooses an entry. `detail.value` is its `value`, or its `label` when it has no value. */
  @Event({ eventName: 'cf-select', bubbles: true, composed: true, cancelable: false }) cfSelect!: EventEmitter<EntryChoice>;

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

  private readonly choose = (event: Event, item: Entry, toggle?: () => void): void => {
    if (item.disabled) {
      event.preventDefault();
      return;
    }
    if (toggle) {
      toggle();
      return;
    }
    this.cfSelect.emit(choiceOf(item));
  };

  // A group leads to its own page or to its first one. A group that has neither opens and closes.
  private renderLink(item: Entry, { child = false, toggle }: LinkOptions = {}) {
    const isParent = Boolean(toggle);
    const target = { ...item, href: item.href ?? item.children?.[0]?.href };
    const control = {
      part: 'link',
      class: {
        'cf-side-navigation__link': true,
        'cf-side-navigation__link--child': child,
        'cf-side-navigation__link--parent': isParent,
        'cf-side-navigation__link--warning': Boolean(item.warning),
        'cf-side-navigation__link--has-current': Boolean(item.children?.some((entry) => entry.current)),
      },
      title: this.collapsed && !child ? item.label : undefined,
      onClick: (event: MouseEvent) => this.choose(event, item, target.href ? undefined : toggle),
    };
    const showIcon = !child && (item.icon || this.collapsed);
    return entryControl(target, control, [
      showIcon ? <Icon name={item.icon ?? 'document'} class="cf-side-navigation__icon" /> : null,
      <span class="cf-side-navigation__label">{item.label}</span>,
    ]);
  }

  private renderGroup(item: Entry, index: number) {
    const open = this.openGroups.has(index);
    const id = `group-${index}`;
    const toggle = (): void => this.toggleGroup(index);
    return [
      <div class="cf-side-navigation__row">
        {this.renderLink(item, { toggle })}
        <button
          part="expander"
          class="cf-side-navigation__expander"
          type="button"
          aria-expanded={open ? 'true' : 'false'}
          aria-controls={id}
          aria-label={textOf(this.host, 'groupPages', { name: item.label })}
          onClick={toggle}
        >
          <Icon name={open ? 'chevron-up' : 'chevron-down'} class="cf-side-navigation__icon" />
        </button>
      </div>,
      <ul class="cf-side-navigation__sublist" id={id} hidden={!open}>
        {(item.children ?? []).map((child) => (
          <li>{this.renderLink(child, { child: true })}</li>
        ))}
      </ul>,
    ];
  }

  private renderItem(item: Entry, index: number) {
    return (
      <li class={{ 'cf-side-navigation__item': true, 'cf-side-navigation__item--divided': Boolean(item.divider && !item.heading) }}>
        {item.children?.length ? this.renderGroup(item, index) : <div class="cf-side-navigation__row">{this.renderLink(item)}</div>}
      </li>
    );
  }

  // The entries in their parts: the heading that names a part holds its entries in a list of their own.
  private renderSection({ heading, start, items }: MenuSection<Entry>) {
    const entries = items.map((item, place) => this.renderItem(item, start + place));
    if (!heading) {
      return entries;
    }
    const id = `heading-${start}`;
    return (
      <li class={{ 'cf-side-navigation__section': true, 'cf-side-navigation__item--divided': Boolean(items[0]?.divider) }}>
        <span part="heading" class="cf-side-navigation__heading" id={id}>
          {heading}
        </span>
        <ul class="cf-side-navigation__sublist" aria-labelledby={id}>
          {entries}
        </ul>
      </li>
    );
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
          {menuSections(this.items).map((section) => this.renderSection(section))}
        </ul>
      </nav>
    );
  }
}
