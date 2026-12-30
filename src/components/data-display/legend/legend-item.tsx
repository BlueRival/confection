// One entry of a cf-legend. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import type { IconName } from '../../../shared/icon/icon-paths';
import { redrawParent } from '../../../shared/slots';
import type { LegendSymbol } from './legend.types';

/**
 * One entry of a `cf-legend`: a mark and what it means. It draws nothing itself: the legend draws it. For the symbol of a diagram, give it
 * the same settings as the node, the connector or the group that it explains, so the symbol looks the same.
 */
@Component({ tag: 'cf-legend-item', shadow: false })
export class CfLegendItem {
  @Element() host!: HTMLElement;

  /** What the mark means, in 1 to 5 words. */
  @Prop({ reflect: true }) label = '';
  /** The title of the section of the legend that the entry stands in. Entries with the same title stand together. */
  @Prop({ reflect: true }) section = '';
  /** The value of the entry, drawn after its label when the legend has `show-values`. */
  @Prop({ reflect: true }) value = '';
  /** What the mark is: a swatch of a color, or the symbol of a node, a connector, a group, or the number of a step of a diagram. */
  @Prop({ reflect: true }) symbol: LegendSymbol = 'color';
  /** The color: a chart color of the brand from 1 to 8, a severity level such as `severity-high`, or the name of a palette color. Without it, a swatch takes the color of its place and a symbol is neutral. */
  @Prop({ reflect: true }) color = '';
  /** The shape: of a swatch (square, dot, line, triangle, diamond), or of a node (box, pill, diamond, cylinder, tube, document, stack, note). */
  @Prop({ reflect: true }) shape?:
    'square' | 'dot' | 'line' | 'triangle' | 'diamond' | 'box' | 'pill' | 'cylinder' | 'tube' | 'document' | 'stack' | 'note';
  /** An icon: the mark of a swatch, in its color, or the icon of a node. */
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
