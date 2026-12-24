// Lays its children out in columns of equal width, where each one keeps its own height.
import { Component, Element, Prop, forceUpdate, h } from '@stencil/core';
import { mutationObserver, resizeObserver } from '../../../shared/observers';
import { nameSlots } from '../../../shared/slots';
import { placeItems } from './masonry.helpers';

/**
 * Columns of equal width whose items keep their own height, with the same gap everywhere. Each item goes in the column
 * that is the shortest so far, so items are read, and reached with Tab, in the order of the page. The number of columns
 * follows the width of the element.
 *
 * @slot - The items, one element for each.
 * @part grid - The area that holds the columns.
 * @part item - The box around each item.
 */
@Component({
  tag: 'cf-masonry',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/slotted-container.css', 'masonry.css', 'masonry.host.css'],
  shadow: true,
})
export class CfMasonry {
  @Element() host!: HTMLElement;

  /** The least width of a column: sm (200 px), md (280 px), or lg (384 px). As many columns as fit are used. */
  @Prop({ reflect: true }) columnWidth: 'sm' | 'md' | 'lg' = 'md';
  /** The space between the items: tight, default, or loose. */
  @Prop({ reflect: true }) gap: 'tight' | 'default' | 'loose' = 'default';

  private grid: HTMLElement | undefined;
  // Not named "children": the component is the element itself, and that name would hide the children of the element.
  private readonly changes = mutationObserver(() => forceUpdate(this.host));
  private readonly sizes = resizeObserver(() => this.place());

  connectedCallback(): void {
    this.changes.observe(this.host, { childList: true });
  }

  disconnectedCallback(): void {
    this.changes.disconnect();
    this.sizes.disconnect();
  }

  // An item changes its size when a picture or a font arrives, and when the element changes its width, because the columns share that width. The grid itself is
  // not watched: it changes its height when its items are placed, and that would be reported as a change again.
  componentDidRender(): void {
    this.sizes.disconnect();
    for (const item of this.items()) {
      this.sizes.observe(item);
    }
    this.place();
  }

  private items(): readonly HTMLElement[] {
    return [...(this.grid?.querySelectorAll<HTMLElement>('.cf-masonry__item') ?? [])];
  }

  // The number of columns and the gap come from the stylesheet, so the width of a column is stated in one place. They are read from the plain grid, because the
  // browser also counts the columns that the items were put in before, and a grid that became narrower would keep them.
  private place(): void {
    // There is nothing to measure while the element is hidden, and where a page is drawn on a server.
    if (!this.grid?.offsetWidth) {
      return;
    }
    this.grid.classList.remove('cf-masonry--placed');
    const style = getComputedStyle(this.grid);
    const columns = style.gridTemplateColumns.split(' ').length;
    const items = this.items();
    const places = placeItems(
      items.map((item) => item.offsetHeight),
      columns,
      Number.parseFloat(style.rowGap),
    );
    items.forEach((item, index) => {
      item.style.setProperty('--_column', String((places[index]?.column ?? 0) + 1));
      item.style.setProperty('--_top', `${places[index]?.top ?? 0}px`);
    });
    this.grid.classList.add('cf-masonry--placed');
  }

  render() {
    const children = [...this.host.children];
    nameSlots(children, (index) => `item-${index}`);
    return (
      <div
        part="grid"
        ref={(grid) => {
          this.grid = grid;
        }}
        class={{
          'cf-masonry': true,
          [`cf-masonry--column-${this.columnWidth}`]: this.columnWidth !== 'md',
          [`cf-masonry--gap-${this.gap}`]: this.gap !== 'default',
        }}
      >
        {children.map((_, index) => (
          <div part="item" class="cf-masonry__item cf-slotted-container">
            <slot name={`item-${index}`}></slot>
          </div>
        ))}
      </div>
    );
  }
}
