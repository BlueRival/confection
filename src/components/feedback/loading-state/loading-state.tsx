// Implements components/loading-state/spec.md, spec version 0.2.0. Renders the css-elements loading state inside its shadow root.
import { Component, Prop, h, getElement } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { textOf } from '../../../shared/language/language';

const bar = (modifier = ''): VNode => <span class={modifier ? `cf-skeleton-shape ${modifier}` : 'cf-skeleton-shape'}></span>;

// A placeholder card with the layout of a summary card.
const cardSkeleton = (): VNode => (
  <div class="cf-loading-state__item">
    {bar('cf-skeleton-shape--title')}
    {bar('cf-skeleton-shape--value')}
    {bar()}
    {bar('cf-skeleton-shape--medium')}
  </div>
);

// A placeholder row with the columns of a table. The middle column leaves in the narrow range.
const rowSkeleton = (): VNode => (
  <div class="cf-loading-state__row">
    <div class="cf-loading-state__cell cf-loading-state__cell--wide">{bar('cf-skeleton-shape--medium')}</div>
    <div class="cf-loading-state__cell cf-loading-state__cell--optional cf-loading-state__cell--wide">{bar()}</div>
    <div class="cf-loading-state__cell">{bar('cf-skeleton-shape--short')}</div>
  </div>
);

const detailSkeleton = (): VNode => (
  <div class="cf-loading-state__item">
    <div class="cf-loading-state__row">
      {bar('cf-skeleton-shape--circle')}
      <div class="cf-loading-state__cell">{bar('cf-skeleton-shape--title')}</div>
    </div>
    {bar()}
    {bar()}
    {bar('cf-skeleton-shape--medium')}
    {bar('cf-skeleton-shape--panel')}
  </div>
);

const cardsSkeleton = (): VNode => <div class="cf-loading-state__grid cf-loading-state__grid--three">{[1, 2, 3].map(() => cardSkeleton())}</div>;

const SHAPES: Readonly<Record<string, () => VNode>> = {
  cards: cardsSkeleton,
  table: () => <div>{[1, 2, 3, 4, 5].map(() => rowSkeleton())}</div>,
  detail: detailSkeleton,
};

/**
 * A loading state shows placeholder shapes in the layout of the content while the content loads, and the content
 * itself after that. Set `loading` while the request runs, and remove it when the content arrives. The region is marked
 * busy while it loads, the shapes are hidden from assistive technology, and a hidden status message names what loads.
 *
 * @slot - The loaded content. It does not show while `loading` is set.
 * @part base - The region that loads. It sets `aria-busy` while `loading` is set.
 * @part skeleton - The placeholder shapes.
 * @part status - The visually hidden status message.
 */
@Component({
  tag: 'cf-loading-state',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../layout-primitives/stack/stack.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    'loading-state.css',
    'loading-state.host.css',
  ],
  shadow: true,
})
export class CfLoadingState {
  /** The layout of the placeholder shapes: cards, table, or detail. */
  @Prop({ reflect: true }) shape: 'cards' | 'table' | 'detail' = 'cards';
  /** Shows the placeholder shapes in place of the content. Set it while the request runs. */
  @Prop({ reflect: true }) loading = false;
  /** What is loading, as a message for screen readers. Without it, the text `loadingContent` of the language of the page: "Loading content" in English. */
  @Prop() label?: string;

  render() {
    const placeholder = SHAPES[this.shape] ?? cardsSkeleton;
    return (
      <div part="base" class="cf-loading-state cf-stack" aria-busy={this.loading ? 'true' : 'false'}>
        {this.loading ? (
          <div part="skeleton" aria-hidden="true">
            {placeholder()}
          </div>
        ) : (
          <slot></slot>
        )}
        <p part="status" class="cf-visually-hidden-text" role="status">
          {this.loading ? (this.label ?? textOf(getElement(this), 'loadingContent')) : ''}
        </p>
      </div>
    );
  }
}
