// Implements components/in-page-navigation/spec.md, spec version 0.1.0. Renders the css-elements in-page navigation
// inside its shadow root.
import { Component, Element, Event, Prop, Watch, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import type { InPageItem } from './in-page-navigation.types';
import { intersectionObserver } from '../../../shared/observers';
import type { IntersectionWatch } from '../../../shared/observers';
import { textOf } from '../../../shared/language/language';
import { CfInteractive } from '../../../shared/interactive';
import { StickyRegion } from '../../../shared/sticky-region';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { items: [] as InPageItem[] };

/**
 * A list titled "On this page" that links to the sections of the page and marks the section in view.
 *
 * `items` is an array of `{ id, label, level }`. `id` is the id of the section heading. `level` is 2 (default) or 3.
 * With `sticky`, the list stays at the top of its column. Put it in a column as tall as the content.
 *
 * @part nav - The nav element.
 * @part heading - The "On this page" heading.
 * @part list - The list of links.
 * @part item - One list item.
 * @part link - One link. The current one has aria-current="location".
 */
@Component({
  tag: 'cf-in-page-navigation',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'in-page-navigation.css',
    'in-page-navigation.host.css',
    '../../../shared/sticky-region.css',
  ],
  shadow: true,
})
export class CfInPageNavigation extends CfInteractive {
  @Element() host!: HTMLElement;

  /** The entries to show, as a list. */
  @Prop({ mutable: true }) items: InPageItem[] = [];
  /** The text of the heading. Without it, the text `onThisPage` of the language of the page: "On this page" in English. */
  @Prop() heading?: string;
  /** The accessible name of the navigation. When empty, the heading is used. */
  @Prop() label = '';
  /** Keeps the list at the top of its column while the page scrolls. */
  @Prop({ reflect: true }) sticky = false;
  /** The id of the section that is in view. The value that the page sets holds until a section comes into view, and above the first section. */
  @Prop({ reflect: true, mutable: true }) current = '';
  /** The section in view changed. `detail.id` is the id of the section, or empty before the first one. */
  @Event({ eventName: 'cf-change', bubbles: true, composed: true, cancelable: false }) cfChange!: EventEmitter<{ id: string }>;

  private readonly region = new StickyRegion();
  private readonly visible = new Set<string>();
  private given = '';
  private observer: IntersectionWatch | null = null;
  private readonly onScroll = (): void => this.mark();

  @Watch('sticky')
  stickyChanged(): void {
    this.region.watch(this.sticky);
  }

  @Watch('items')
  itemsChanged(): void {
    this.observe();
  }

  componentWillLoad(): void {
    this.given = this.current;
  }

  componentWillRender(): void {
    applyDefaults<CfInPageNavigation>(this, DEFAULTS);
  }

  componentDidLoad(): void {
    this.observe();
  }

  connectedCallback(): void {
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.stickyChanged();
  }

  disconnectedCallback(): void {
    window.removeEventListener('scroll', this.onScroll);
    this.region.stop();
    this.observer?.disconnect();
  }

  private section(id: string): HTMLElement | null {
    const root = this.host.getRootNode();
    if (root instanceof Document || root instanceof ShadowRoot) {
      return root.getElementById(id) ?? root.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
    }
    return null;
  }

  private isAbove({ id }: InPageItem): boolean {
    const top = this.section(id)?.getBoundingClientRect().top;
    return top !== undefined && top < 0;
  }

  // The band is the top third of the window. The first section in list order that has its heading in the band is current. With no heading in the band,
  // the reader is in the text under the last heading above it.
  private inView(): InPageItem | undefined {
    const items = this.items ?? [];
    // At the end of the page the last heading may never reach the band, so the last section is current.
    const isAtEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (isAtEnd) {
      return items.at(-1);
    }
    return items.find((item) => this.visible.has(item.id)) ?? items.findLast((item) => this.isAbove(item));
  }

  // Marks the section in view. Before the first heading, the value that the page gave holds.
  private mark(): void {
    this.setCurrent(this.inView()?.id ?? this.given);
  }

  private observe(): void {
    this.observer?.disconnect();
    this.visible.clear();
    const items = this.items ?? [];
    this.observer = intersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.visible.add(entry.target.id);
          } else {
            this.visible.delete(entry.target.id);
          }
        }
        this.mark();
      },
      { rootMargin: '0px 0px -66% 0px' },
    );
    for (const item of items) {
      const target = this.section(item.id);
      if (target) {
        this.observer.observe(target);
      }
    }
  }

  private setCurrent(id: string): void {
    if (id === this.current) {
      return;
    }
    this.current = id;
    this.cfChange.emit({ id });
  }

  private go(event: Event, item: InPageItem): void {
    const target = this.section(item.id);
    if (!target) {
      return;
    }
    event.preventDefault();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('tabindex', '-1');
    }
    target.focus({ preventScroll: true });
    history.replaceState(null, '', `#${item.id}`);
    this.setCurrent(item.id);
  }

  private renderItem(item: InPageItem) {
    return (
      <li part="item" class={{ 'cf-in-page-navigation__item': true, 'cf-in-page-navigation__item--nested': item.level === 3 }}>
        <a
          part="link"
          class="cf-in-page-navigation__link"
          href={`#${item.id}`}
          aria-current={item.id === this.current ? 'location' : undefined}
          onClick={(event) => this.go(event, item)}
        >
          {item.label}
        </a>
      </li>
    );
  }

  render() {
    return (
      <nav part="nav" class={{ 'cf-in-page-navigation': true }} aria-label={this.label || (this.heading ?? textOf(this.host, 'onThisPage'))}>
        <p part="heading" class="cf-in-page-navigation__heading">
          {this.heading ?? textOf(this.host, 'onThisPage')}
        </p>
        <ul part="list" class="cf-in-page-navigation__list">
          {this.items.map((item) => this.renderItem(item))}
        </ul>
      </nav>
    );
  }
}
