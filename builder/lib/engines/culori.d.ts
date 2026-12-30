// The part of culori (which ships no types) that the engines use: the converters to RGB, OKLCH and OKLab, the chroma clamp, and the color names
// of CSS.
declare module 'culori' {
  interface RgbColor {
    mode: 'rgb';
    r: number;
    g: number;
    b: number;
    alpha?: number | undefined;
  }
  interface OklchColor {
    mode: 'oklch';
    l: number;
    c: number;
    h?: number | undefined;
    alpha?: number | undefined;
  }
  interface OklabColor {
    mode: 'oklab';
    l: number;
    a: number;
    b: number;
    alpha?: number | undefined;
  }
  type ColorInput = string | RgbColor | OklchColor | OklabColor;

  export function converter(mode: 'rgb'): (color: ColorInput) => RgbColor;
  export function converter(mode: 'oklch'): (color: ColorInput) => OklchColor;
  export function converter(mode: 'oklab'): (color: ColorInput) => OklabColor;
  export function clampChroma(color: OklchColor, mode: 'oklch'): OklchColor;
  export const colorsNamed: Readonly<Record<string, number>>;
}
