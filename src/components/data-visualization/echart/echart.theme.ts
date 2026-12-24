import { CATEGORICAL, SEQUENTIAL, normalize, withAlpha } from './echart.helpers';
import type { OptionObject, Tokens } from './echart.types';

// Reads the design tokens of the element, as the chart needs them.
export function readTokens(element: HTMLElement): Tokens {
  const cs = getComputedStyle(element);
  const raw = (name: string): string => cs.getPropertyValue(name).trim();
  const root = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const px = (name: string): number => {
    const v = raw(name);
    return v.endsWith('rem') ? Number.parseFloat(v) * root : Number.parseFloat(v) || 0;
  };
  const color = (name: string): string => normalize(raw(name));
  const num = (name: string): number => Number.parseFloat(raw(name)) || 0;
  return {
    family: raw('--cf-font-family-text'),
    categorical: CATEGORICAL.map((n) => color(`--cf-color-dataviz-categorical-${n}`)),
    sequential: SEQUENTIAL.map((n) => color(`--cf-color-dataviz-sequential-blue-${n}`)),
    text: color('--cf-color-text-primary'),
    textSecondary: color('--cf-color-text-secondary'),
    inverse: color('--cf-color-background-inverse'),
    textInverse: color('--cf-color-text-inverse'),
    surface: color('--cf-color-background-surface'),
    sunken: color('--cf-color-background-surface-sunken'),
    subtle: color('--cf-color-border-subtle'),
    border: color('--cf-color-border-default'),
    strong: color('--cf-color-border-strong'),
    sizeSm: px('--cf-type-label-sm-font-size'),
    sizeMd: px('--cf-type-label-md-font-size'),
    weightMd: num('--cf-font-weight-semibold'),
    thin: px('--cf-border-width-thin'),
    thick: px('--cf-border-width-thick'),
    s050: px('--cf-space-050'),
    s100: px('--cf-space-100'),
    s150: px('--cf-space-150'),
    s200: px('--cf-space-200'),
    s300: px('--cf-space-300'),
    s400: px('--cf-space-400'),
    radius: px('--cf-radius-md'),
    panelRadius: px('--cf-radius-container'),
    shadow: raw('--cf-elevation-3'),
    layer: raw('--cf-z-tooltip'),
    selected: num('--cf-opacity-state-selected'),
    hover: num('--cf-opacity-state-hover'),
    duration: px('--cf-motion-duration-moderate') || Number.parseFloat(raw('--cf-motion-duration-moderate')) || 0,
    durationFast: Number.parseFloat(raw('--cf-motion-duration-fast')) || 0,
  };
}

// The 8 categorical colors in their fixed order, rotated to begin at color-start.
export function paletteOf(t: Tokens, colorStart: number): string[] {
  const start = Math.min(8, Math.max(1, Math.round(colorStart) || 1)) - 1;
  return [...t.categorical.slice(start), ...t.categorical.slice(0, start)];
}

// The axis part of the theme: a value axis has grid lines, a category axis has a baseline.
const axisTheme = (t: Tokens, text: OptionObject, isValue: boolean): OptionObject => ({
  axisLine: { show: !isValue, lineStyle: { color: t.strong, width: t.thin } },
  axisTick: { show: false },
  axisLabel: { ...text, margin: t.s150, hideOverlap: true },
  splitLine: { show: isValue, lineStyle: { color: t.subtle, width: t.thin } },
  splitArea: { show: false },
  nameTextStyle: text,
});

// The parts of the theme for the zoom slider, the color scale, and the calendar.
function controlsTheme(t: Tokens, text: OptionObject, palette: string[]): OptionObject {
  return {
    dataZoom: {
      backgroundColor: 'transparent',
      borderColor: t.border,
      fillerColor: withAlpha(palette[0] ?? t.text, t.selected * 2),
      dataBackground: { lineStyle: { color: t.border }, areaStyle: { color: t.sunken, opacity: 1 } },
      selectedDataBackground: { lineStyle: { color: t.strong }, areaStyle: { color: t.border, opacity: 1 } },
      handleStyle: { color: t.surface, borderColor: t.strong, borderWidth: t.thin },
      moveHandleStyle: { color: t.strong },
      textStyle: text,
      brushSelect: false,
      height: t.s300,
      bottom: t.s100,
    },
    visualMap: {
      textStyle: text,
      itemWidth: t.s150,
      itemHeight: t.s400 * 4,
      left: 'right',
      top: 0,
      orient: 'horizontal',
      calculable: false,
      inRange: { color: t.sequential },
      outOfRange: { color: t.sunken },
    },
    calendar: {
      itemStyle: { color: t.sunken, borderColor: t.surface, borderWidth: t.thick },
      splitLine: { show: false },
      yearLabel: { color: t.text, fontFamily: t.family, fontSize: t.sizeMd, fontWeight: 'bold' },
      monthLabel: text,
      dayLabel: text,
    },
  };
}

// The parts of the theme for the series: heatmap, Sankey, and graph.
function seriesTheme(t: Tokens, text: OptionObject): OptionObject {
  return {
    heatmap: { itemStyle: { borderColor: t.surface, borderWidth: t.thick, borderRadius: t.radius } },
    sankey: {
      nodeWidth: t.s150,
      nodeGap: t.s150,
      itemStyle: { borderWidth: 0 },
      label: { ...text, color: t.text },
      lineStyle: { color: 'source', opacity: t.selected * 4, curveness: 0.5 },
      emphasis: { lineStyle: { opacity: t.selected * 8 } },
    },
    graph: {
      itemStyle: { borderColor: t.surface, borderWidth: t.thick },
      lineStyle: { color: t.strong, width: t.thin, opacity: 1, curveness: 0 },
      label: { ...text, color: t.text, textBorderColor: t.surface, textBorderWidth: t.s050 + t.thin },
      edgeLabel: text,
      emphasis: { lineStyle: { width: t.thick } },
    },
  };
}

// The ECharts theme from the tokens: colors, fonts, and sizes of axes, legend, tooltip, and series.
export function buildTheme(t: Tokens, palette: string[]): OptionObject {
  const text = { color: t.textSecondary, fontFamily: t.family, fontSize: t.sizeSm, fontWeight: 'normal' };
  return {
    color: palette,
    backgroundColor: 'transparent',
    textStyle: { fontFamily: t.family, fontSize: t.sizeSm, color: t.textSecondary },
    title: { textStyle: { ...text, color: t.text }, subtextStyle: text },
    line: { lineStyle: { width: t.thick }, symbol: 'circle', symbolSize: t.s100, showSymbol: false, smooth: false },
    bar: { itemStyle: { borderRadius: [t.radius, t.radius, 0, 0] }, barMaxWidth: t.s300 },
    categoryAxis: axisTheme(t, text, false),
    valueAxis: axisTheme(t, text, true),
    timeAxis: axisTheme(t, text, false),
    logAxis: axisTheme(t, text, true),
    legend: {
      left: 0,
      top: 0,
      itemWidth: t.s200,
      itemHeight: t.s100,
      itemGap: t.s300,
      icon: 'roundRect',
      textStyle: { ...text, color: t.textSecondary, fontWeight: t.weightMd },
      inactiveColor: t.border,
      pageIconColor: t.text,
      pageTextStyle: text,
    },
    grid: { left: t.s050, right: t.s200, top: t.s400 + t.s150, bottom: t.s100, containLabel: true },
    tooltip: {
      trigger: 'item',
      confine: true,
      backgroundColor: t.inverse,
      borderWidth: 0,
      padding: [t.s100, t.s150],
      textStyle: { color: t.textInverse, fontFamily: t.family, fontSize: t.sizeSm },
      extraCssText: `border-radius: ${t.panelRadius}px; box-shadow: ${t.shadow}; z-index: ${t.layer};`,
      axisPointer: {
        lineStyle: { color: t.strong, width: t.thin, type: 'solid' },
        crossStyle: { color: t.strong },
        label: { backgroundColor: t.inverse, color: t.textInverse },
      },
    },
    axisPointer: { lineStyle: { color: t.strong, width: t.thin }, label: { backgroundColor: t.inverse, color: t.textInverse } },
    ...controlsTheme(t, text, palette),
    ...seriesTheme(t, text),
    aria: { enabled: true },
  };
}
