// The marks of a legend: the swatch of a color, and the symbols of a diagram, drawn with the styles of the node, the connector and the
// group, so a symbol looks like what it explains.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { ICON_PATHS } from '../../../shared/icon/icon-paths';
import type { IconName } from '../../../shared/icon/icon-paths';
import { itemText } from '../../../shared/slots';
import type { LegendEntry } from './legend.types';

/** How many chart colors a brand has. */
const COLORS = 8;
const SWATCH_SHAPES: ReadonlySet<string> = new Set(['dot', 'line', 'triangle', 'diamond']);
const isIcon = (name: string | undefined): name is IconName => name !== undefined && name in ICON_PATHS;
const isChartColor = (value: number | string | undefined): boolean =>
  Number.isInteger(Number(value)) && Number(value) >= 1 && Number(value) <= COLORS;

// The color of a tag as a `slot`: a chart color from 1 to 8 as a number, or a severity level. Any other color is the name of a palette color.
const slotOf = (color: string | undefined): number | string | undefined => {
  if (isChartColor(color)) {
    return Number(color);
  }
  return color?.startsWith('severity-') ? color : undefined;
};

// The entry of a tag between the tags of the legend.
export function entryOf(tag: Element): LegendEntry {
  const text = (name: string): string | undefined => itemText(tag, name) || undefined;
  const color = text('color');
  return {
    label: itemText(tag, 'label'),
    value: text('value'),
    section: text('section'),
    symbol: text('symbol'),
    slot: slotOf(color),
    color: slotOf(color) === undefined ? color : undefined,
    shape: text('shape'),
    icon: text('icon'),
    emphasis: text('emphasis'),
    line: text('line'),
    arrows: text('arrows'),
    state: text('state'),
    border: text('border'),
  };
}

// The color of the swatch of an entry: neutral, its own chart color or severity level, or the chart color of its place.
const swatchColor = (entry: LegendEntry, index: number): number | string => {
  if (entry.tone === 'neutral') {
    return 'neutral';
  }
  return typeof entry.slot === 'number' ? Math.min(COLORS, Math.max(1, entry.slot)) : (entry.slot ?? Math.min(index + 1, COLORS));
};

// The swatch of an entry: its color in its shape, or else in the shape of the legend, or its icon in that color.
export function swatchOf(entry: LegendEntry, index: number, shape: string): VNode {
  const own = entry.shape && SWATCH_SHAPES.has(entry.shape) ? entry.shape : shape;
  const look = isIcon(entry.icon) ? 'icon' : own;
  const classes = {
    'cf-legend__swatch': true,
    [`cf-legend__swatch--${swatchColor(entry, index)}`]: true,
    [`cf-legend__swatch--${look}`]: look !== 'square',
  };
  return (
    <span part="swatch" class={classes} aria-hidden="true" data-color={entry.color || undefined}>
      {isIcon(entry.icon) ? <Icon name={entry.icon} /> : null}
    </span>
  );
}

// The chart color of a symbol, as the custom property that the styles of the diagram read.
const colorOf = (entry: LegendEntry): Record<string, string> =>
  isChartColor(entry.slot) ? { '--_color': `var(--cf-color-dataviz-categorical-${Number(entry.slot)})` } : {};

function nodeSymbol(entry: LegendEntry): VNode {
  const { shape, emphasis, icon } = entry;
  return (
    <span
      class={{
        'cf-legend__shape cf-diagram-node': true,
        [`cf-diagram-node--${shape || 'box'}`]: true,
        [`cf-diagram-node--${emphasis}`]: emphasis === 'strong' || emphasis === 'quiet',
        'cf-diagram-node--colored': isChartColor(entry.slot),
      }}
      style={colorOf(entry)}
    >
      {shape === 'diamond' && (
        <svg class="cf-diagram-node__diamond" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M50 0L100 50L50 100L0 50Z" />
        </svg>
      )}
      {isIcon(icon) && (
        <span class="cf-diagram-node__icon">
          <Icon name={icon} />
        </span>
      )}
    </span>
  );
}

function groupSymbol(entry: LegendEntry): VNode {
  return (
    <span
      class={{
        'cf-legend__shape cf-diagram-group': true,
        'cf-diagram-group--dashed': entry.border === 'dashed',
        'cf-diagram-group--colored': isChartColor(entry.slot),
      }}
      style={colorOf(entry)}
    />
  );
}

function connectorSymbol(entry: LegendEntry, index: number): VNode {
  const { line, arrows, state } = entry;
  const head = `url(#head-${index})`;
  const stopped = state === 'closed' || state === 'broken';
  return (
    <svg
      class={`cf-connector cf-connector--${line || 'solid'} cf-connector--${state || 'open'}`}
      style={stopped ? {} : colorOf(entry)}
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
      {stopped && (
        <g class="cf-connector__mark">
          <circle cx="26" cy="16" r="9" />
          <path d={state === 'broken' ? 'M23 13l6 6m0 -6l-6 6' : 'M22 16h8'} />
        </g>
      )}
    </svg>
  );
}

function stepSymbol(): VNode {
  return (
    <svg class="cf-connector" viewBox="0 0 56 32">
      <circle class="cf-connector__step-circle" cx="28" cy="16" r="11" />
      <text class="cf-connector__step-number" x="28" y="16">
        1
      </text>
    </svg>
  );
}

// The symbol of an entry of a diagram. `index` is the place of the entry in the legend, which keeps the names of its arrowheads apart.
function symbolOf(entry: LegendEntry, index: number): VNode {
  if (entry.symbol === 'connector') {
    return connectorSymbol(entry, index);
  }
  if (entry.symbol === 'step') {
    return stepSymbol();
  }
  return entry.symbol === 'group' ? groupSymbol(entry) : nodeSymbol(entry);
}

// The mark of an entry: a swatch, or the symbol of a diagram.
export function markOf(entry: LegendEntry, index: number, shape: string): VNode {
  if (!entry.symbol || entry.symbol === 'color') {
    return swatchOf(entry, index, shape);
  }
  return (
    <span part="symbol" class="cf-legend__symbol" aria-hidden="true">
      {symbolOf(entry, index)}
    </span>
  );
}

/** The entries of one section, each with its place in the whole legend. */
export interface LegendSection {
  readonly name: string;
  readonly entries: { readonly entry: LegendEntry; readonly index: number }[];
}

// The sections of a legend, in the order in which they first appear. A legend without entries has one section without a name.
export function sectionsOf(entries: readonly LegendEntry[]): LegendSection[] {
  const sections: LegendSection[] = [];
  for (const [index, entry] of entries.entries()) {
    const name = entry.section ?? '';
    const section = sections.find((one) => one.name === name) ?? { name, entries: [] };
    if (!sections.includes(section)) {
      sections.push(section);
    }
    section.entries.push({ entry, index });
  }
  return sections.length ? sections : [{ name: '', entries: [] }];
}
