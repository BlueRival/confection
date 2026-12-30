// What a chart draws in its own place when it has no data: the empty state of the library, compact and with a border, as high as a chart of that size.
import { type FunctionalComponent, h } from '@stencil/core';
import type { IconName } from '../icon/icon-paths';
import type { Size } from '../setting-types';

interface ChartEmptyProps {
  size: Size;
  heading: string;
  text: string;
  icon: IconName;
}

export const ChartEmpty: FunctionalComponent<ChartEmptyProps> = ({ size, heading, text, icon }) => (
  <cf-empty-state class={`cf-chart-empty cf-chart-empty--${size}`} compact bordered heading={heading} headingLevel={3} iconName={icon}>
    {/* No text node without text: the empty state draws its text region when a node is added, and a change inside a node does not tell it. */}
    {text || null}
  </cf-empty-state>
);
