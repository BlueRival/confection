# cardo

- Kind: font family
- Element: `builder/stock/fonts/cardo`
- Spec file: `builder/stock/fonts/cardo/cardo.spec.ts`
- Run: `npm run test:elements -- builder/stock/fonts/cardo/cardo.spec.ts`
- Status: done

## Changes to the font files

The published files give some glyphs a bounding box that is smaller than the glyph. Firefox corrects such a box and prints a warning for it. In the
files here each box holds its whole glyph, and the left side bearing moved with the left edge of the box, so every glyph keeps its place. No outline
was changed. The license allows changes and reserves no font name.
