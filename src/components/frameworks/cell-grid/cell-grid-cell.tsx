// One cell of a cf-cell-grid. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * One cell of a `cf-cell-grid` that differs from an empty cell. It draws nothing itself: the grid draws it. Place it
 * with `row` and `column`, or with `number`, counted from 1.
 *
 * @slot - What the cell holds: a letter, or a marker. A cell with a `label` is an image to assistive technology, so what
 *   it holds is hidden from it.
 */
@Component({
  tag: 'cf-cell-grid-cell',
  shadow: false,
})
export class CfCellGridCell {
  @Element() host!: HTMLElement;

  /** The row of the cell, counted from 1. */
  @Prop() row?: number;
  /** The column of the cell, counted from 1. */
  @Prop() column?: number;
  /** The place of the cell, counted from 1 along the rows, in place of a row and a column. */
  @Prop() number?: number;
  /** An accessible name that makes the cell an image. */
  @Prop() label?: string;
  /** Marks the cell as the current one. */
  @Prop() current = false;
  /** Marks the cell with a brand border and background. */
  @Prop() emphasis = false;
  /** Which of 2 participants owns the cell: 1 or 2. */
  @Prop() participant?: number;

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
