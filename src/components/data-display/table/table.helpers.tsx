// What a cell of a table draws.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { marked } from '../../../shared/text-kinds';
import type { MarkedPart } from '../../../shared/text-kinds';
import type { StatusTone } from '../../../shared/setting-types';
import type { TableCell } from './table.types';

const SENTIMENT_TONES = { positive: 'success', negative: 'error', neutral: 'neutral' } as const;

// A text or a number is shown as it is. An object with `slot` shows the children of the table that have that slot name,
// with `tone` is a tag with the shape of the tone, with `direction` is a tag with the direction of the change, and with `href` is a link.
export function cellContent(cell: TableCell): VNode | string | number | MarkedPart[] {
  if (cell === null || cell === undefined || typeof cell !== 'object') {
    return marked(cell ?? '');
  }
  if (cell.slot !== undefined) {
    return <slot name={cell.slot}></slot>;
  }
  if (cell.tone !== undefined) {
    return <cf-tag tone={cell.tone} mark="tone" label={cell.text}></cf-tag>;
  }
  if (cell.direction !== undefined) {
    const mark = cell.direction === 'none' ? 'unchanged' : cell.direction;
    return <cf-tag tone={SENTIMENT_TONES[cell.sentiment ?? 'neutral']} mark={mark} label={cell.amount}></cf-tag>;
  }
  if (cell.href !== undefined) {
    return (
      <a class="cf-link" href={cell.href}>
        {marked(cell.text)}
      </a>
    );
  }
  return marked(cell.text ?? '');
}

/** The tone that fills a cell in a table with `fillCells`, or undefined for a cell that is drawn as in any other table. */
export const fillOf = (cell: TableCell, fillCells: boolean): StatusTone | undefined =>
  fillCells && typeof cell === 'object' && cell !== null && cell.slot === undefined ? cell.tone : undefined;

/** What a data cell draws. A filled cell has its icon and its word on the color of its tone; with `iconOnly` the word is for screen readers and for narrow pages. */
export function dataCell(cell: TableCell, fillCells: boolean): ReturnType<typeof cellContent> {
  if (fillOf(cell, fillCells) === undefined || typeof cell !== 'object' || cell === null) {
    return cellContent(cell);
  }
  return (
    <span class="cf-table__state">
      {cell.icon ? <Icon name={cell.icon} class="cf-table__state-icon" /> : null}
      <span class={{ 'cf-table__state-word': true, 'cf-table__state-word--hidden': Boolean(cell.iconOnly && cell.icon) }}>
        {marked(cell.text ?? '')}
      </span>
    </span>
  );
}
