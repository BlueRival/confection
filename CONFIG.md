# The config

A config is a JSON file that describes a brand. `confection build brand.json` builds the library from it. Every section is optional: `{}` builds
the library with the default look.

```json
{
  "prefix": "acme",
  "color": { "seeds": { "from": "keys", "keys": [{ "hex": "#0B2545" }, { "hex": "#B8860B" }] } },
  "type": { "headings": { "family": "Source Serif 4" }, "body": { "family": "Work Sans" }, "plain": { "family": "JetBrains Mono" } },
  "shape": { "corners": 4, "lines": "fine" }
}
```

The file states the principles of a brand: its palette, its corners, its borders and lines, and its fonts. Every token and every component is
derived from them. No setting is for a single component or part.

The tables name every setting by its path: `shape.corners` is the key `corners` in `shape`, and `[]` stands for each item of a list. A hex color
has 6 digits, such as `#0B2545`. A setting that does not exist, or a value that does not fit, stops the build with a message that names it. After
a build, the command lists what it worked out from the config, and each setting that has no effect.

Give as many colors as the brand has. The builder makes the rest from them:

- **A few brand colors:** `color.seeds`. Most brands need no more.
- **A whole set:** `color.palette` holds the exact colors for pages, text, borders, buttons and messages. It needs no `color.seeds`.
- **Anything between:** brand colors together with some exact ones, or some exact ones alone. A missing color is made from the nearest ones that you gave:
  borders from your text and surface colors, the dark theme from the light one.

To name every color family yourself, use `color.brand`, `color.families` and `color.neutral`.

## The library

| Setting         | Values                    | Default | What it does                                                                                                                                                                                          |
| --------------- | ------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`        | 1                         | 1       | The version of this file format.                                                                                                                                                                      |
| `prefix`        | 2 to 4 lower case letters | cf      | The start of every tag and token name: `acme` gives `<acme-button>` and `--acme-color-...`.                                                                                                           |
| `name`          | text                      | none    | The name of the brand, in the texts of the page header, the page footer and the token descriptions.                                                                                                   |
| `components[]`  | folders                   | none    | The folders that hold components of your own, as paths from this file. [Components of your own](CUSTOM-COMPONENTS.md) says how to make one.                                                           |
| `sourceMaps`    | true, false               | true    | Whether each script comes with a source map.                                                                                                                                                          |
| `minify`        | true, false               | true    | Whether the scripts are written as short as they can be.                                                                                                                                              |
| `obfuscate`     | true, false               | false   | Whether internal names are replaced by codes. It needs `sourceMaps: false` and `minify: true`.                                                                                                        |
| `theme.default` | dark, light               | light   | The theme of a page that names none. `light` follows the device, `dark` does not. A page names its theme with `data-theme` on the `html` element: `light`, `dark` or `system`. Print is always light. |

## Color

| Setting                   | Values                                                                          | Default              | What it does                                                                                                                                                                                                                                                    |
| ------------------------- | ------------------------------------------------------------------------------- | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `color.seeds.from`        | keys, logo                                                                      | keys                 | Where the brand colors come from: a list, or a logo.                                                                                                                                                                                                            |
| `color.seeds.keys[].hex`  | hex color                                                                       | #2557D6              | A brand color. List 1 to 8, the main one first.                                                                                                                                                                                                                 |
| `color.seeds.keys[].name` | text                                                                            | a color word         | Its name in the token names.                                                                                                                                                                                                                                    |
| `color.seeds.logo`        | path                                                                            | none                 | An SVG or a PNG that the brand colors are read from. The path starts at the folder of the config.                                                                                                                                                               |
| `color.fit`               | keep, snap, strict                                                              | keep                 | What happens to a brand color that is hard to read as text. `keep`: it stays, and text uses a darker or lighter shade. `snap`: it moves to the nearest shade that is readable. `strict`: the build stops.                                                       |
| `color.harmony`           | monochromatic, analogous, complementary, split-complementary, triadic, tetradic | none                 | Makes a second color from the main one, for a brand that gives none: the same hue, a neighbor on the color wheel, the opposite, next to the opposite, a third of the way round, a quarter of the way round. Accent buttons use it, and so does `color.blend`.   |
| `color.harmonySide`       | clockwise, counterclockwise                                                     | clockwise            | Which way `color.harmony` turns on the color wheel.                                                                                                                                                                                                             |
| `color.ramp.chroma`       | bell, even, vivid, muted                                                        | bell                 | How strong each color is from light to dark. `bell`: strongest at the brand color, softer toward both ends. `muted` and `vivid`: the same, softer or stronger everywhere. `even`: as strong as the brand color at every step. The contrast is the same in each. |
| `color.ramp.hueDrift`     | none, natural                                                                   | none                 | With `natural`, lighter steps turn a little toward yellow and darker ones toward blue.                                                                                                                                                                          |
| `color.neutral.name`      | text                                                                            | slate, stone or gray | The name of the grays.                                                                                                                                                                                                                                          |
| `color.neutral.tint`      | none, low, medium                                                               | low                  | How much color the grays have.                                                                                                                                                                                                                                  |
| `color.neutral.hue`       | primary, warm, cool, none                                                       | primary              | The hue of the grays, with `color.seeds`.                                                                                                                                                                                                                       |
| `color.neutral.hueHex`    | hex color                                                                       | none                 | A color that the grays take their hue from, in place of `hue`.                                                                                                                                                                                                  |
| `color.neutral.hueFrom`   | name of a family                                                                | the main color       | The family that the grays take their hue from, in place of `hue`.                                                                                                                                                                                               |
| `color.ink`               | hex color, or a map                                                             | none                 | A near-black of the brand. Brand surfaces, the page of the dark theme and the shadows use it.                                                                                                                                                                   |
| `color.ink.hex`           | hex color                                                                       | none                 | The ink, when it is written as a map.                                                                                                                                                                                                                           |
| `color.ink.description`   | text                                                                            | a standard text      | What the description of its token says.                                                                                                                                                                                                                         |
| `color.blend`             | none, gradient, stripes                                                         | none                 | How the brand colors that you give meet wherever they appear together. `none`: each stands alone. `gradient`: one runs into the next, in the brand line and in the main button. `stripes`: they stand side by side in the brand line.                           |

## Charts

| Setting                | Values                                                         | Default  | What it does                                                                                                                                                                                                                                                                                                                                    |
| ---------------------- | -------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `chart.defaultPalette` | standard, brand, vivid, muted, contrast, monochrome, grayscale | standard | The colors of every chart and status display that names no `palette` itself. `standard`: eight hues that are easy to tell apart. `brand`: your brand colors first. `vivid` and `muted`: the standard hues, stronger and calmer. `contrast`: at 4.5:1 or more on the page. `monochrome`: shades of your main color. `grayscale`: shades of gray. |

## Color roles

| Setting               | Values                            | Default                                      | What it does                                                                                                                    |
| --------------------- | --------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `color.roles.primary` | name of a family                  | the first family                             | The color of actions and links, with `color.families`.                                                                          |
| `color.roles.error`   | name of a family or a brand color | chosen by hue                                | The color of errors. With `color.seeds`, `seed:2` or the name of a brand color points at one; this holds for the next five too. |
| `color.roles.visited` | name of a family or a brand color | chosen by hue                                | The color of visited links.                                                                                                     |
| `color.roles.success` | name of a family or a brand color | chosen by hue                                | The color of success.                                                                                                           |
| `color.roles.warning` | name of a family or a brand color | chosen by hue                                | The color of warnings.                                                                                                          |
| `color.roles.accent`  | name of a family or a brand color | the second brand color, or made by `harmony` | The accent color. When you give a brand color for it, there is a button in that color.                                          |
| `color.roles.info`    | name of a family or a brand color | chosen by hue                                | The color of information.                                                                                                       |

## Exact colors

Each color is optional and is used exactly as you give it, in every component. The colors under the pointer and while pressed are made from it, and so are
the exact colors that you leave out. The build reports every color of yours that is hard to read where it is used, with its contrast, and does not change
it.

| Setting                         | Values    | Default                    | What it does                                                                                                                             |
| ------------------------------- | --------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `color.palette.light.page`      | hex color | made from the brand colors | The page behind everything.                                                                                                              |
| `color.palette.light.surface`   | hex color | made from the brand colors | What lies on the page: cards, panels, text fields, side menus.                                                                           |
| `color.palette.light.raised`    | hex color | made from the brand colors | What lies above the page: menus and dialogs.                                                                                             |
| `color.palette.light.quiet`     | hex color | made from the brand colors | Areas that step back, and an item under the pointer.                                                                                     |
| `color.palette.light.brand`     | hex color | made from the brand colors | Surfaces in the color of the brand: the header and the footer of an app. The text on them is light or dark, whichever is easier to read. |
| `color.palette.light.text`      | hex color | made from the brand colors | Text.                                                                                                                                    |
| `color.palette.light.mutedText` | hex color | made from the brand colors | Text that matters less: hints, captions, placeholders.                                                                                   |
| `color.palette.light.line`      | hex color | made from the brand colors | Borders of cards, and lines between rows.                                                                                                |
| `color.palette.light.outline`   | hex color | made from the brand colors | The border of what a person can operate, such as a text field or a checkbox.                                                             |
| `color.palette.light.primary`   | hex color | made from the brand colors | What a person acts on: the main button, a checked box, the chosen tab. Links have it too where it can be read.                           |
| `color.palette.light.onPrimary` | hex color | light or dark, by contrast | The text on `primary`. Without it, light or dark text is chosen, whichever is easier to read.                                            |
| `color.palette.light.selected`  | hex color | made from the brand colors | The background of what is chosen, such as a row or a menu item.                                                                          |
| `color.palette.light.accent`    | hex color | made from the brand colors | A second color of the brand, for a second kind of button.                                                                                |
| `color.palette.light.success`   | hex color | made from the brand colors | What says that something went well.                                                                                                      |
| `color.palette.light.warning`   | hex color | made from the brand colors | What asks for care.                                                                                                                      |
| `color.palette.light.error`     | hex color | made from the brand colors | What says that something is wrong, and deleting.                                                                                         |
| `color.palette.light.info`      | hex color | made from the brand colors | What informs.                                                                                                                            |
| `color.palette.dark.page`       | hex color | made from the brand colors | The same, in the dark theme.                                                                                                             |
| `color.palette.dark.surface`    | hex color | made from the brand colors | The same, in the dark theme.                                                                                                             |
| `color.palette.dark.raised`     | hex color | made from the brand colors | The same, in the dark theme.                                                                                                             |
| `color.palette.dark.quiet`      | hex color | made from the brand colors | The same, in the dark theme.                                                                                                             |
| `color.palette.dark.brand`      | hex color | made from the brand colors | The same, in the dark theme.                                                                                                             |
| `color.palette.dark.text`       | hex color | made from the brand colors | The same, in the dark theme.                                                                                                             |
| `color.palette.dark.mutedText`  | hex color | made from the brand colors | The same, in the dark theme.                                                                                                             |
| `color.palette.dark.line`       | hex color | made from the brand colors | The same, in the dark theme.                                                                                                             |
| `color.palette.dark.outline`    | hex color | made from the brand colors | The same, in the dark theme.                                                                                                             |
| `color.palette.dark.primary`    | hex color | made from the brand colors | The same, in the dark theme.                                                                                                             |
| `color.palette.dark.onPrimary`  | hex color | light or dark, by contrast | The same, in the dark theme.                                                                                                             |
| `color.palette.dark.selected`   | hex color | made from the brand colors | The same, in the dark theme.                                                                                                             |
| `color.palette.dark.accent`     | hex color | made from the brand colors | The same, in the dark theme.                                                                                                             |
| `color.palette.dark.success`    | hex color | made from the brand colors | The same, in the dark theme.                                                                                                             |
| `color.palette.dark.warning`    | hex color | made from the brand colors | The same, in the dark theme.                                                                                                             |
| `color.palette.dark.error`      | hex color | made from the brand colors | The same, in the dark theme.                                                                                                             |
| `color.palette.dark.info`       | hex color | made from the brand colors | The same, in the dark theme.                                                                                                             |

## Every color by hand

| Setting                        | Values                                 | Default                      | What it does                                                                                                              |
| ------------------------------ | -------------------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `color.brand[].name`           | lower case letters, digits and hyphens | required                     | The name of a brand color.                                                                                                |
| `color.brand[].hex`            | hex color                              | required                     | The brand color.                                                                                                          |
| `color.brand[].description`    | text                                   | a standard text              | What the description of its token says.                                                                                   |
| `color.brand[].label`          | text                                   | the name                     | The name of the brand color `ink` in the descriptions of the tokens.                                                      |
| `color.official[].name`        | lower case letters, digits and hyphens | required                     | The name of a source color that is kept as a record.                                                                      |
| `color.official[].hex`         | hex color                              | required                     | The source color.                                                                                                         |
| `color.official[].description` | text                                   | a standard text              | What the description of its token says.                                                                                   |
| `color.families[].name`        | lower case letters and digits          | required                     | The name of a color family. There are 8, in this order: primary, error, visited, success, warning, accent, info, neutral. |
| `color.families[].anchor`      | hex color                              | the brand color of that name | The color that the family is made from.                                                                                   |

## Type

| Setting                  | Values                                                                                              | Default         | What it does                                                                     |
| ------------------------ | --------------------------------------------------------------------------------------------------- | --------------- | -------------------------------------------------------------------------------- |
| `type.headings.category` | serif-oldstyle, serif-transitional, serif-slab, sans-grotesque, sans-humanist, sans-geometric, mono | sans-humanist   | The kind of font of the headings. The builder takes the stock font of that kind. |
| `type.headings.family`   | name of a font of the stock                                                                         | by the category | The font of the headings.                                                        |
| `type.body.category`     | serif-oldstyle, serif-transitional, serif-slab, sans-grotesque, sans-humanist, sans-geometric, mono | sans-humanist   | The kind of font of the body text.                                               |
| `type.body.family`       | name of a font of the stock                                                                         | by the category | The font of the body text.                                                       |
| `type.plain.category`    | serif-oldstyle, serif-transitional, serif-slab, sans-grotesque, sans-humanist, sans-geometric, mono | mono            | The kind of font of plain text: aligned blocks, code or not. Only `mono` fits.   |
| `type.plain.family`      | name of a font of the stock                                                                         | by the category | The font of plain text: aligned blocks, code or not.                             |

## Shape

| Setting           | Values                 | Default | What it does                                                                                                                                                                                                                                                                                                                                              |
| ----------------- | ---------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `shape.corners`   | 0, 2, 4, 8, 12, 16, 24 | 4       | The size of the corners, in pixels: that of cards. The rest follows from it. Small parts have about half, and text fields stop growing at a medium corner. Dialogs have one step more. Buttons are fully round from 12 on, and badges are fully round unless the size is 0. The icons follow it too: square line ends and corners at 0, round ones above. |
| `shape.lines`     | fine, regular, strong  | regular | How thick borders, rules and strokes are. The lines of the icons follow it.                                                                                                                                                                                                                                                                               |
| `shape.elevation` | flat, soft, layered    | soft    | The shadows under what floats above the page.                                                                                                                                                                                                                                                                                                             |

## Words

| Setting        | Values           | Default | What it does                                                                                   |
| -------------- | ---------------- | ------- | ---------------------------------------------------------------------------------------------- |
| `terms.tenant` | lower case words | account | Whom a service is run for. It is part of names: `department` gives `{{department}}` in emails. |

## Formats

How the library writes and reads dates, times and numbers. A preset sets everything in this table but the fiscal year, and a value given beside it goes over
it: `{ "preset": "uk", "currency": "EUR" }`. What the config leaves out follows the language of the page.

| Setting                   | Values                                    | Default         | What it does                                                                                                                                                             |
| ------------------------- | ----------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `formats.preset`          | us, canada-en, canada-fr, uk, europe, iso | none            | Sets all of the formats at once, as the next table shows.                                                                                                                |
| `formats.date`            | letters of a date                         | by the language | How a date in figures is shown and typed: `YYYY-MM-DD`, `MM/DD/YYYY`, `D MMM YYYY`. The letters are `YYYY`, `M` or `MM`, `MMM` for Oct, `MMMM` for October, `D` or `DD`. |
| `formats.time`            | 24h, AM/PM, am/pm, a.m./p.m., A.M./P.M.   | by the language | Whether a clock counts 24 hours, and else how the two halves of the day are written.                                                                                     |
| `formats.decimal`         | ., ,                                      | by the language | The mark before the decimals.                                                                                                                                            |
| `formats.thousands`       | ,, ., ', space, none                      | by the language | The mark between thousands.                                                                                                                                              |
| `formats.weekStart`       | sunday, monday, saturday                  | by the language | The first day of a week in a calendar.                                                                                                                                   |
| `formats.currency`        | code of a currency                        | USD             | The currency that the charts write, such as `CAD`.                                                                                                                       |
| `formats.fiscalYearStart` | English name of a month                   | January         | The month that the fiscal year starts in.                                                                                                                                |
| `formats.units`           | metric, us                                | none            | The units of your own content. No element of the library shows a measure, so your page reads it with `formatsOf`.                                                        |

| Preset    | Date       | Time              | Number  | Week starts | Currency | Units  |
| --------- | ---------- | ----------------- | ------- | ----------- | -------- | ------ |
| us        | 10/30/2026 | 2:30 PM           | 1,234.5 | Sunday      | USD      | us     |
| canada-en | 2026-10-30 | 2:30 p.m.         | 1,234.5 | Sunday      | CAD      | metric |
| canada-fr | 2026-10-30 | 14 h 30 in French | 1 234,5 | Sunday      | CAD      | metric |
| uk        | 30/10/2026 | 14:30             | 1,234.5 | Monday      | GBP      | metric |
| europe    | 30/10/2026 | 14:30             | 1.234,5 | Monday      | EUR      | metric |
| iso       | 2026-10-30 | 14:30             | 1 234.5 | Monday      | USD      | metric |

A page, a part of it or one component can differ from the brand. Write the attribute `data-formats` on it, with a preset, single values, or both. The nearest
one wins, as with `lang`:

```html
<html lang="en" data-formats="canada-en">
  <section data-formats="uk; time: AM/PM">...</section>
  <cf-date-picker data-formats="date: D MMM YYYY"></cf-date-picker>
</html>
```

Words stay in the language of the page: a preset puts the day first or the month first, and does not translate. What a form sends never changes: a date is
always `2026-10-30`, a time is `14:30`, and a number has a point.
