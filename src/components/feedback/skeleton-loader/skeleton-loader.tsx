// Implements components/skeleton-loader/spec.md, spec version 0.1.0. Renders the css-elements skeleton loader inside
// its shadow root.
import { Component, Element, Prop, State, Watch, h } from '@stencil/core';
import type { VNode } from '@stencil/core';

const CLEAR_MS = 2000;
// Every placeholder shape is a bx-skeleton-shape. The part names stay text, heading, block, and circle.
const VARIANT: Readonly<Record<string, string>> = { text: '', heading: 'title', block: 'panel', circle: 'circle' };
const SHORT = 'bx-skeleton-shape--short';
const MEDIUM = 'bx-skeleton-shape--medium';

const shape = (kind: string, modifier = ''): VNode => {
  const variant = VARIANT[kind] ? `bx-skeleton-shape--${VARIANT[kind]}` : '';
  return <span part={kind} class={['bx-skeleton-shape', variant, modifier].filter(Boolean).join(' ')}></span>;
};

const textLayout = (): VNode => (
  <div class="bx-skeleton-loader__layout">
    {shape('heading')}{shape('text')}{shape('text')}{shape('text')}{shape('text', MEDIUM)}
  </div>
);

const cardLayout = (): VNode => (
  <div class="bx-skeleton-loader__card">
    <div class="bx-skeleton-loader__row">{shape('circle')}<div class="bx-skeleton-loader__cell">{shape('heading')}</div></div>
    {shape('text')}{shape('text', MEDIUM)}{shape('block')}
  </div>
);

const listRow = (): VNode => (
  <div class="bx-skeleton-loader__row">{shape('circle')}
    <div class="bx-skeleton-loader__lines">{shape('text')}{shape('text', SHORT)}</div>
  </div>
);

const tableRow = (): VNode => (
  <div class="bx-skeleton-loader__row">
    <div class="bx-skeleton-loader__cell bx-skeleton-loader__cell--wide">{shape('text', MEDIUM)}</div>
    <div class="bx-skeleton-loader__cell bx-skeleton-loader__cell--optional bx-skeleton-loader__cell--wide">{shape('text')}</div>
    <div class="bx-skeleton-loader__cell">{shape('text', SHORT)}</div>
  </div>
);

// The built-in layouts. Each matches the layout of the content it stands for.
const PRESETS: Readonly<Record<string, () => VNode>> = {
  text: textLayout,
  card: cardLayout,
  list: () => <div class="bx-skeleton-loader__layout">{[1, 2, 3, 4].map(() => listRow())}</div>,
  'table-rows': () => <div>{[1, 2, 3, 4, 5].map(() => tableRow())}</div>,
};

/**
 * Shows gray placeholder shapes while `loading` is set, then the slotted content. Put your own shapes in the
 * `skeleton` slot, or pick a built-in layout with `preset`.
 *
 * @slot - The content. It does not render while `loading` is set.
 * @slot skeleton - Your own placeholder shapes. Without it, `preset` supplies the shapes.
 * @part container - The wrapper. It carries `aria-busy` while loading.
 * @part skeleton - The placeholder area, hidden from assistive technology.
 * @part content - The content area.
 * @part text - A text line shape in a preset.
 * @part heading - A heading line shape in a preset.
 * @part block - A rectangle shape in a preset.
 * @part circle - A circle shape in a preset.
 * @part status - The visually hidden live region.
 */
@Component({
  tag: 'bx-skeleton-loader',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../../media/skeleton-shape/skeleton-shape.css',
    'skeleton-loader.css', 'skeleton-loader.host.css',
  ],
  shadow: true,
})
export class BxSkeletonLoader {
  @Element() host!: HTMLElement;

  /** Shows the placeholder shapes in place of the content. */
  @Prop({ reflect: true }) loading = false;
  /** The built-in layout: text, card, list, or table-rows. */
  @Prop({ reflect: true }) preset: 'text' | 'card' | 'list' | 'table-rows' = 'text';
  /** The message announced when loading starts. */
  @Prop() label = 'Loading';
  /** The message announced when loading ends. */
  @Prop() loadedLabel = 'Loaded';

  @State() announcement = '';

  private ready = false;
  private clearTimer = 0;

  componentDidLoad(): void {
    this.ready = true;
  }

  // The status speaks only when `loading` changes after the first render.
  @Watch('loading')
  onLoadingChange(): void {
    if (!this.ready) return;
    this.announcement = this.loading ? this.label : this.loadedLabel;
    clearTimeout(this.clearTimer);
    this.clearTimer = window.setTimeout(() => { this.announcement = ''; }, CLEAR_MS);
  }

  disconnectedCallback(): void {
    clearTimeout(this.clearTimer);
  }

  render() {
    const custom = [...this.host.children].some((child) => child.getAttribute('slot') === 'skeleton');
    const layout = PRESETS[this.preset] ?? textLayout;
    // aria-busy sits on the container. The status is outside it, because a busy region can hold back announcements.
    return [
      <div part="container" class="bx-skeleton-loader" aria-busy={this.loading ? 'true' : 'false'}>
        {this.loading
          ? <div part="skeleton" aria-hidden="true">{custom ? <slot name="skeleton"></slot> : layout()}</div>
          : <div part="content"><slot></slot></div>}
      </div>,
      <p part="status" class="bx-skeleton-loader__status" role="status">{this.announcement}</p>,
    ];
  }
}
