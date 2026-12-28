// Gray shapes in the place of content that is still loading, and then the content.
import { Component, Element, Prop, State, Watch, h } from '@stencil/core';
import type { SkeletonShape } from '../../../shared/setting-types';
import { textOf } from '../../../shared/language/language';
import { layoutOf } from './skeleton.layouts';

const CLEAR_MS = 2000;

/**
 * Holds the place of content that is still loading with gray shapes. Alone it is one shape or a ready layout. Around content it shows the shapes until
 * `loaded` is set, and then the content.
 *
 * With `label`, or with content in it, it tells a screen reader what loads and when it has loaded. Without both it is a decoration that says nothing, so a
 * page can place several in an arrangement of its own.
 *
 * @slot - The content. It shows when `loaded` is set.
 * @slot skeleton - An arrangement of your own, made of more skeletons, in place of `shape`.
 * @part base - The region that loads. It says that it is busy while it loads.
 * @part skeleton - The shapes, hidden from a screen reader.
 * @part status - The message for a screen reader.
 */
@Component({
  tag: 'cf-skeleton',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../../shared/skeleton-shape.css',
    'skeleton.css',
    'skeleton.host.css',
  ],
  shadow: true,
})
export class CfSkeleton {
  @Element() host!: HTMLElement;

  /** What it draws. One shape: text, title, circle, or box. A ready layout: card, list, row (the rows of a table), or chart. */
  @Prop({ reflect: true }) shape: SkeletonShape = 'text';
  /** How many: lines of text, cards, items of a list, or rows. Without it there are 3 lines, 4 items, 5 rows, and 1 of the others. */
  @Prop() count?: number;
  /** The width of a text, a title, a circle, or a box, as a length of CSS, such as 12rem or 40%. */
  @Prop() width?: string;
  /** The height of a title, a circle, a box, or a chart, as a length of CSS. A circle is as high as it is wide without it. */
  @Prop() height?: string;
  /** Shows the content in place of the shapes. */
  @Prop({ reflect: true }) loaded = false;
  /** What loads, for a screen reader, such as "Loading projects". Without it, the text `loading` of the language of the page: "Loading" in English. */
  @Prop() label?: string;
  /** The message for a screen reader when the content is there. Without it, the text `loaded` of the language of the page: "Loaded" in English. */
  @Prop() loadedLabel?: string;

  // True for two seconds after the content has arrived.
  @State() isNews = false;

  private clearTimer = 0;

  @Watch('loaded')
  onLoadedChange(): void {
    clearTimeout(this.clearTimer);
    this.isNews = this.loaded;
    if (this.loaded) {
      this.clearTimer = window.setTimeout(() => {
        this.isNews = false;
      }, CLEAR_MS);
    }
  }

  disconnectedCallback(): void {
    clearTimeout(this.clearTimer);
  }

  private get message(): string {
    if (!this.loaded) {
      return this.label ?? textOf(this.host, 'loading');
    }
    return this.isNews ? (this.loadedLabel ?? textOf(this.host, 'loaded')) : '';
  }

  render() {
    const children = [...this.host.children];
    const isOwn = children.some((child) => child.slot === 'skeleton');
    const speaks = Boolean(this.label) || children.some((child) => child.slot !== 'skeleton');
    // The message is outside of the busy region, because a screen reader can hold back what a busy region says.
    return [
      <div part="base" aria-busy={speaks ? String(!this.loaded) : undefined}>
        {this.loaded ? (
          <slot></slot>
        ) : (
          <div part="skeleton" aria-hidden="true">
            {isOwn ? <slot name="skeleton"></slot> : layoutOf(this.shape, { count: this.count, width: this.width, height: this.height })}
          </div>
        )}
      </div>,
      speaks ? (
        <p part="status" class="cf-visually-hidden-text" role="status">
          {this.message}
        </p>
      ) : null,
    ];
  }
}
