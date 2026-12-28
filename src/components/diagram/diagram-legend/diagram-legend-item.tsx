// One entry of a cf-diagram-legend. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import type { IconName } from '../../../shared/icon/icon-paths';
import { redrawParent } from '../../../shared/slots';

/**
 * One entry of a `cf-diagram-legend`: a symbol and what it means. It draws nothing itself: the legend draws it. Give it the same settings as the node, the
 * connector or the group that it explains, so the symbol looks the same.
 */
@Component({ tag: 'cf-diagram-legend-item', shadow: false })
export class CfDiagramLegendItem {
  @Element() host!: HTMLElement;

  /** What the symbol means, in 1 to 5 words. */
  @Prop({ reflect: true }) label = '';
  /** What the entry explains: a node, a connector, a group, or the number of a step. */
  @Prop({ reflect: true }) symbol: 'node' | 'connector' | 'group' | 'step' = 'node';
  /** The color: 0 for neutral, or 1 to 8 for a chart color of the brand. */
  @Prop({ reflect: true }) color = 0;
  /** The shape of a node. */
  @Prop({ reflect: true }) shape: 'box' | 'pill' | 'diamond' | 'cylinder' | 'tube' | 'document' | 'stack' | 'note' = 'box';
  /** The icon of a node. */
  @Prop({ reflect: true }) icon?: IconName;
  /** How much a node stands out. */
  @Prop({ reflect: true }) emphasis: 'none' | 'strong' | 'quiet' = 'none';
  /** The line of a connector. */
  @Prop({ reflect: true }) line: 'solid' | 'dashed' | 'dotted' = 'solid';
  /** Which ends of a connector have an arrowhead. */
  @Prop({ reflect: true }) arrows: 'end' | 'start' | 'both' | 'none' = 'end';
  /** Whether the path of a connector carries anything. */
  @Prop({ reflect: true }) state: 'open' | 'closed' | 'broken' = 'open';
  /** The border of a group. */
  @Prop({ reflect: true }) border: 'solid' | 'dashed' = 'solid';

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
