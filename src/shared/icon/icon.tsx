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

const STROKE = { strokeWidth: 'var(--cf-icon-stroke-width)', strokeLinecap: 'var(--cf-icon-line-cap)', strokeLinejoin: 'var(--cf-icon-line-join)' };

// The shapes are SVG markup. Stencil writes every setting of an svg element as an attribute, so the markup is set on the element itself when
// Stencil hands it over. An element is drawn once for each name, because a change of name sets the markup again. An attribute can hold a name that
// is no icon; that one draws nothing.
const MARKUP: Readonly<Record<string, string | undefined>> = ICON_PATHS;
const shapes =
  (name: IconName) =>
  (element?: SVGElement): void => {
    const markup = MARKUP[name] ?? '';
    if (element && element.innerHTML !== markup) {
      element.innerHTML = markup;
    }
  };

/** Keeps an icon on the line of the last word before it. It has no width, so a line under the text ends with the text; the distance is the margin of the icon. */
export const ICON_JOINER = '\u2060';

// An arrow to the left or right means back or forward in the reading order, so it is mirrored in a language written right to left (shadow-base.css).
export const MIRRORED: ReadonlySet<string> = new Set(['arrow-left', 'arrow-right', 'chevron-left', 'chevron-right']);

export const Icon: FunctionalComponent<IconProps> = ({ name, class: className = 'cf-icon', label = '' }) => (
  <svg
    class={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    style={STROKE}
    role={label ? 'img' : 'presentation'}
    aria-label={label || undefined}
    aria-hidden={label ? 'false' : 'true'}
    focusable="false"
    part="icon"
    data-icon={name}
    data-mirror={MIRRORED.has(name) ? '' : undefined}
    ref={shapes(name)}
  />
);
