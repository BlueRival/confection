// A frame around things in a diagram that belong together: a zone, a project, a team.
import { Component, Prop, h } from '@stencil/core';

/** How many chart colors a brand has. */
const COLORS = 8;

/**
 * A diagram group is a frame with a name around the nodes that belong together: a place, a network, a project, a team. A group can lie in a group. In a
 * `diagram-canvas` with `lanes` each group is one lane.
 *
 * Put the connectors beside the groups, in the canvas, also those between two nodes of one group.
 *
 * @slot - The nodes and the groups in it.
 * @part base - The frame.
 * @part label - The name.
 * @part detail - The line under the name.
 * @part content - The area with the nodes.
 */
@Component({ tag: 'cf-diagram-group', styleUrls: ['../../../shared/shadow-base.css', 'diagram-group.css', 'diagram-group.host.css'], shadow: true })
export class CfDiagramGroup {
  /** The name of the group. */
  @Prop() label = '';
  /** A second line, such as the owner. */
  @Prop() detail = '';
  /** The border: solid with a light surface, or dashed with none, such as for a zone of trust. */
  @Prop({ reflect: true }) border: 'solid' | 'dashed' = 'solid';
  /** The color: 0 for neutral, or 1 to 8 for a chart color of the brand. */
  @Prop({ reflect: true }) color = 0;

  private isColored(): boolean {
    return Number.isInteger(this.color) && this.color >= 1 && this.color <= COLORS;
  }

  render() {
    return (
      <div
        class={{ 'cf-diagram-group': true, 'cf-diagram-group--dashed': this.border === 'dashed', 'cf-diagram-group--colored': this.isColored() }}
        style={this.isColored() ? { '--_color': `var(--cf-color-dataviz-categorical-${this.color})` } : {}}
        part="base"
        role="group"
        aria-labelledby={this.label ? 'label' : undefined}
        aria-describedby={this.detail ? 'detail' : undefined}
      >
        <div class="cf-diagram-group__header">
          <p id="label" class="cf-diagram-group__label" part="label">
            {this.label}
          </p>
          {this.detail && (
            <p id="detail" class="cf-diagram-group__detail" part="detail">
              {this.detail}
            </p>
          )}
        </div>
        <div class="cf-diagram-group__content" part="content">
          <slot />
        </div>
      </div>
    );
  }
}
