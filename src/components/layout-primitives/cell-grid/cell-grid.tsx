// Implements components/cell-grid/spec.md, spec version 0.2.0. Renders the css-elements cell grid inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { ChildItems, SlotWatcher, itemText } from '../../../shared/slots';
import { textOf } from '../../../shared/language/language';
import { CfInteractive } from '../../../shared/interactive';

const range = (n: number): number[] => Array.from({ length: Math.max(0, Math.floor(n) || 0) }, (_, i) => i);
const flag = (element: Element, name: string): boolean => Reflect.get(element, name) === true || element.hasAttribute(name);
const count = (element: Element, name: string): number => Number(Reflect.get(element, name) ?? element.getAttribute(name)) || 0;

// What a cell between the tags says about the cell it stands for.
interface CellInfo {
  readonly slot: string;
  readonly label: string;
  readonly current: boolean;
  readonly emphasis: boolean;
  readonly participant: number;
  readonly content: boolean;
}

/**
 * A cell grid is a plot of square cells in rows or columns, such as a map of the slots of a resource. The `rows` and
 * `columns` attributes set its size, and the element draws every cell. A cell that needs a name, a state, or content is
 * a `cf-cell-grid-cell` between the tags, placed by `row` and `column` (each counted from 1, and 1 when left out) or by
 * `number`. The `available` attribute makes the empty cells, or the columns, buttons. Never set a width on the grid:
 * limit it with a layout primitive.
 *
 * @slot - The cells that differ from an empty cell: `cf-cell-grid-cell` elements.
 * @slot overlay - A layer over the cells for lines and marks, drawn on the same rows and columns as the cells. Place a
 *   child with the `grid-row` and `grid-column` styles.
 * @part base - The block. An application sets the color knobs (`--cf-cell-grid-surface`, `--cf-cell-grid-cell`,
 *   `--cf-cell-grid-edge`) on this part.
 * @part plot - The surface that holds the cells.
 * @part cell - One cell.
 * @part column - One column, when `by-column` is set. A button when `available` is `columns`.
 * @part overlay - The layer over the plot, for the `overlay` slot or the `scrim` message.
 * @part labels - The row of column numbers under the plot.
 * @part label - One column number.
 */
@Component({
  tag: 'cf-cell-grid',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/marker/marker.css',
    'cell-grid.css',
    'cell-grid.host.css',
  ],
  shadow: true,
})
export class CfCellGrid extends CfInteractive {
  @Element() host!: HTMLElement;

  /** How many rows of cells the grid has. */
  @Prop({ reflect: true }) rows = 1;
  /** How many columns of cells the grid has. */
  @Prop({ reflect: true }) columns = 1;
  /** Draws columns in place of rows, and numbers the cells down the columns. */
  @Prop({ reflect: true }) byColumn = false;
  /** Draws the cells as circles. */
  @Prop({ reflect: true }) round = false;
  /** Draws the grid on the brand surface. */
  @Prop({ reflect: true }) brand = false;
  /** Puts more space between the cells. */
  @Prop({ reflect: true }) spaced = false;
  /** Draws a small grid that sits in a line of text. */
  @Prop({ reflect: true }) mini = false;
  /** Fades the grid and turns its cells and columns off. */
  @Prop({ reflect: true }) locked = false;
  /** Which parts can be chosen: none, cells, or columns. */
  @Prop({ reflect: true }) available: 'none' | 'cells' | 'columns' = 'none';
  /** Shows the numbers of the columns under the grid. */
  @Prop({ reflect: true }) labels = false;
  /** A message over the dimmed grid, shown while the grid cannot be used. */
  @Prop() scrim = '';
  /** The accessible name of the grid as an image. Used with the small form only. */
  @Prop() label = '';
  /** The word before the number in the accessible name of a cell. Without it, the text `cell` of the language of the page: "Cell" in English. */
  @Prop() cellName?: string;
  /** The word before the number in the accessible name of a column. Without it, the text `column` of the language of the page: "Column" in English. */
  @Prop() columnName?: string;

  private readonly slots = new SlotWatcher(() => this.host);
  private readonly items = new ChildItems(() => this.host, 'cf-cell-grid-cell', 'cell');

  connectedCallback(): void {
    this.slots.connect();
    this.items.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
    this.items.disconnect();
  }

  // The number of a cell, counted along the rows, or down the columns with `by-column`.
  private numberOf(r: number, c: number): number {
    return this.byColumn ? c * this.rows + r + 1 : r * this.columns + c + 1;
  }

  // The place of one cell between the tags, as zero-based row and column.
  private placeOf(item: Element): [number, number] {
    const number = count(item, 'number');
    // A cell with no `row` is in row 1, and one with no `column` is in column 1.
    if (!number) {
      return [(count(item, 'row') || 1) - 1, (count(item, 'column') || 1) - 1];
    }
    return this.byColumn
      ? [(number - 1) % this.rows, Math.floor((number - 1) / this.rows)]
      : [Math.floor((number - 1) / this.columns), (number - 1) % this.columns];
  }

  // The cells between the tags by place, as zero-based row and column. One outside the grid is never asked for.
  private describe(): Map<string, CellInfo> {
    const found = new Map<string, CellInfo>();
    this.items.elements.forEach((item, i) => {
      const [r, c] = this.placeOf(item);
      found.set(`${r},${c}`, {
        slot: this.items.slotName(i),
        label: itemText(item, 'label'),
        current: flag(item, 'current'),
        emphasis: flag(item, 'emphasis'),
        participant: count(item, 'participant'),
        content: (item.textContent ?? '').trim() !== '' || item.children.length > 0,
      });
    });
    return found;
  }

  private cellContent(data: CellInfo | undefined): VNode | null {
    if (data?.participant) {
      return <span class={`cf-marker cf-marker--participant-${data.participant}`} aria-hidden="true"></span>;
    }
    return data?.content ? <slot name={data.slot}></slot> : null;
  }

  private cell(found: Map<string, CellInfo>, r: number, c: number): VNode {
    const data = found.get(`${r},${c}`);
    const classes = { 'cf-cell-grid__cell': true, 'cf-cell-grid__cell--emphasis': Boolean(data?.emphasis) };
    const current = data?.current ? 'true' : undefined;
    const content = this.cellContent(data);
    // A cell with a name states what is in it, so a marker inside is hidden from assistive technology.
    if (data?.label) {
      return (
        <div part="cell" class={classes} role="img" aria-label={data.label} aria-current={current}>
          {content}
        </div>
      );
    }
    if (this.available === 'columns') {
      return (
        <span part="cell" class={classes} aria-current={current}>
          {content}
        </span>
      );
    }
    if (this.available === 'cells' && content === null) {
      return (
        <button
          part="cell"
          type="button"
          class={classes}
          aria-current={current}
          aria-label={`${this.cellName ?? textOf(this.host, 'cell')} ${this.numberOf(r, c)}`}
          disabled={this.locked}
        ></button>
      );
    }
    return (
      <div part="cell" class={classes} aria-current={current}>
        {content}
      </div>
    );
  }

  private column(found: Map<string, CellInfo>, rows: number[], c: number): VNode {
    const cells = rows.map((r) => this.cell(found, r, c));
    return this.available === 'columns' ? (
      <button
        part="column"
        type="button"
        class="cf-cell-grid__column"
        aria-label={`${this.columnName ?? textOf(this.host, 'column')} ${c + 1}`}
        disabled={this.locked}
      >
        {cells}
      </button>
    ) : (
      <div part="column" class="cf-cell-grid__column">
        {cells}
      </div>
    );
  }

  private renderPlot(found: Map<string, CellInfo>, rows: number[], columns: number[]): VNode {
    return (
      <div part="plot" class="cf-cell-grid__plot">
        {this.byColumn
          ? columns.map((c) => this.column(found, rows, c))
          : rows.map((r) => <div class="cf-cell-grid__row">{columns.map((c) => this.cell(found, r, c))}</div>)}
        {this.slots.has('overlay') ? (
          <div part="overlay" class="cf-cell-grid__overlay cf-cell-grid__overlay--aligned">
            <slot name="overlay"></slot>
          </div>
        ) : null}
        {this.scrim ? (
          <div part="overlay" class="cf-cell-grid__overlay cf-cell-grid__overlay--scrim">
            <span>{this.scrim}</span>
          </div>
        ) : null}
      </div>
    );
  }

  render() {
    const found = this.describe();
    const rows = range(this.rows);
    const columns = range(this.columns);
    const classes = {
      'cf-cell-grid': true,
      'cf-cell-grid--by-column': this.byColumn,
      'cf-cell-grid--round': this.round,
      'cf-cell-grid--brand': this.brand,
      'cf-cell-grid--spaced': this.spaced,
      'cf-cell-grid--mini': this.mini,
    };
    const named = this.mini && this.label;
    // The aligned overlay reads the counts of the grid from 2 custom properties on the block.
    const style = { '--cf-cell-grid-columns': String(this.columns), '--cf-cell-grid-rows': String(this.rows) };
    return (
      <div
        part="base"
        class={classes}
        style={style}
        role={named ? 'img' : undefined}
        aria-label={named ? this.label : undefined}
        aria-disabled={this.locked ? 'true' : undefined}
      >
        {this.renderPlot(found, rows, columns)}
        {this.labels ? (
          <div part="labels" class="cf-cell-grid__labels">
            {columns.map((c) => (
              <span part="label" class="cf-cell-grid__label">
                {c + 1}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    );
  }
}
