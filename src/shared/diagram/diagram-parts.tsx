// Draws the nodes and the links of a diagram from its data. The tags are written with h(), because HTML has an attribute `color` of its own, which is a text.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import type { DiagramLink, DiagramNode } from './diagram-data';

type Style = Record<string, string>;

/** A node, or the content that the page gives for it, in the slot with the id of the node. */
export function drawNode(node: DiagramNode, style: Style, hasContent: boolean): VNode {
  const { id, label, detail = '', shape = 'box', icon, src = '', color = 0, emphasis = 'none' } = node;
  if (hasContent) {
    return (
      <div id={id} role="group" aria-label={label} style={style}>
        <slot name={id}></slot>
      </div>
    );
  }
  const { status = 'neutral', statusText = '', badge = '', retired = false } = node;
  return h('cf-diagram-node', { part: 'node', id, style, label, detail, shape, icon, src, color, emphasis, status, statusText, badge, retired });
}

/** A link between two nodes. */
export function drawLink(link: DiagramLink, style: Style): VNode {
  const { from, to, label = '', step, line = 'solid', arrows = 'end', state = 'open', color = 0, fromSide = 'auto', toSide = 'auto' } = link;
  return h('cf-connector', { part: 'connector', style, from, to, label, step, line, arrows, state, color, fromSide, toSide });
}
