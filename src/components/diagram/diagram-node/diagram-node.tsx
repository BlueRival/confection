// One thing in a diagram: a system, a step, a person, a store of data. Its shape, icon and color say which.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { textOf } from '../../../shared/language/language';
import type { StatusTone } from '../../../shared/setting-types';

/** How many chart colors a brand has. */
const COLORS = 8;
const TONES: readonly string[] = ['success', 'warning', 'error', 'info'] satisfies readonly (IconName & StatusTone)[];
const isTone = (name: string): name is IconName & StatusTone => TONES.includes(name);

/**
 * A diagram node is one thing in a drawing: a system, a step, a decision, a person, a document or a store of data. The shape, the icon and the color say what
 * kind it is, and the label names it. It grows with its text.
 *
 * A `diagram-canvas` draws its nodes from data. In a drawing that you lay out yourself, give a node an `id` and join it to others with `connector`.
 *
 * @part base - The shape.
 * @part icon - The icon or the logo.
 * @part label - The name.
 * @part detail - The line under the name.
 * @part status - The icon and the text of the status.
 * @part badge - The small label on the top edge.
 */
@Component({ tag: 'cf-diagram-node', styleUrls: ['../../../shared/shadow-base.css', 'diagram-node.css', 'diagram-node.host.css'], shadow: true })
export class CfDiagramNode {
  @Element() host!: HTMLElement;

  /** The name of the thing. */
  @Prop() label = '';
  /** A second line, such as the product or the owner. */
  @Prop() detail = '';
  /** The shape: a box for a system or a step, a pill for a start or an end, a diamond for a decision, a cylinder for stored data, a tube for a queue, a document for a file, a stack for several of the same, a note for a remark about another node. */
  @Prop({ reflect: true }) shape: 'box' | 'pill' | 'diamond' | 'cylinder' | 'tube' | 'document' | 'stack' | 'note' = 'box';
  /** The icon before the text. */
  @Prop() icon?: IconName;
  /** The address of a logo or a picture, in place of the icon. */
  @Prop() src = '';
  /** The color: 0 for neutral, or 1 to 8 for a chart color of the brand. */
  @Prop({ reflect: true }) color = 0;
  /** How much the node stands out: strong has a thick border, and quiet a gray surface, such as for a system of somebody else. */
  @Prop({ reflect: true }) emphasis: 'none' | 'strong' | 'quiet' = 'none';
  /** The meaning of the status. It shows with `status-text`. */
  @Prop({ reflect: true }) status: StatusTone = 'neutral';
  /** The status in a word or two. */
  @Prop() statusText = '';
  /** A small label on the top edge, such as "New". */
  @Prop() badge = '';
  /** Marks a thing that is no longer in use. Its badge says "Retired" unless `badge` says more. */
  @Prop({ reflect: true }) retired = false;

  // The label names the thing, so a logo says nothing more.
  private iconBox(): VNode | null {
    if (!this.src && !this.icon) {
      return null;
    }
    return (
      <span class="cf-diagram-node__icon">
        {this.src ? <img class="cf-diagram-node__logo" part="icon" src={this.src} alt="" /> : this.icon && <Icon name={this.icon} />}
      </span>
    );
  }

  private statusLine(): VNode | null {
    return this.statusText ? (
      <span class={`cf-diagram-node__status cf-diagram-node__status--${this.status}`} part="status">
        {isTone(this.status) && <Icon name={this.status} class="cf-diagram-node__status-icon" />}
        {this.statusText}
      </span>
    ) : null;
  }

  private classes(hasBadge: boolean): Record<string, boolean> {
    return {
      'cf-diagram-node': true,
      [`cf-diagram-node--${this.shape}`]: true,
      [`cf-diagram-node--${this.emphasis}`]: this.emphasis !== 'none',
      'cf-diagram-node--colored': this.isColored(),
      'cf-diagram-node--retired': this.retired,
      'cf-diagram-node--badged': hasBadge && ['box', 'document', 'stack', 'note'].includes(this.shape),
    };
  }

  private isColored(): boolean {
    return Number.isInteger(this.color) && this.color >= 1 && this.color <= COLORS;
  }

  render() {
    const badge = this.badge || (this.retired ? textOf(this.host, 'diagramNodeRetired') : '');
    return (
      <div
        class={this.classes(badge !== '')}
        style={this.isColored() ? { '--_color': `var(--cf-color-dataviz-categorical-${this.color})` } : {}}
        part="base"
      >
        {this.shape === 'diamond' && (
          <svg class="cf-diagram-node__diamond" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M50 0L100 50L50 100L0 50Z" />
          </svg>
        )}
        {this.iconBox()}
        <span class="cf-diagram-node__text">
          <span class="cf-diagram-node__label" part="label">
            {this.label}
          </span>
          {this.detail && (
            <span class="cf-diagram-node__detail" part="detail">
              {this.detail}
            </span>
          )}
          {this.statusLine()}
        </span>
        {badge && (
          <span class="cf-diagram-node__badge" part="badge">
            {badge}
          </span>
        )}
      </div>
    );
  }
}
