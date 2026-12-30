// The stat block markup. `cf-stat-block` draws it, and so does `cf-metric-strip` for each entry of its `items`.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../icon/icon';
import { changeWord } from '../language/change-words';
import type { StatBlockData } from './stat-block.types';

// What the block that draws the stat block adds: whether the link of the label covers this block, and whether a chart
// was put in the `chart` slot.
export interface StatBlockFrame {
  /** The element that draws the block, which knows the language of the page. */
  readonly host: HTMLElement;
  readonly cover?: boolean;
  readonly hasChart?: boolean;
}

// With an `href` and no link text, the label is a link that covers the whole stat block, as in a drill-down.
function renderLabel({ label = '', href = '', linkText = '' }: StatBlockData): VNode {
  return (
    <p part="label" class="cf-stat-block__label">
      {href && !linkText ? (
        <a part="link" class="cf-drill-down__link" href={href}>
          {label}
        </a>
      ) : (
        label
      )}
    </p>
  );
}

function renderChange({ direction = 'none', sentiment = 'neutral', delta = '', context = '' }: StatBlockData, host: HTMLElement): VNode | null {
  if (!(delta || context)) {
    return null;
  }
  const kind = direction === 'increase' || direction === 'decrease' ? direction : 'none';
  const classes = {
    'cf-stat-block__delta': true,
    [`cf-stat-block__delta--${kind}`]: true,
    [`cf-stat-block__delta--${sentiment}`]: sentiment === 'positive' || sentiment === 'negative',
  };
  return (
    <p part="footer" class="cf-stat-block__footer">
      {delta ? (
        <span part="delta" class={classes}>
          <span class="cf-visually-hidden-text">{changeWord(host, kind)}</span>
          {delta}
        </span>
      ) : null}
      {context ? (
        <span part="context" class="cf-stat-block__context">
          {context}
        </span>
      ) : null}
    </p>
  );
}

// With link text, the link is a line of its own under the figure, and the rest of the block is plain text.
function renderMore({ href = '', linkText = '' }: StatBlockData): VNode | null {
  if (!linkText) {
    return null;
  }
  return (
    <a part="link" class="cf-stat-block__more" href={href || undefined}>
      {linkText}
      <Icon name="arrow-right" class="cf-stat-block__more-icon" />
    </a>
  );
}

export function statBlockTemplate(data: StatBlockData, frame: StatBlockFrame): VNode {
  const { value = '', unit = '', size = 'medium', centered = false, variant = 'default', href = '', linkText = '' } = data;
  const classes = {
    'cf-stat-block': true,
    'cf-stat-block--large': size === 'large',
    'cf-stat-block--display': size === 'display',
    'cf-stat-block--centered': centered,
    'cf-stat-block--on-brand': variant === 'on-brand',
    'cf-drill-down__item': Boolean(href) && !linkText && frame.cover !== false,
  };
  return (
    <div part="base" class={classes}>
      {renderLabel(data)}
      <p part="value" class="cf-stat-block__value">
        {value}
        {unit ? (
          <span part="unit" class="cf-stat-block__unit">
            {unit}
          </span>
        ) : null}
      </p>
      {renderChange(data, frame.host)}
      {frame.hasChart ? (
        <div part="chart" class="cf-stat-block__chart">
          <slot name="chart"></slot>
        </div>
      ) : null}
      {renderMore(data)}
    </div>
  );
}
