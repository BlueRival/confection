// One interface icon as an svg element. An icon with a label has meaning and is named to assistive technology; one without a label is
// decoration and is hidden from it.
import { h } from '@stencil/core';
import type { FunctionalComponent } from '@stencil/core';
import { ICON_PATHS } from './icon-paths';
import type { IconName } from './icon-paths';

export interface IconProps {
  readonly name: IconName;
  readonly class?: string;
  readonly label?: string;
}

const STROKE = { strokeWidth: 'var(--bx-icon-stroke-width)', strokeLinecap: 'var(--bx-icon-line-cap)', strokeLinejoin: 'var(--bx-icon-line-join)' };

// The shapes are SVG markup, set as the inner HTML of the svg element. Stencil's svg typings do not list innerHTML, so it goes in this way.
const shapes = (name: IconName): Record<string, string> => ({ innerHTML: ICON_PATHS[name] });

export const Icon: FunctionalComponent<IconProps> = ({ name, class: className = 'bx-icon', label = '' }) => (
  <svg class={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" style={STROKE}
    role={label ? 'img' : 'presentation'} aria-label={label || undefined} aria-hidden={label ? 'false' : 'true'}
    focusable="false" part="icon" {...shapes(name)} />
);
