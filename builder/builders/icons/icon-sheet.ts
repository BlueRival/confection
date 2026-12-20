// The stylesheet of the icon classes, decided without a file: the class of an icon, its drawing as a standalone svg, the encoding of the drawing as a
// data address, the rule of one icon, and the whole sheet. A page that writes its markup by hand draws an icon with a class of this sheet. The drawing
// is the one that the elements draw, in the line width, ends, and joins of the icon tokens. It is a file of its own, and not part of the stylesheet
// of the classes, because it holds every drawing and a page that uses no icon class should not carry them.
import { z } from 'zod';
import type { TokenValues } from '../../boundaries/token-values.ts';
import { BuilderError } from '../../pipeline/builder-error.ts';

/** The file of the sheet, in the generated folder and in the output. */
export const ICON_SHEET = 'icons.css';

/** An icon: its name, and the markup that goes inside the svg element. */
export const iconSchema = z.tuple([z.string(), z.string()]).readonly();
export type Icon = z.infer<typeof iconSchema>;

/** The drawing style of the icons as the tokens give it: the numbers have no unit, because the grid of an icon has none. */
export const iconStyleSchema = z
  .object({ strokeWidth: z.string(), lineCap: z.string(), lineJoin: z.string(), cornerRadius: z.string(), dotCap: z.string() })
  .readonly();
export type IconStyle = z.infer<typeof iconStyleSchema>;

const unitless = (value: string): string => value.replace(/px$/, '');

/** The icon style from the token values of the light theme. A missing icon token is an error. */
export function readIconStyle(tokens: TokenValues): IconStyle {
  const one = (name: string): string => {
    const value = tokens[`icon.${name}`];
    if (value === undefined) {
      throw new BuilderError(`the token icon.${name} is missing`);
    }
    return value;
  };
  return {
    strokeWidth: unitless(one('stroke-width')),
    lineCap: one('line-cap'),
    lineJoin: one('line-join'),
    cornerRadius: unitless(one('corner-radius')),
    dotCap: one('dot-cap'),
  };
}

// A shape that reads a token writes it as style="rx:var(--cf-icon-corner-radius)", which a browser resolves on a page. A standalone drawing has no
// custom properties, so the same property becomes an attribute with the value of the style.
const SHAPE_STYLE = /style="([a-z-]+):var\(--[a-z]{2,4}-icon-([a-z-]+)\)"/g;
const SHAPE_TOKENS: Readonly<Record<string, keyof IconStyle>> = { 'corner-radius': 'cornerRadius', 'dot-cap': 'dotCap' };

function withShapeValues(markup: string, style: IconStyle): string {
  return markup.replace(SHAPE_STYLE, (_whole, property: string, token: string) => {
    const key = SHAPE_TOKENS[token];
    if (key === undefined) {
      throw new BuilderError(`an icon shape reads the token icon.${token}, which a standalone drawing cannot hold`);
    }
    return `${property}="${style[key]}"`;
  });
}

const svgOpen = (style: IconStyle): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="${style.strokeWidth}" stroke-linecap="${style.lineCap}" stroke-linejoin="${style.lineJoin}">`;

/** The text of the standalone svg of an icon: the markup in the svg element, drawn in the style, and a line break at the end. */
export const iconSvg = (markup: string, style: IconStyle): string => `${svgOpen(style)}${withShapeValues(markup, style)}</svg>\n`;

/**
 * The class of an icon: the prefix, -icon-, and the name. It has one hyphen before the name because the names with two hyphens are the modifiers of
 * an icon item.
 */
export const iconClassName = (prefix: string, name: string): string => `${prefix}-icon-${name}`;

// Only the characters that break a data address in a CSS url are encoded, which keeps the file small: % starts an escape, # starts a fragment, < and >
// would be read as markup by tools that scan the file, and { and } by tools that scan CSS.
const ESCAPED: Readonly<Record<string, string>> = { '%': '%25', '#': '%23', '<': '%3C', '>': '%3E', '{': '%7B', '}': '%7D' };

/**
 * The text of an svg as the data address of a CSS url written in double quotes: the double quotes of the attributes become single quotes, the line
 * breaks are dropped, and the characters of ESCAPED are escaped. A single quote in the drawing is an error, because the swap would break the address.
 */
export function encodeSvg(svg: string): string {
  if (svg.includes("'")) {
    throw new BuilderError('an icon drawing holds a single quote, which a data address cannot take');
  }
  return svg
    .replace(/\r?\n/g, '')
    .replace(/"/g, "'")
    .replace(/[%#<>{}]/g, (character) => ESCAPED[character] ?? character);
}

/**
 * The rule of one icon: the background takes the color of the text, so `color` and the color classes work as they do on an inline icon, and the
 * drawing is the mask of it, centered, contained, and not repeated. The size comes from the icon item. The prefixed form is for the browsers that
 * have no plain `mask`.
 */
export function iconRule(prefix: string, [name, markup]: Icon, style: IconStyle): string {
  const mask = `url("data:image/svg+xml,${encodeSvg(iconSvg(markup, style))}") center / contain no-repeat;`;
  return [
    `  .${iconClassName(prefix, name)} {`,
    '    background-color: currentColor;',
    `    -webkit-mask: ${mask}`,
    `    mask: ${mask}`,
    '  }',
    '',
  ].join('\n');
}

/** The sheet: the layer order of the prefix, then one rule for each icon in the order of the set, in the layer of the items. */
export function iconSheet(prefix: string, icons: readonly Icon[], style: IconStyle): string {
  return [
    `@layer ${prefix}.base, ${prefix}.elements;`,
    `@layer ${prefix}.elements {`,
    ...icons.map((icon) => iconRule(prefix, icon, style)),
    '}',
    '',
  ].join('\n');
}
