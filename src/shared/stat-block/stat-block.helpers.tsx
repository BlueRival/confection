// The stat block markup. `bx-stat-block` draws it, and so does `bx-kpi-strip` for each entry of its `items`.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import type { StatBlockData } from './stat-block.types';

const HIDDEN: Record<string, string> = { increase: 'Increase of ', decrease: 'Decrease of ', none: 'No change, ' };

// With an `href`, the label is a link that covers the whole stat block, as in a drill-down. With `cover` false, the
// block that holds the stat block is the one that the link covers.
export function statBlockTemplate(data: StatBlockData, cover = true): VNode {
  const { label = '', value = '', unit = '', size = 'medium', centered = false, direction = 'none', sentiment = 'neutral', delta = '', context = '', href = '' } = data;
  const kind = HIDDEN[direction] ? direction : 'none';
  const classes = {
    'bx-stat-block': true,
    'bx-stat-block--large': size === 'large',
    'bx-stat-block--centered': centered,
    'bx-drill-down__item': Boolean(href) && cover,
  };
  const deltaClasses = {
    'bx-stat-block__delta': true,
    [`bx-stat-block__delta--${kind}`]: true,
    [`bx-stat-block__delta--${sentiment}`]: sentiment === 'positive' || sentiment === 'negative',
  };
  return (
    <div part="base" class={classes}>
      <p part="label" class="bx-stat-block__label">{href ? <a part="link" class="bx-drill-down__link" href={href}>{label}</a> : label}</p>
      <p part="value" class="bx-stat-block__value">{value}{unit ? <span part="unit" class="bx-stat-block__unit">{unit}</span> : null}</p>
      {delta || context ? (
        <p part="footer" class="bx-stat-block__footer">
          {delta ? <span part="delta" class={deltaClasses}><span class="bx-visually-hidden-text">{HIDDEN[kind]}</span>{delta}</span> : null}
          {context ? <span part="context" class="bx-stat-block__context">{context}</span> : null}
        </p>
      ) : null}
    </div>
  );
}
