// Shows items in one row that scrolls sideways, and buttons that go to the items before and after.
import { Component, Element, Event, Prop, State, forceUpdate, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { mutationObserver, resizeObserver } from '../../../shared/observers';
import { nameSlots } from '../../../shared/slots';
import { moveFrom, rangeAt } from './carousel.helpers';
import type { Measures, Range } from './carousel.helpers';
import { textOf } from '../../../shared/language/language';

const isRightToLeft = (element: Element): boolean => getComputedStyle(element).direction === 'rtl';

/**
 * One row of items of equal width that scrolls sideways. The reader swipes or scrolls the row, or uses the two buttons, which
 * go to the items before and after the ones that show. It never moves on its own. The buttons are left out when every item fits.
 *
 * @slot - The items, one element for each.
 * @fires cf-items-change - When other items show. `detail.first` and `detail.last` are the positions of the first and the last item that show whole, counted from 1.
 * @part base - The group around everything.
 * @part heading - The heading.
 * @part position - The text that says which items show.
 * @part previous-button - The button that goes to the items before.
 * @part next-button - The button that goes to the items after.
 * @part row - The row that scrolls.
 * @part item - The box around each item.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-carousel',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../actions/button/button.css',
    'carousel.css',
    'carousel.host.css',
  ],
  shadow: true,
})
export class CfCarousel {
  @Element() host!: HTMLElement;

  /** The heading above the row. It also names the carousel for screen readers. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 2;
  /** The name for screen readers when there is no heading. */
  @Prop() label = '';
  /** The width of an item: sm (200 px), md (280 px), lg (384 px), or full, which shows one item at a time. */
  @Prop({ reflect: true }) itemWidth: 'sm' | 'md' | 'lg' | 'full' = 'md';

  /** The items that show whole, or null before the row is measured. */
  @State() range: Range | null = null;
  /** What a screen reader says after a press of a button. */
  @State() said = '';
  /** When other items show. `detail.first` and `detail.last` are positions counted from 1. */
  @Event({ eventName: 'cf-items-change', bubbles: true, composed: true, cancelable: false }) cfItemsChange!: EventEmitter<{
    first: number;
    last: number;
  }>;

  private row: HTMLElement | undefined;
  // Where the last press of a button scrolls to, until the row is there. A second press counts on from there, not from the middle of the movement.
  private aim: number | null = null;
  private readonly changes = mutationObserver(() => forceUpdate(this.host));
  private readonly sizes = resizeObserver(() => this.measure());

  connectedCallback(): void {
    this.changes.observe(this.host, { childList: true });
  }

  disconnectedCallback(): void {
    this.changes.disconnect();
    this.sizes.disconnect();
  }

  // Watching again reports the size again, so a new item and a new item width are counted too.
  componentDidRender(): void {
    this.sizes.disconnect();
    if (this.row) {
      this.sizes.observe(this.row);
    }
  }

  private items(): readonly HTMLElement[] {
    return [...(this.row?.querySelectorAll<HTMLElement>('.cf-carousel__item') ?? [])];
  }

  private measures(): Measures | null {
    const [one, two] = this.items();
    if (!this.row?.offsetWidth || !one) {
      return null;
    }
    const item = one.getBoundingClientRect().width;
    const step = two ? Math.abs(two.getBoundingClientRect().left - one.getBoundingClientRect().left) : item;
    const ring = Number.parseFloat(getComputedStyle(this.row).paddingInlineStart) || 0;
    return step > 0 ? { view: this.row.offsetWidth - 2 * ring, item, step, count: this.items().length } : null;
  }

  // How far the row is scrolled from its start. In a page that reads from right to left the browser counts down from 0.
  private scrolled(): number {
    return Math.abs(this.row?.scrollLeft ?? 0);
  }

  private measure(): void {
    const measures = this.measures();
    const next = measures && rangeAt(this.scrolled(), measures);
    const before = this.range;
    if (next?.first === before?.first && next?.last === before?.last) {
      return;
    }
    this.range = next;
    if (next && before) {
      this.cfItemsChange.emit({ ...next });
    }
  }

  private readonly handleScroll = (): void => {
    if (this.aim !== null && Math.abs(this.scrolled() - this.aim) < 1) {
      this.aim = null;
    }
    this.measure();
  };

  private readonly handleScrollEnd = (): void => {
    this.aim = null;
  };

  private move(direction: 'next' | 'previous'): void {
    const measures = this.measures();
    if (!this.row || !measures) {
      return;
    }
    const from = this.aim ?? this.scrolled();
    const to = moveFrom(from, direction, measures);
    if (Math.abs(to - from) < 1) {
      return;
    }
    this.aim = to;
    this.said = this.describe(rangeAt(to, measures), measures.count);
    this.row.scrollTo({ left: isRightToLeft(this.row) ? -to : to });
  }

  private describe({ first, last }: Range, count: number): string {
    return textOf(this.host, first === last ? 'positionOf' : 'rangeOf', { first, last, count });
  }

  // A button with nowhere to go stays focusable, so a person who presses it to the end does not lose their place.
  private renderButton(direction: 'next' | 'previous', atEnd: boolean) {
    const next = direction === 'next';
    return (
      <button
        part={`${direction}-button`}
        class="cf-button cf-button--secondary cf-button--icon-only"
        type="button"
        aria-label={textOf(this.host, next ? 'next' : 'previous')}
        aria-disabled={atEnd ? 'true' : undefined}
        onClick={() => this.move(direction)}
      >
        <Icon name={next ? 'chevron-right' : 'chevron-left'} class="cf-button__icon" />
      </button>
    );
  }

  private renderControls(range: Range, count: number) {
    return (
      <div class="cf-carousel__controls">
        <p part="position" class="cf-carousel__position">
          {this.describe(range, count)}
        </p>
        {this.renderButton('previous', range.first === 1)}
        {this.renderButton('next', range.last === count)}
      </div>
    );
  }

  render() {
    const Heading = headingTag(this.headingLevel, 2);
    const children = [...this.host.children];
    nameSlots(children, (index) => `item-${index}`);
    const scrolls = this.range !== null && (this.range.first > 1 || this.range.last < children.length);
    return (
      <div
        part="base"
        role="group"
        aria-roledescription={textOf(this.host, 'carousel')}
        aria-label={this.heading || this.label || undefined}
        class={{ 'cf-carousel': true, [`cf-carousel--${this.itemWidth}`]: this.itemWidth !== 'md' }}
      >
        {this.heading || scrolls ? (
          <div class="cf-carousel__bar">
            {this.heading ? (
              <Heading part="heading" class="cf-carousel__heading">
                {this.heading}
              </Heading>
            ) : null}
            {scrolls && this.range ? this.renderControls(this.range, children.length) : null}
          </div>
        ) : null}
        <p class="cf-visually-hidden-text" role="status">
          {this.said}
        </p>
        <ul
          part="row"
          role="list"
          class="cf-carousel__row"
          ref={(row) => {
            this.row = row;
          }}
          onScroll={this.handleScroll}
          onScrollEnd={this.handleScrollEnd}
        >
          {children.map((_, index) => (
            <li part="item" class="cf-carousel__item">
              <slot name={`item-${index}`}></slot>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
