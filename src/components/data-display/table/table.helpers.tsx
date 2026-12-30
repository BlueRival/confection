// What a cell of a table draws.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { marked } from '../../../shared/text-kinds';
import type { MarkedPart } from '../../../shared/text-kinds';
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
