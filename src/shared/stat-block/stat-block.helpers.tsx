// The stat block markup. `cf-stat-block` draws it, and so does `cf-metric-strip` for each entry of its `items`.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import type { StatBlockData } from './stat-block.types';

const HIDDEN: Record<string, string> = { increase: 'Increase of ', decrease: 'Decrease of ', none: 'No change, ' };

// With an `href`, the label is a link that covers the whole stat block, as in a drill-down. With `cover` false, the
// block that holds the stat block is the one that the link covers.
export function statBlockTemplate(data: StatBlockData, cover = true): VNode {
  const {
    label = '',
    value = '',
    unit = '',
    size = 'medium',
    centered = false,
    direction = 'none',
    sentiment = 'neutral',
    delta = '',
    context = '',
    href = '',
  } = data;
  const kind = HIDDEN[direction] ? direction : 'none';
  const classes = {
    'cf-stat-block': true,
    'cf-stat-block--large': size === 'large',
    'cf-stat-block--centered': centered,
    'cf-drill-down__item': Boolean(href) && cover,
  };
  const deltaClasses = {
    'cf-stat-block__delta': true,
    [`cf-stat-block__delta--${kind}`]: true,
    [`cf-stat-block__delta--${sentiment}`]: sentiment === 'positive' || sentiment === 'negative',
  };
  return (
    <div part="base" class={classes}>
      <p part="label" class="cf-stat-block__label">
        {href ? (
          <a part="link" class="cf-drill-down__link" href={href}>
            {label}
          </a>
        ) : (
          label
        )}
      </p>
      <p part="value" class="cf-stat-block__value">
        {value}
        {unit ? (
          <span part="unit" class="cf-stat-block__unit">
            {unit}
          </span>
        ) : null}
      </p>
      {delta || context ? (
        <p part="footer" class="cf-stat-block__footer">
          {delta ? (
            <span part="delta" class={deltaClasses}>
              <span class="cf-visually-hidden-text">{HIDDEN[kind]}</span>
              {delta}
            </span>
          ) : null}
          {context ? (
            <span part="context" class="cf-stat-block__context">
              {context}
            </span>
          ) : null}
        </p>
      ) : null}
    </div>
  );
}
