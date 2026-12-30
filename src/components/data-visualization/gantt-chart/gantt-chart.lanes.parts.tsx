import { textOf } from '../../../shared/language/language';
import { Fragment, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { COMPACT_LANE, HEADER, NAME_LINE, PAD, STATUS, startsYear, yearOfPeriod } from './gantt-chart.lanes';
import type { LaneBar, LaneBlock, LaneLayout, LaneWords } from './gantt-chart.lanes.types';

// The status glyph: an empty ring (planned), a half-filled ring (in progress), or a filled disc with a check (done).
export function glyph(status: string, cx: number, cy: number): VNode {
  if (status === 'done') {
    return (
      <Fragment>
        <circle class="cf-gantt-chart__lane-ring cf-gantt-chart__lane-ring--done" cx={cx} cy={cy} r="7"></circle>
        <path class="cf-gantt-chart__lane-check" d={`M${cx - 3.5},${cy}l2.5 2.6l4.5 -5.2`}></path>
      </Fragment>
    );
  }
  if (status === 'in-progress') {
    return (
      <Fragment>
        <circle class="cf-gantt-chart__lane-ring cf-gantt-chart__lane-ring--in-progress" cx={cx} cy={cy} r="6"></circle>
        <path class="cf-gantt-chart__lane-half" d={`M${cx},${cy - 6}A6,6 0 0 1 ${cx},${cy + 6}Z`}></path>
      </Fragment>
    );
  }
  return <circle class="cf-gantt-chart__lane-ring cf-gantt-chart__lane-ring--planned" cx={cx} cy={cy} r="6"></circle>;
}

// Each status in words, in the language of the page.
export const statusWords = (host: Element): LaneWords => ({
  planned: textOf(host, STATUS.planned),
  'in-progress': textOf(host, STATUS['in-progress']),
  done: textOf(host, STATUS.done),
});

// The key of the 3 statuses.
export function statusKey(host: Element): VNode {
  return (
    <ul class="cf-legend" part="legend" role="list" aria-label={textOf(host, 'status')}>
      {Object.entries(STATUS).map(([key, word]) => (
        <li class="cf-legend__item">
          <svg class="cf-gantt-chart__lane-key" width="38" height="18" viewBox="0 0 38 18" aria-hidden="true">
            <rect class={`cf-gantt-chart__lane-bar cf-gantt-chart__lane-bar--${key}`} x="1" y="1" width="36" height="16" rx="4"></rect>
            {glyph(key, 11, 9)}
          </svg>
          <span class="cf-legend__label">{textOf(host, word)}</span>
        </li>
      ))}
    </ul>
  );
}

// The head of a lane: a band across a compact chart, or a name in the lane column with a line above it.
export function laneHead(b: LaneBlock, compact: boolean, w: number): VNode {
  if (compact) {
    return (
      <Fragment>
        <rect class="cf-gantt-chart__lane-band" x="0" y={b.laneTop} width={w} height={COMPACT_LANE - 2} rx="4"></rect>
        <text class="cf-gantt-chart__lane-label cf-gantt-chart__lane-label--band" x="8" y={b.laneTop + (COMPACT_LANE - 2) / 2} dy="0.32em">
          {b.lane.label}
        </text>
      </Fragment>
    );
  }
  return (
    <Fragment>
      <line class="cf-chart-axis__grid" x1="0" x2={w} y1={Math.round(b.laneTop) + 0.5} y2={Math.round(b.laneTop) + 0.5}></line>
      <text class="cf-gantt-chart__lane-label" x="0" y={b.laneTop + PAD + 18}>
        {b.laneLines.map((line, n) => (
          <tspan x="0" dy={n ? 17 : 0}>
            {line}
          </tspan>
        ))}
      </text>
    </Fragment>
  );
}

// The grid line at the start of each period, and the one after the last.
export function periodGrid(l: LaneLayout): VNode[] {
  return Array.from({ length: l.count + 1 }, (_, n) => (
    <line class="cf-chart-axis__grid" x1={Math.round(l.x(l.p0 + n)) + 0.5} x2={Math.round(l.x(l.p0 + n)) + 0.5} y1={HEADER - 2} y2={l.bottom}></line>
  ));
}

// The year and period labels of the header.
export function periodLabels(l: LaneLayout): VNode[] {
  return Array.from({ length: l.count }, (_, n) => {
    const p = l.p0 + n;
    return (
      <Fragment>
        {startsYear(p, n, l.per) ? (
          <text class="cf-gantt-chart__lane-year" x={l.x(p) + 4} y="36">
            {yearOfPeriod(p, l.per)}
          </text>
        ) : null}
        <text class="cf-gantt-chart__lane-period" x={l.x(p) + l.colW / 2} y="52" text-anchor="middle">
          {l.short(p)}
        </text>
      </Fragment>
    );
  });
}

// A bar in a compact chart: the name and the status word above it, and the bar with its glyph.
function compactBar(b: LaneBar, w: number, isActive: boolean): VNode {
  const { boxX, bw, by, bh, y, status, word, lines } = b;
  return (
    <Fragment>
      <text class="cf-gantt-chart__lane-name cf-gantt-chart__lane-name--outside" x="8" y={y + 18}>
        {lines.map((line, n) => (
          <tspan x="8" dy={n ? NAME_LINE : 0}>
            {line}
          </tspan>
        ))}
      </text>
      <text class="cf-gantt-chart__lane-status cf-gantt-chart__lane-status--outside" x={w - 8} y={y + 18} text-anchor="end">
        {word}
      </text>
      <rect class={`cf-gantt-chart__lane-bar cf-gantt-chart__lane-bar--${status}`} x={boxX} y={by} width={Math.max(8, bw)} height={bh} rx="4"></rect>
      {bw >= 24 ? glyph(status, boxX + 13, by + bh / 2) : null}
      {isActive ? (
        <rect class="cf-gantt-chart__lane-bar cf-gantt-chart__lane-bar--active" x={boxX - 2} y={by - 2} width={bw + 4} height={bh + 4} rx="6"></rect>
      ) : null}
    </Fragment>
  );
}

// A bar in a wide chart: the glyph, the name, and the status word inside the bar.
function wideBar(b: LaneBar, isActive: boolean): VNode {
  const { boxX, bw, by, bh, status, word, lines, showStatus, textTop } = b;
  const done = status === 'done';
  return (
    <Fragment>
      <rect class={`cf-gantt-chart__lane-bar cf-gantt-chart__lane-bar--${status}`} x={boxX} y={by} width={bw} height={bh} rx="6"></rect>
      {glyph(status, boxX + 18, by + bh / 2)}
      <text class={`cf-gantt-chart__lane-name ${done ? 'cf-gantt-chart__lane-name--done' : ''}`} x={boxX + 34} y={textTop} dy="0.32em">
        {lines.map((line, n) => (
          <tspan x={boxX + 34} dy={n ? NAME_LINE : undefined}>
            {line}
          </tspan>
        ))}
      </text>
      {showStatus ? (
        <text
          class={`cf-gantt-chart__lane-status ${done ? 'cf-gantt-chart__lane-status--done' : ''}`}
          x={boxX + 34}
          y={textTop + lines.length * NAME_LINE + 2}
          dy="0.32em"
        >
          {word}
        </text>
      ) : null}
      {isActive ? (
        <rect class="cf-gantt-chart__lane-bar cf-gantt-chart__lane-bar--active" x={boxX - 3} y={by - 3} width={bw + 6} height={bh + 6} rx="8"></rect>
      ) : null}
    </Fragment>
  );
}

export const barOf = (b: LaneBar, l: LaneLayout, isActive: boolean): VNode => (l.compact ? compactBar(b, l.w, isActive) : wideBar(b, isActive));
