// Skeleton mode for the components that load data while the page runs. The host application sets the flag. Nothing
// here turns it on or off by itself.
//
// The flag is the attribute `skeleton` on a component:
//   skeleton or skeleton="on"   this component is a skeleton. What the application placed inside it is not touched.
//   skeleton="cascade"          this component is a skeleton, and so is every component placed inside it, at any depth.
//   skeleton="off"              this component is not a skeleton, and neither is any component placed inside it,
//                               whatever a component further out says.
//   no attribute                the component follows the nearest flag above it that reaches it.
//
// Nothing is passed down and no component looks for its children. Each component looks up through its parents for
// the nearest flag, when it is attached to the page and whenever a flag changes. So a component that is added later
// finds the flag by itself, and a flag stays where the application set it: the nearest flag wins.
//
// 2 kinds of children follow different rules:
//   - A part that a component draws itself, inside its shadow root, always follows that component.
//   - A component that the application placed inside another one follows it only when the flag cascades.
//
// What a skeleton owes a reader, whichever component it is:
//   - It says that it is busy to assistive technology: the component carries aria-busy="true" while it is a skeleton.
//   - It takes no click: a click on it, or on anything it draws, reaches no listener.
//   - It takes no focus: the skeleton is drawn in place of the content, and has nothing in it that takes focus.
//
// A component with skeleton mode extends BxSkeletonElement, at the end of this file, and lists the two stylesheets of the
// skeleton last in its styleUrls: media/skeleton-shape/skeleton-shape.css and feedback/skeleton-loader/skeleton-loader.css.
import { Method, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { mutationObserver } from './observers';

const CAPABLE = Symbol.for('design-system.skeleton');
const SHADOW_ROOT = 11;
// Every attached component with skeleton mode, with the function that makes it look up its flag again.
const attached = new Map<Element, () => void>();

interface Flag { readonly on: boolean; readonly cascade: boolean }

const isCapable = (element: Element): boolean => Reflect.get(element, CAPABLE) === true;

function flagOf(element: Element): Flag | null {
  if (!isCapable(element) || !element.hasAttribute('skeleton')) return null;
  const value = element.getAttribute('skeleton');
  if (value === 'off') return { on: false, cascade: true };
  return { on: true, cascade: value === 'cascade' };
}

const hostOf = (node: Node): Element | null => (node.nodeType === SHADOW_ROOT && node instanceof ShadowRoot ? node.host : null);

// True when the element is a skeleton right now: by its own flag, or by the nearest flag above that reaches it.
export function skeletonStateOf(element: Element): boolean {
  const own = flagOf(element);
  if (own) return own.on;
  let node: Node = element;
  for (;;) {
    const parent = node.parentNode;
    if (!parent) return false;
    const host = hostOf(parent);
    if (host) {
      // The walk left a shadow root: the host drew this element, so the element follows the host.
      const flag = flagOf(host);
      if (flag) return flag.on;
      node = host;
      continue;
    }
    const flag = parent instanceof Element ? flagOf(parent) : null;
    if (flag?.cascade) return flag.on;
    node = parent;
  }
}

// The number of rows that the skeleton of a list draws when `skeleton-rows` is not set. A list component declares the setting:
// `@Prop() skeletonRows = DEFAULT_SKELETON_ROWS;`.
export const DEFAULT_SKELETON_ROWS = 5;

export type SkeletonKind = 'area' | 'rows' | 'lines' | 'line';

const shapeClass = (variant: string): string => (variant ? `bx-skeleton-shape bx-skeleton-shape--${variant}` : 'bx-skeleton-shape');

export const shape = (variant = ''): VNode => <span class={shapeClass(variant)}></span>;
// A shape that stands for one line of the text around it: the height of that text's line, in the size of that text, so a row of shapes is as
// high as a row of data in any text style.
export const lineShape = (variant = ''): VNode => <span class={shapeClass(variant)} style={{ fontSize: 'inherit', blockSize: '1lh' }}></span>;
// The columns that the skeleton of a table draws: the ones the page gave the table, or 3 when it gave none yet, each with a shape for its label.
const SKELETON_COLUMNS = 3;
export const skeletonColumns = <T extends { readonly label: string }>(columns: readonly T[] | null | undefined): readonly (T | { readonly label: string })[] =>
  (columns && columns.length > 0 ? columns : Array.from({ length: SKELETON_COLUMNS }, () => ({ label: '' })));
export const skeletonLabel = (column: { readonly label: string }): string | VNode => column.label || lineShape('short');
// The area of a component that states its height in pixels is that tall, so the page does not move when the data arrives. One that states none has the shape of a picture.
const area = (height: unknown): VNode => (typeof height === 'number' && height > 0
  ? <span class="bx-skeleton-shape bx-skeleton-shape--panel" style={{ blockSize: `${height}px` }}></span>
  : shape('block'));
// The drawings, by what the component shows when its data is there.
const DRAWINGS: Record<SkeletonKind, (height: unknown, rows: number) => VNode | VNode[]> = {
  // A chart, a map, or a grid of cells: one area.
  area,
  // A table or a list: as many rows as the component says, each the height of a row of data.
  rows: (_height, rows) => Array.from({ length: rows }, () => <div class="bx-skeleton-loader__row">{shape()}</div>),
  // Lines of text: a heading and three lines.
  lines: () => [shape('title'), shape(), shape(), shape('medium')],
  // A small chart that sits in a line of text or in a cell.
  line: () => shape(),
};

// The skeleton of a component: `kind` is area, rows, lines, or line, `height` is the height that the component states, if
// it states one, and `rows` is the number of rows of a list. It is hidden from assistive technology, because the component
// itself says that it is busy.
export const skeletonOf = (kind: SkeletonKind, height: unknown, rows: number): VNode => (
  <div part="skeleton" class={kind === 'rows' ? 'bx-skeleton-loader__layout bx-skeleton-loader__layout--rows' : 'bx-skeleton-loader__layout'} aria-hidden="true">
    {DRAWINGS[kind](height, rows)}
  </div>
);

// A count of rows that is not a whole number of 0 or more is the default.
const rowCount = (value: unknown): number => (typeof value === 'number' && Number.isInteger(value) && value >= 0 ? value : DEFAULT_SKELETON_ROWS);

function refresh(): void {
  for (const apply of attached.values()) apply();
}

// The base class of a component of the library that has skeleton mode. The subclass is the component, and declares the
// host element (`@Element() host`). It draws its content in renderLoaded, in place of render. A component whose skeleton
// keeps the frame of its loaded form (its title, its header, the padding and the borders of its rows) draws it in
// renderSkeleton(rows), with the shapes of its content inside that frame. The root element of that drawing has
// `part="skeleton"`, `aria-hidden="true"`, and `inert`, and each row of shapes has the attribute `data-skeleton-row`.
export abstract class BxSkeletonElement {
  abstract host: HTMLElement;
  // What a subclass may declare as a setting: the rows of its list.
  declare skeletonRows?: number;

  // The height that the component states in pixels, if it has a `height` (a setting or a getter of its own).
  private get statedHeight(): unknown {
    return Reflect.get(this, 'height');
  }
  renderSkeleton?(rows: number): VNode;
  abstract renderLoaded(): VNode | VNode[] | null;

  // Which skeleton the component draws: area, rows, lines, or line.
  protected skeletonKind: SkeletonKind = 'lines';

  /** True while this component shows its skeleton, by its own flag or by one above it. The component sets it. */
  @Prop({ mutable: true, reflect: true }) skeletonActive = false;

  // The flag is an attribute that this component does not own as a setting, so it watches the attribute itself.
  private readonly flagWatcher = mutationObserver(() => refresh());

  // A click on a skeleton reaches no listener: not one of the component, and not one that the application put on it.
  private readonly stopWhileSkeleton = (event: Event): void => {
    if (!this.skeletonActive) return;
    event.stopImmediatePropagation();
    event.preventDefault();
  };

  /**
   * Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself.
   * `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })`
   * says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag
   * of this component, and it follows what is above again.
   */
  @Method()
  async skeleton(on: boolean, options: { cascade?: boolean } = {}): Promise<void> {
    if (on) this.host.setAttribute('skeleton', options.cascade ? 'cascade' : 'on');
    else if (options.cascade) this.host.setAttribute('skeleton', 'off');
    else this.host.removeAttribute('skeleton');
  }

  connectedCallback(): void {
    Reflect.set(this.host, CAPABLE, true);
    this.host.addEventListener('click', this.stopWhileSkeleton, true);
    this.flagWatcher.observe(this.host, { attributes: true, attributeFilter: ['skeleton'] });
    attached.set(this.host, () => this.applySkeleton());
    // A component that arrives with a flag changes what the components inside it must show.
    if (this.host.hasAttribute('skeleton')) refresh();
    else this.applySkeleton();
  }

  disconnectedCallback(): void {
    this.host.removeEventListener('click', this.stopWhileSkeleton, true);
    this.flagWatcher.disconnect();
    attached.delete(this.host);
  }

  private applySkeleton(): void {
    const active = skeletonStateOf(this.host);
    if (active === this.skeletonActive) return;
    this.skeletonActive = active;
    if (active) this.host.setAttribute('aria-busy', 'true');
    else this.host.removeAttribute('aria-busy');
  }

  render(): VNode | VNode[] | null {
    if (!this.skeletonActive) return this.renderLoaded();
    const rows = rowCount(this.skeletonRows);
    return this.renderSkeleton ? this.renderSkeleton(rows) : skeletonOf(this.skeletonKind, this.statedHeight, rows);
  }
}
