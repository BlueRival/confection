// The legend of a diagram. It draws each symbol with the styles of the node, the connector and the group, so a symbol looks like what it explains.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { ICON_PATHS } from '../../../shared/icon/icon-paths';
import type { IconName } from '../../../shared/icon/icon-paths';
import { ChildItems, itemText } from '../../../shared/slots';

/** How many chart colors a brand has. */
const COLORS = 8;
const isIcon = (name: string): name is IconName => name in ICON_PATHS;

const colorOf = (item: Element): Record<string, string> => {
  const color = Number(item.getAttribute('color'));
  return Number.isInteger(color) && color >= 1 && color <= COLORS ? { '--_color': `var(--cf-color-dataviz-categorical-${color})` } : {};
};
const isColored = (item: Element): boolean => '--_color' in colorOf(item);

/**
 * A diagram legend says what the shapes, the lines and the colors of a diagram mean. Put a `cf-diagram-legend-item` in it for each, with the same settings as
 * in the diagram.
 *
 * @part base - The frame.
 * @part title - The heading.
 * @part list - The list of the entries.
 * @part item - One entry.
 * @part symbol - The symbol of an entry.
 * @part icon - The icon in the symbol of a node.
 */
@Component({
  tag: 'cf-diagram-legend',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../diagram-node/diagram-node.css',
    '../diagram-group/diagram-group.css',
    '../connector/connector.css',
    'diagram-legend.css',
    'diagram-legend.host.css',
  ],
  shadow: true,
})
export class CfDiagramLegend {
  @Element() host!: HTMLElement;

  /** The heading, such as "Legend". It also names the list for a screen reader. */
  @Prop() label = '';
  /** How the entries lie: in columns, or one below the other, such as beside a diagram. */
  @Prop({ reflect: true }) direction: 'across' | 'down' = 'across';

  private readonly items = new ChildItems(() => this.host, 'cf-diagram-legend-item');

  connectedCallback(): void {
    this.items.connect();
  }

  disconnectedCallback(): void {
    this.items.disconnect();
  }

  private renderNode(item: Element): VNode {
    const [shape, emphasis, icon] = ['shape', 'emphasis', 'icon'].map((name) => itemText(item, name));
    return (
      <span
        class={{
          'cf-diagram-legend__shape cf-diagram-node': true,
          [`cf-diagram-node--${shape || 'box'}`]: true,
          [`cf-diagram-node--${emphasis}`]: emphasis === 'strong' || emphasis === 'quiet',
          'cf-diagram-node--colored': isColored(item),
        }}
        style={colorOf(item)}
      >
        {shape === 'diamond' && (
          <svg class="cf-diagram-node__diamond" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M50 0L100 50L50 100L0 50Z" />
          </svg>
        )}
        {icon && isIcon(icon) && (
          <span class="cf-diagram-node__icon">
            <Icon name={icon} />
          </span>
        )}
      </span>
    );
  }

  private renderGroup(item: Element): VNode {
    return (
      <span
        class={{
          'cf-diagram-legend__shape cf-diagram-group': true,
          'cf-diagram-group--dashed': itemText(item, 'border') === 'dashed',
          'cf-diagram-group--colored': isColored(item),
        }}
        style={colorOf(item)}
      />
    );
  }

  private renderConnector(item: Element, index: number): VNode {
    const [line, arrows, state] = ['line', 'arrows', 'state'].map((name) => itemText(item, name));
    const head = `url(#head-${index})`;
    return (
      <svg
        class={`cf-connector cf-connector--${line || 'solid'} cf-connector--${state || 'open'}`}
        style={state === 'closed' || state === 'broken' ? {} : colorOf(item)}
        viewBox="0 0 56 32"
      >
        <marker id={`head-${index}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="cf-connector__arrowhead" d="M0 0L10 5L0 10z" />
        </marker>
        <path
          class="cf-connector__line"
          d="M2 16H54"
          marker-end={arrows === 'start' || arrows === 'none' ? undefined : head}
          marker-start={arrows === 'start' || arrows === 'both' ? head : undefined}
        />
        {(state === 'closed' || state === 'broken') && (
          <g class="cf-connector__mark">
            <circle cx="26" cy="16" r="9" />
            <path d={state === 'broken' ? 'M23 13l6 6m0 -6l-6 6' : 'M22 16h8'} />
          </g>
        )}
      </svg>
    );
  }

  private renderStep(): VNode {
    return (
      <svg class="cf-connector" viewBox="0 0 56 32">
        <circle class="cf-connector__step-circle" cx="28" cy="16" r="11" />
        <text class="cf-connector__step-number" x="28" y="16">
          1
        </text>
      </svg>
    );
  }

  private renderSymbol(item: Element, index: number): VNode {
    const symbol = itemText(item, 'symbol');
    if (symbol === 'connector') {
      return this.renderConnector(item, index);
    }
    if (symbol === 'step') {
      return this.renderStep();
    }
    return symbol === 'group' ? this.renderGroup(item) : this.renderNode(item);
  }

  render() {
    return (
      <div class={{ 'cf-diagram-legend': true, 'cf-diagram-legend--down': this.direction === 'down' }} part="base">
        {this.label && (
          <p class="cf-diagram-legend__title" id="title" part="title">
            {this.label}
          </p>
        )}
        <ul class="cf-diagram-legend__list" role="list" aria-labelledby={this.label ? 'title' : undefined} part="list">
          {this.items.elements.map((item, index) => (
            <li class="cf-diagram-legend__item" part="item">
              <span class="cf-diagram-legend__symbol" part="symbol" aria-hidden="true">
                {this.renderSymbol(item, index)}
              </span>
              <span class="cf-diagram-legend__label">{itemText(item, 'label')}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
