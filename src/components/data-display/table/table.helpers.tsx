// What a cell of a table draws.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { marked } from '../../../shared/text-kinds';
import type { MarkedPart } from '../../../shared/text-kinds';
import type { TableCell } from './table.types';

// A text or a number is shown as it is. An object with `slot` shows the children of the table that have that slot name,
// with `tone` is a status pill, with `direction` is a delta indicator, and with `href` is a link.
export function cellContent(cell: TableCell): VNode | string | number | MarkedPart[] {
  if (cell === null || cell === undefined || typeof cell !== 'object') {
    return marked(cell ?? '');
  }
  if (cell.slot !== undefined) {
    return <slot name={cell.slot}></slot>;
  }
  if (cell.tone !== undefined) {
    return <span class={{ 'cf-status-pill': true, [`cf-status-pill--${cell.tone}`]: cell.tone !== 'neutral' }}>{cell.text}</span>;
  }
  if (cell.direction !== undefined) {
    return <cf-delta-indicator direction={cell.direction} sentiment={cell.sentiment ?? 'neutral'} amount={cell.amount}></cf-delta-indicator>;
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
