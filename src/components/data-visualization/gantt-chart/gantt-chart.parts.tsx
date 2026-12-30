import { textOf } from '../../../shared/language/language';
import { Fragment, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { DAY, time } from '../../../shared/chart-parts/chart-parts';
import { NAME_LINE, barEnd, connectorPath, endOf, isYearStart, monthText, yearOf } from './gantt-chart.helpers';
import type { GanttFrame, GanttRow, GanttTask } from './gantt-chart.types';

// The legend: a swatch for each phase (when there are 2 or more) and one for milestones.
export function legendOf(phases: readonly { color: number; label: string }[], hasMilestones: boolean, host: Element): VNode | null {
  if (!phases.length && !hasMilestones) {
    return null;
  }
  return (
    <ul class="cf-legend" part="legend" role="list" aria-label={textOf(host, 'phases')}>
      {phases.map((p) => (
        <li class="cf-legend__item">
          <span class={`cf-legend__swatch cf-legend__swatch--${p.color}`} aria-hidden="true"></span>
          <span class="cf-legend__label">{p.label}</span>
        </li>
      ))}
      {hasMilestones ? (
        <li class="cf-legend__item">
          <span class="cf-legend__swatch cf-gantt-chart__swatch--diamond cf-gantt-chart__swatch--neutral" aria-hidden="true"></span>
          <span class="cf-legend__label">{textOf(host, 'milestone')}</span>
        </li>
      ) : null}
    </ul>
  );
}

// The year and month labels of the header, and the grid line at the start of each cell.
export function headerCells(f: GanttFrame, top: number): VNode {
  const { line } = f;
  return (
    <Fragment>
      {line.cells.map((m) => (
        <line class="cf-chart-axis__grid" x1={Math.round(line.x(m)) + 0.5} x2={Math.round(line.x(m)) + 0.5} y1={top - 2} y2={f.bottom}></line>
      ))}
    </Fragment>
  );
}

export function headerLabels(f: GanttFrame): VNode {
  const { line } = f;
  return (
    <Fragment>
      {line.cells.map((m, i) => (
        <Fragment>
          {isYearStart(m, i) ? (
            <text class="cf-gantt-chart__year" x={line.x(m) + 4} y="36">
              {yearOf(m)}
            </text>
          ) : null}
          <text class="cf-gantt-chart__month" x={(line.x(m) + line.x(line.cellEnd(m))) / 2} y="52" text-anchor="middle">
            {monthText(line, m, f.reader)}
          </text>
        </Fragment>
      ))}
    </Fragment>
  );
}

// The lines of a name or a phase label, set from its first baseline.
const lineText = (g: GanttRow): VNode[] =>
  g.lines.map((line, n) => (
    <tspan x={g.nameX} dy={n ? NAME_LINE : 0}>
      {line}
    </tspan>
  ));

// A phase: its label, and its bar from its first start to its last end (wide charts only).
export function groupRow(g: GanttRow, f: GanttFrame, tasks: readonly GanttTask[], color: number): VNode {
  const { x } = f.line;
  const gs = Math.min(...tasks.map((t) => time(t.start)));
  const ge = Math.max(...tasks.map((t) => time(endOf(t)) + DAY));
  return (
    <g class={`cf-gantt-chart__task cf-gantt-chart__task--s${color}`}>
      <text class={`cf-gantt-chart__group-label ${f.compact ? 'cf-gantt-chart__group-label--band' : ''}`} x={g.nameX} y={g.baseline}>
        {lineText(g)}
      </text>
      {f.compact ? null : (
        <rect
          class="cf-gantt-chart__phase-bar"
          x={x(gs)}
          y={g.top + (g.height - 2) / 2 - 3}
          width={Math.max(2, x(ge) - x(gs))}
          height="6"
          rx="3"
        ></rect>
      )}
    </g>
  );
}

function mark(t: GanttTask, f: GanttFrame, y: number): VNode {
  const { x } = f.line;
  const xs = x(time(t.start));
  if (t.milestone) {
    const mid = y + f.barH / 2;
    return <polygon class="cf-gantt-chart__milestone" points={`${xs},${mid - 9} ${xs + 9},${mid} ${xs},${mid + 9} ${xs - 9},${mid}`}></polygon>;
  }
  const xe = barEnd(t, x);
  const done = Math.max(0, Math.min(100, t.progress ?? 0));
  return (
    <Fragment>
      <rect class="cf-gantt-chart__bar" x={xs + 0.5} y={y + 0.5} width={Math.max(4, xe - xs - 1)} height={f.barH - 1} rx="4"></rect>
      {done > 0 ? (
        <rect class="cf-gantt-chart__progress" x={xs} y={y} width={Math.max(2, ((xe - xs) * done) / 100)} height={f.barH} rx="4"></rect>
      ) : null}
    </Fragment>
  );
}

// A task: its name, its range (compact charts), and its bar or milestone.
export function taskRow(g: GanttRow, f: GanttFrame, t: GanttTask, color: number): VNode {
  const isActive = g.index === f.activeIndex;
  return (
    <g class={`cf-gantt-chart__task cf-gantt-chart__task--s${color}`}>
      <text
        class={`cf-gantt-chart__task-label ${f.compact ? 'cf-gantt-chart__task-label--outside' : ''} ${isActive ? 'cf-gantt-chart__task-label--active' : ''}`}
        x={g.nameX}
        y={g.baseline}
      >
        {lineText(g)}
      </text>
      {f.compact ? (
        <text class="cf-gantt-chart__range cf-gantt-chart__range--outside" x={f.w - 8} y={g.baseline} text-anchor="end">
          {g.range}
        </text>
      ) : null}
      {mark(t, f, f.barY(g))}
    </g>
  );
}

// The connector from the end of a task that `task` depends on to the start of `task`, with its arrow.
export function dependency(task: GanttTask, pred: GanttTask, f: GanttFrame): VNode | null {
  const a = f.geo[pred.id];
  const b = f.geo[task.id];
  if (!a || !b) {
    return null;
  }
  const { x } = f.line;
  const xe = pred.milestone ? x(time(pred.start)) + 6 : barEnd(pred, x);
  const xs = x(time(task.start)) - (task.milestone ? 6 : 0);
  const y1 = f.barY(a) + f.barH / 2;
  const y2 = f.barY(b) + f.barH / 2;
  const d = 8;
  const turn = xs - xe >= 2 * d + 6;
  const mid = y2 > y1 ? a.top + a.height : a.top;
  const points: [number, number][] = turn
    ? [
        [xe, y1],
        [xe + d, y1],
        [xe + d, y2],
        [xs - 6, y2],
      ]
    : [
        [xe, y1],
        [xe + d, y1],
        [xe + d, mid],
        [xs - d - 6, mid],
        [xs - d - 6, y2],
        [xs - 6, y2],
      ];
  return (
    <Fragment>
      <path class="cf-gantt-chart__dependency" d={connectorPath(points, f.boxes)}></path>
      <polygon class="cf-gantt-chart__arrow" points={`${xs},${y2} ${xs - 6},${y2 - 3.5} ${xs - 6},${y2 + 3.5}`}></polygon>
    </Fragment>
  );
}
