// Implements components/card-collection/spec.md, spec version 0.1.0. Renders the css-elements card collection, card,
// select, and status pill inside its shadow root.
import { Component, Element, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import type { CollectionCard, SortOption } from './card-collection.types';
import type { SortOrder } from '../../../shared/setting-types';
import { textOf } from '../../../shared/language/language';
import { written } from '../../../shared/printable';
import { targetOf } from '../../../shared/event-target';

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = {
  cards: [] as CollectionCard[],
  sortOptions: [] as SortOption[],
};

// A status is an object: its label stands for it.
const sortValue = (card: CollectionCard, key: string): CollectionCard[string] => (key === 'status' ? card.status?.label : card[key]);

// Cards that have no value for the sort key go last, and equal cards keep their order.
function compareCards(a: { card: CollectionCard; index: number }, b: { card: CollectionCard; index: number }, option: SortOption): number {
  const x = sortValue(a.card, option.key);
  const y = sortValue(b.card, option.key);
  if ((x === null || x === undefined) && (y === null || y === undefined)) {
    return a.index - b.index;
  }
  if (x === null || x === undefined) {
    return 1;
  }
  if (y === null || y === undefined) {
    return -1;
  }
  const order = typeof x === 'number' && typeof y === 'number' ? x - y : collator.compare(written(x), written(y));
  return order * (option.direction === 'descending' ? -1 : 1) || a.index - b.index;
}

/**
 * A responsive grid of summary or link cards with a count and an optional sort.
 *
 * `cards` is an array of `{ id, title, description, href, eyebrow, meta, status }`, where `status` is `{ label, tone }`.
 * `sortOptions` is an array of `{ value, label, key, direction }`.
 *
 * @fires cf-sort - The user chose a sort option. `detail` is `{ value, key, direction }`.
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
  tag: 'cf-card-collection',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../cards/card/card.css',
    '../../inputs/select/select.css',
    '../../status/status-pill/status-pill.css',
    'card-collection.css',
    'card-collection.host.css',
  ],
  shadow: true,
})
export class CfCardCollection {
  @Element() host!: HTMLElement;

  /** The cards to show, as a list. */
  @Prop({ mutable: true }) cards: CollectionCard[] = [];
  /** The choices of the sort field, each with a value, a label, a key, and a direction. */
  @Prop({ mutable: true }) sortOptions: SortOption[] = [];
  /** The value of the chosen sort option. */
  @Prop({ mutable: true, reflect: true }) sort = '';
  /** The word for the cards, used in the count. Without it, the text `items` of the language of the page: "items" in English. */
  @Prop() noun?: string;
  /** The word for one card, used when the count is 1. */
  @Prop() nounSingular = '';
  /** The text shown when there are no cards. Without it, the text `nothingToShow` of the language of the page: "Nothing to show." in English. */
  @Prop() emptyMessage?: string;
  /** Leaves sorting and filtering to the server and only announces what the reader asked for. */
  @Prop({ reflect: true }) serverSide = false;
  /** The accessible name of the list of cards. */
  @Prop() label = '';

  /** The user chose a sort option. `detail` is `{ value, key, direction }`. */
  @Event({ eventName: 'cf-sort', bubbles: true, composed: true, cancelable: false }) cfSort!: EventEmitter<{
    value: string;
    key: string | undefined;
    direction: SortOrder | undefined;
  }>;

  componentWillRender(): void {
    applyDefaults<CfCardCollection>(this, DEFAULTS);
  }

  private ordered(): CollectionCard[] {
    const option = this.sortOptions.find((o) => o.value === this.sort);
    if (this.serverSide || !option) {
      return this.cards;
    }
    return this.cards
      .map((card, index) => ({ card, index }))
      .toSorted((a, b) => compareCards(a, b, option))
      .map(({ card }) => card);
  }

  private countText(): string {
    const n = this.cards.length;
    const singular = this.nounSingular || (this.noun ?? textOf(this.host, 'items')).replace(/s$/, '');
    return `${n} ${n === 1 ? singular : (this.noun ?? textOf(this.host, 'items'))}`;
  }

  private readonly handleSort = (event: Event): void => {
    this.sort = targetOf(event, HTMLSelectElement).value;
    const option = this.sortOptions.find((o) => o.value === this.sort);
    this.cfSort.emit({ value: this.sort, key: option?.key, direction: option?.direction });
  };

  private renderFooter(card: CollectionCard): VNode | null {
    if (!(card.status || card.meta)) {
      return null;
    }
    const tone = card.status?.tone;
    return (
      <div class="cf-card__footer">
        {card.status ? <span class={{ 'cf-status-pill': true, [`cf-status-pill--${tone}`]: Boolean(tone) }}>{card.status.label}</span> : null}
        {card.meta ? <span>{card.meta}</span> : null}
      </div>
    );
  }

  private renderCard(card: CollectionCard): VNode {
    return (
      <li class="cf-card-collection__item">
        <article part="card" class="cf-card cf-card--elevated cf-card-collection__card">
          <div class="cf-card__content">
            <div class="cf-card__header">
              {card.eyebrow ? <p class="cf-card__eyebrow">{card.eyebrow}</p> : null}
              <h3 class="cf-card__title">
                <a part="link" class="cf-card-collection__link" href={card.href ?? '#'}>
                  {card.title}
                </a>
              </h3>
            </div>
            {card.description ? (
              <div class="cf-card__body">
                <p>{card.description}</p>
              </div>
            ) : null}
            {this.renderFooter(card)}
          </div>
        </article>
      </li>
    );
  }

  private renderSort(): VNode | null {
    if (this.sortOptions.length <= 1) {
      return null;
    }
    return (
      <div class="cf-card-collection__sort">
        <label class="cf-card-collection__sort-label" htmlFor="sort">
          {textOf(this.host, 'sortBy')}
        </label>
        <div class="cf-select cf-card-collection__sort-field">
          <select part="sort" id="sort" class="cf-select__control cf-select__control--sm" onChange={this.handleSort}>
            {this.sortOptions.map((o) => (
              <option class="cf-select__option" value={o.value} selected={o.value === this.sort}>
                {o.label}
              </option>
            ))}
          </select>
          <Icon name="chevron-down" class="cf-select__icon" />
        </div>
      </div>
    );
  }

  render(): VNode {
    const cards = this.ordered();
    return (
      <div class="cf-card-collection">
        <div part="header" class="cf-card-collection__header">
          <p part="count" class="cf-card-collection__count" role="status" aria-live="polite">
            {this.countText()}
          </p>
          {this.renderSort()}
        </div>
        {cards.length ? (
          <ul part="list" class="cf-card-collection__list" aria-label={this.label || undefined}>
            {cards.map((c) => this.renderCard(c))}
          </ul>
        ) : (
          <p part="empty" class="cf-card-collection__empty">
            {this.emptyMessage ?? textOf(this.host, 'nothingToShow')}
          </p>
        )}
      </div>
    );
  }
}
