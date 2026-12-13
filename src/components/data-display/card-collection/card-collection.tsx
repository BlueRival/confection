// Implements components/card-collection/spec.md, spec version 0.1.0. Renders the css-elements card collection, card,
// select, and status pill inside its shadow root.
import { Component, Element, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import type { CollectionCard, SortOption } from './card-collection.types';
import type { SortOrder } from '../../../shared/setting-types';

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = {
  cards: [] as CollectionCard[],
  sortOptions: [] as SortOption[],
};

// Cards that have no value for the sort key go last, and equal cards keep their order.
function compareCards(a: { card: CollectionCard; index: number }, b: { card: CollectionCard; index: number }, option: SortOption): number {
  const x = a.card[option.key];
  const y = b.card[option.key];
  if ((x === null || x === undefined) && (y === null || y === undefined)) return a.index - b.index;
  if (x === null || x === undefined) return 1;
  if (y === null || y === undefined) return -1;
  const order = typeof x === 'number' && typeof y === 'number' ? x - y : collator.compare(String(x), String(y));
  return order * (option.direction === 'descending' ? -1 : 1) || a.index - b.index;
}

/**
 * A responsive grid of summary or link cards with a count and an optional sort.
 *
 * `cards` is an array of `{ id, title, description, href, eyebrow, meta, status }`, where `status` is `{ label, tone }`.
 * `sortOptions` is an array of `{ value, label, key, direction }`.
 *
 * @fires bx-sort - The user chose a sort option. `detail` is `{ value, key, direction }`.
 * @part header - The row with the count and the sort control.
 * @part count - The count of cards.
 * @part sort - The sort select.
 * @part list - The list of cards.
 * @part card - One card.
 * @part link - The title link of a card.
 * @part empty - The message shown when there are no cards.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-card-collection',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../../cards/card/card.css', '../../inputs/select/select.css',
    '../../status/status-pill/status-pill.css', 'card-collection.css', 'card-collection.host.css',
  ],
  shadow: true,
})
export class BxCardCollection {
  @Element() host!: HTMLElement;

  /** The cards to show, as a list. */
  @Prop({ mutable: true }) cards: CollectionCard[] = [];
  /** The choices of the sort field, each with a value, a label, a key, and a direction. */
  @Prop({ mutable: true }) sortOptions: SortOption[] = [];
  /** The value of the chosen sort option. */
  @Prop({ mutable: true, reflect: true }) sort = '';
  /** The word for the cards, used in the count. */
  @Prop() noun = 'items';
  /** The word for one card, used when the count is 1. */
  @Prop() nounSingular = '';
  /** The text shown when there are no cards. */
  @Prop() emptyMessage = 'Nothing to show.';
  /** Leaves sorting and filtering to the server and only announces what the reader asked for. */
  @Prop({ reflect: true }) serverSide = false;
  /** The accessible name of the list of cards. */
  @Prop() label = '';

  /** The user chose a sort option. `detail` is `{ value, key, direction }`. */
  @Event({ eventName: 'bx-sort', bubbles: true, composed: true, cancelable: false }) bxSort!: EventEmitter<{ value: string; key: string | undefined; direction: SortOrder | undefined }>;

  componentWillRender(): void {
    applyDefaults<BxCardCollection>(this, DEFAULTS);
  }

  private ordered(): CollectionCard[] {
    const option = this.sortOptions.find((o) => o.value === this.sort);
    if (this.serverSide || !option) return this.cards;
    return this.cards
      .map((card, index) => ({ card, index }))
      .sort((a, b) => compareCards(a, b, option))
      .map(({ card }) => card);
  }

  private countText(): string {
    const n = this.cards.length;
    const singular = this.nounSingular || this.noun.replace(/s$/, '');
    return `${n} ${n === 1 ? singular : this.noun}`;
  }

  private readonly handleSort = (event: Event): void => {
    this.sort = (event.target as HTMLSelectElement).value;
    const option = this.sortOptions.find((o) => o.value === this.sort);
    this.bxSort.emit({ value: this.sort, key: option?.key, direction: option?.direction });
  };

  private renderFooter(card: CollectionCard): VNode | null {
    if (!(card.status || card.meta)) return null;
    const tone = card.status?.tone;
    return (
      <div class="bx-card__footer">
        {card.status ? <span class={{ 'bx-status-pill': true, [`bx-status-pill--${tone}`]: Boolean(tone) }}>{card.status.label}</span> : null}
        {card.meta ? <span>{card.meta}</span> : null}
      </div>
    );
  }

  private renderCard(card: CollectionCard): VNode {
    return (
      <li class="bx-card-collection__item">
        <article part="card" class="bx-card bx-card--elevated bx-card-collection__card">
          <div class="bx-card__content">
            <div class="bx-card__header">
              {card.eyebrow ? <p class="bx-card__eyebrow">{card.eyebrow}</p> : null}
              <h3 class="bx-card__title"><a part="link" class="bx-card-collection__link" href={card.href ?? '#'}>{card.title}</a></h3>
            </div>
            {card.description ? <div class="bx-card__body"><p>{card.description}</p></div> : null}
            {this.renderFooter(card)}
          </div>
        </article>
      </li>
    );
  }

  private renderSort(): VNode | null {
    if (this.sortOptions.length <= 1) return null;
    return (
      <div class="bx-card-collection__sort">
        <label class="bx-card-collection__sort-label" htmlFor="sort">Sort by</label>
        <div class="bx-select bx-card-collection__sort-field">
          <select part="sort" id="sort" class="bx-select__control bx-select__control--sm" onChange={this.handleSort}>
            {this.sortOptions.map((o) => <option class="bx-select__option" value={o.value} selected={o.value === this.sort}>{o.label}</option>)}
          </select>
          <Icon name="chevron-down" class="bx-select__icon" />
        </div>
      </div>
    );
  }

  render(): VNode {
    const cards = this.ordered();
    return (
      <div class="bx-card-collection">
        <div part="header" class="bx-card-collection__header">
          <p part="count" class="bx-card-collection__count" role="status" aria-live="polite">{this.countText()}</p>
          {this.renderSort()}
        </div>
        {cards.length
          ? <ul part="list" class="bx-card-collection__list" aria-label={this.label || undefined}>{cards.map((c) => this.renderCard(c))}</ul>
          : <p part="empty" class="bx-card-collection__empty">{this.emptyMessage}</p>}
      </div>
    );
  }
}
