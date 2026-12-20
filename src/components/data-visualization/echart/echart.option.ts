import { isRecord, legendTextWidth, list, rec, stripColors, withAlpha } from './echart.helpers';
import { legendHeight, legendNames } from './legend-room';
import type { DrawContext, OptionObject, Tokens } from './echart.types';

const hasFilledMarks = <Series>(series: readonly Series[]): boolean => series.some((s) => isRecord(s) && (s.type === 'bar' || s.type === 'graph'));

// The height of the legend of an option at the width of the box, when the theme places it at the top (the option sets no place for it, and has one grid): the plot
// starts below all of it, also when its items wrap onto a second row. 0 when there is no such legend.
export function legendRoom(option: OptionObject, t: Tokens, boxWidth: number): number {
  const legend = option.legend;
  if (!isRecord(legend) || legend.show === false || legend.top !== undefined || legend.bottom !== undefined || Array.isArray(option.grid)) {
    return 0;
  }
  return legendHeight({
    names: legendNames(legend, list(option.series)),
    width: boxWidth,
    measure: (text) => legendTextWidth(text, t),
    markWidth: t.s200,
    gap: t.s300,
    lineHeight: Math.ceil(t.sizeSm * 1.4),
  });
}

// Accessibility and the decal patterns that separate series that draw filled marks. Lines, Sankey bands (labeled directly), and sequential
// scales do not use them.
function ariaOf<Series>(series: readonly Series[], t: Tokens): OptionObject {
  const pattern = withAlpha(t.surface, 0.5);
  return {
    enabled: true,
    label: { enabled: false },
    decal: {
      show: hasFilledMarks(series),
      decals: [
        { symbol: 'rect', dashArrayX: [1, 0], dashArrayY: [2, 5], symbolSize: 1, rotation: Math.PI / 6, color: pattern },
        {
          symbol: 'circle',
          dashArrayX: [
            [8, 8],
            [0, 8, 8, 0],
          ],
          dashArrayY: [6, 0],
          symbolSize: 0.8,
          color: pattern,
        },
        { symbol: 'rect', dashArrayX: [1, 0], dashArrayY: [4, 3], rotation: -Math.PI / 4, color: pattern },
        {
          symbol: 'triangle',
          dashArrayX: [
            [9, 9],
            [0, 9, 9, 0],
          ],
          dashArrayY: [7, 2],
          symbolSize: 0.75,
          color: pattern,
        },
      ],
    },
  };
}

// The first column of a Sankey series takes the palette in the order of the data, so each link is colored by its source account.
// Later columns are neutral, so the links keep the color of their source.
function colorSankey(s: OptionObject, t: Tokens, palette: readonly string[]): OptionObject {
  const targets = new Set(list(s.links).map((l) => rec(l).target));
  let next = 0;
  const data = list(s.data).map((n) => {
    const node = rec(n);
    if (targets.has(node.name)) {
      return n;
    }
    const color = palette[next % palette.length];
    next += 1;
    return { ...node, itemStyle: { ...rec(node.itemStyle), color } };
  });
  const levels = [1, 2, 3].map((d) => ({ depth: d, itemStyle: { color: t.strong } }));
  return { ...s, data, levels: [{ depth: 0, label: { position: 'left' } }, ...levels] };
}

// Adds what the design system owns to one option: accessibility, motion, the sequential scale colors, and room for
// the zoom slider. `full` is false for a media option, which only changes parts of the base option. `room` is the height of the legend.
export function prepareOption(clean: OptionObject, ctx: DrawContext, full: boolean): { option: OptionObject; room: number } {
  const { t, palette } = ctx;
  const out: OptionObject = { ...clean };
  const series = list(out.series);
  if (full) {
    out.aria = ariaOf(series, t);
    out.animationDuration = t.duration;
    out.animationDurationUpdate = t.durationFast;
    out.animation = t.duration > 0;
  }
  // A legend of lines uses a line-height key, as the other line charts do.
  if (full && out.legend && !hasFilledMarks(series)) {
    out.legend = Array.isArray(out.legend)
      ? out.legend.map((l) => ({ itemHeight: t.thick, ...rec(l) }))
      : { itemHeight: t.thick, ...rec(out.legend) };
  }
  // A legend of 2 rows or more is taller than the room the theme leaves above the plot, so the grid starts below it.
  const room = full ? legendRoom(out, t, ctx.boxWidth) : 0;
  if (room + t.s150 > t.s400 + t.s150) {
    out.grid = { top: room + t.s150, ...rec(out.grid) };
  }
  // A data zoom slider sits under the axis, so the grid leaves room for it.
  if (list(out.dataZoom).some((z) => rec(z).type === 'slider')) {
    out.grid = { bottom: t.s300 + t.s200 + t.s100, ...rec(out.grid) };
  }
  if (out.visualMap) {
    out.visualMap = list(out.visualMap).map((v) => ({ ...rec(v), inRange: { ...rec(rec(v).inRange), color: t.sequential } }));
  }
  if (out.series) {
    out.series = series.map((s) => (isRecord(s) && s.type === 'sankey' && s.data ? colorSankey(s, t, palette) : s));
  }
  return { option: out, room };
}

export interface BuiltOption {
  option: OptionObject;
  // True when the option held a color setting, which was removed.
  removedColors: boolean;
  // The height of the legend of the base option, so a resize that wraps it differently draws the chart again.
  room: number;
}

// The option that ECharts draws: the engineer's option without color settings, plus accessibility, motion, and
// the colors of sequential scales and Sankey nodes.
export function buildOption(raw: OptionObject | null, ctx: DrawContext): BuiltOption {
  const { value, found } = stripColors(raw ?? {});
  const clean = rec(value);
  // Responsive options use { baseOption, media }. The base is prepared in full and each media option in part.
  if (clean.baseOption) {
    const base = prepareOption(rec(clean.baseOption), ctx, true);
    const media = list(clean.media).map((m) => ({ ...rec(m), option: prepareOption(rec(rec(m).option), ctx, false).option }));
    return { option: { ...clean, baseOption: base.option, media }, removedColors: found, room: base.room };
  }
  const built = prepareOption(clean, ctx, true);
  return { option: built.option, removedColors: found, room: built.room };
}

// The option with the zoom range of the chart before a redraw put back on its data zoom.
export function withZoom(option: OptionObject, zoom: readonly OptionObject[]): OptionObject {
  const base = option.baseOption;
  const target = isRecord(base) ? base : option;
  if (!zoom.length || !target.dataZoom) {
    return option;
  }
  const next = { ...target, dataZoom: list(target.dataZoom).map((z, i) => ({ ...rec(z), ...zoom[i] })) };
  return isRecord(base) ? { ...option, baseOption: next } : next;
}
