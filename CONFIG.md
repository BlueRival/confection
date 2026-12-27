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

The tables name every setting by its path: `shape.corners` is the key `corners` in `shape`, and `[]` stands for each item of a list. A hex color
has 6 digits, such as `#0B2545`. A setting that does not exist, or a value that does not fit, stops the build with a message that names it. After
a build, the command lists what it worked out from the config, and each setting that has no effect.

Colors are given in one of two ways. With `color.seeds` you give the brand colors and the builder makes the rest; most brands need no more. With
`color.brand`, `color.families` and `color.neutral` you name every color family yourself.

## The library

| Setting         | Values                    | Default | What it does                                                                                                                                                                                          |
| --------------- | ------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`        | 1                         | 1       | The version of this file format.                                                                                                                                                                      |
| `prefix`        | 2 to 4 lower case letters | cf      | The start of every tag and token name: `acme` gives `<acme-button>` and `--acme-color-...`.                                                                                                           |
| `name`          | text                      | none    | The name of the brand, in the texts of the page header, the page footer and the token descriptions.                                                                                                   |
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
| `color.harmony`           | monochromatic, analogous, complementary, split-complementary, triadic, tetradic | analogous            | How the accent color is made when no brand color serves it.                                                                                                                                                                                                     |
| `color.ramp.chroma`       | bell, even, vivid, muted                                                        | bell                 | How strong each color is from light to dark. `bell`: strongest at the brand color, softer toward both ends. `muted` and `vivid`: the same, softer or stronger everywhere. `even`: as strong as the brand color at every step. The contrast is the same in each. |
| `color.ramp.hueDrift`     | none, natural                                                                   | none                 | With `natural`, lighter steps turn a little toward yellow and darker ones toward blue.                                                                                                                                                                          |
| `color.neutral.name`      | text                                                                            | slate, stone or gray | The name of the grays.                                                                                                                                                                                                                                          |
| `color.neutral.tint`      | none, low, medium                                                               | low                  | How much color the grays have.                                                                                                                                                                                                                                  |
| `color.neutral.hue`       | primary, warm, cool, none                                                       | primary              | The hue of the grays, with `color.seeds`.                                                                                                                                                                                                                       |
| `color.neutral.hueHex`    | hex color                                                                       | none                 | A color that the grays take their hue from, in place of `hue`.                                                                                                                                                                                                  |
| `color.neutral.hueFrom`   | name of a family                                                                | the main color       | The family that the grays take their hue from, in place of `hue`.                                                                                                                                                                                               |
| `color.ink`               | hex color, or a map                                                             | none                 | A near-black of the brand, for dark surfaces and shadows.                                                                                                                                                                                                       |
| `color.ink.hex`           | hex color                                                                       | none                 | The ink, when it is written as a map.                                                                                                                                                                                                                           |
| `color.ink.description`   | text                                                                            | a standard text      | What the description of its token says.                                                                                                                                                                                                                         |
| `color.chart`             | default                                                                         | default              | The colors of the charts. There is one set.                                                                                                                                                                                                                     |

## Color roles

| Setting                     | Values                            | Default                                      | What it does                                                                                                                        |
| --------------------------- | --------------------------------- | -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `color.roles.primary`       | name of a family                  | the first family                             | The color of actions and links, with `color.families`.                                                                              |
| `color.roles.error`         | name of a family or a brand color | chosen by hue                                | The color of errors. With `color.seeds`, `seed:2` or the name of a brand color points at one; this holds for the next five too.     |
| `color.roles.visited`       | name of a family or a brand color | chosen by hue                                | The color of visited links.                                                                                                         |
| `color.roles.success`       | name of a family or a brand color | chosen by hue                                | The color of success.                                                                                                               |
| `color.roles.warning`       | name of a family or a brand color | chosen by hue                                | The color of warnings.                                                                                                              |
| `color.roles.accent`        | name of a family or a brand color | the second brand color, or made by `harmony` | The accent color.                                                                                                                   |
| `color.roles.info`          | name of a family or a brand color | chosen by hue                                | The color of information.                                                                                                           |
| `color.roles.brandSurface`  | ink, primary                      | primary                                      | The color of surfaces that show the brand. `ink` needs `color.ink`.                                                                 |
| `color.roles.darkCanvas`    | ink, neutral                      | neutral                                      | The page color of the dark theme. `ink` needs `color.ink`.                                                                          |
| `color.roles.primaryAction` | solid, gradient, bright           | solid                                        | The fill of the main button. `bright` puts dark text on a light brand color, and stops the build when the color is too dark for it. |
| `color.roles.accentAction`  | none, solid                       | none                                         | Whether there is a button in the accent color.                                                                                      |
| `color.roles.gradientEnd`   | name of a family                  | chosen from the brand                        | The far end of the `gradient` fill.                                                                                                 |

## Every color by hand

| Setting                        | Values                                 | Default                      | What it does                                                                                                              |
| ------------------------------ | -------------------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `color.brand[].name`           | lower case letters, digits and hyphens | required                     | The name of a brand color.                                                                                                |
| `color.brand[].hex`            | hex color                              | required                     | The brand color.                                                                                                          |
| `color.brand[].description`    | text                                   | a standard text              | What the description of its token says.                                                                                   |
| `color.brand[].label`          | text                                   | the name                     | The name of the brand color `ink` in the descriptions of the tokens.                                                      |
| `color.brand[].title`          | text                                   | none                         | No effect.                                                                                                                |
| `color.brand[].role`           | text                                   | none                         | No effect.                                                                                                                |
| `color.brand[].summary`        | text                                   | none                         | No effect.                                                                                                                |
| `color.official[].name`        | lower case letters, digits and hyphens | required                     | The name of a source color that is kept as a record.                                                                      |
| `color.official[].hex`         | hex color                              | required                     | The source color.                                                                                                         |
| `color.official[].description` | text                                   | a standard text              | What the description of its token says.                                                                                   |
| `color.families[].name`        | lower case letters and digits          | required                     | The name of a color family. There are 8, in this order: primary, error, visited, success, warning, accent, info, neutral. |
| `color.families[].anchor`      | hex color                              | the brand color of that name | The color that the family is made from.                                                                                   |
| `color.officialCell`           | token, hex                             | none                         | No effect.                                                                                                                |

## Type

| Setting                  | Values                                                                                              | Default               | What it does                                                                     |
| ------------------------ | --------------------------------------------------------------------------------------------------- | --------------------- | -------------------------------------------------------------------------------- |
| `type.headings.category` | serif-oldstyle, serif-transitional, serif-slab, sans-grotesque, sans-humanist, sans-geometric, mono | sans-humanist         | The kind of font of the headings. The builder takes the stock font of that kind. |
| `type.headings.family`   | name of a font of the stock                                                                         | by the category       | The font of the headings.                                                        |
| `type.body.category`     | serif-oldstyle, serif-transitional, serif-slab, sans-grotesque, sans-humanist, sans-geometric, mono | sans-humanist         | The kind of font of the body text.                                               |
| `type.body.family`       | name of a font of the stock                                                                         | by the category       | The font of the body text.                                                       |
| `type.plain.category`    | serif-oldstyle, serif-transitional, serif-slab, sans-grotesque, sans-humanist, sans-geometric, mono | mono                  | The kind of font of plain text: aligned blocks, code or not. Only `mono` fits.   |
| `type.plain.family`      | name of a font of the stock                                                                         | by the category       | The font of plain text: aligned blocks, code or not.                             |
| `type.iconStyle`         | name of an icon set of the stock                                                                    | follows the body font | How the icons are drawn.                                                         |
| `type.site`              | text or a map                                                                                       | none                  | No effect.                                                                       |
| `type.host`              | google, self                                                                                        | none                  | No effect. A library holds its own font files.                                   |

## Shape

| Setting             | Values                 | Default | What it does                                                    |
| ------------------- | ---------------------- | ------- | --------------------------------------------------------------- |
| `shape.corners`     | 0, 2, 4, 8, 12, 16, 24 | 4       | The radius of the corners, in pixels.                           |
| `shape.lines`       | fine, regular, strong  | regular | How thick borders, rules and strokes are.                       |
| `shape.containers`  | same, rounder          | same    | Whether cards and dialogs have rounder corners than controls.   |
| `shape.badges`      | pill, same             | pill    | Whether badges are fully round or have the corners of the rest. |
| `shape.elevation`   | flat, soft, layered    | soft    | The shadows under what floats above the page.                   |
| `shape.shadowColor` | ink, neutral           | neutral | The color of the shadows. `ink` needs `color.ink`.              |

## The band

| Setting                       | Values                              | Default          | What it does                                                                  |
| ----------------------------- | ----------------------------------- | ---------------- | ----------------------------------------------------------------------------- |
| `signature.band.style`        | gradient, stripes, none             | gradient         | The band of brand colors that headers and heroes show.                        |
| `signature.band.stops[]`      | hex color, `brand:<name>`, or a map | the brand colors | The colors of the band, 1 to 6.                                               |
| `signature.band.stops[].hex`  | hex color                           | required         | A color of the band, when it is written as a map.                             |
| `signature.band.stops[].name` | text                                | none             | Its name, in the descriptions of the tokens.                                  |
| `signature.band.name`         | text                                | brand band       | The name of the band, in the descriptions of the tokens.                      |
| `signature.band.description`  | text                                | none             | Words that are added to the descriptions of its colors.                       |
| `signature.band.note`         | text                                | none             | Words that are added after the names of its colors, when every color has one. |

## Words and sample values

| Setting                | Values                  | Default  | What it does                                                                                                  |
| ---------------------- | ----------------------- | -------- | ------------------------------------------------------------------------------------------------------------- |
| `brand.formalName`     | text                    | the name | The full name of the brand, in the page footer.                                                               |
| `brand.reference`      | text                    | the name | How a sentence names the brand. One that starts with `the` gives "website of the ...".                        |
| `brand.adjective`      | text                    | the name | The name as an adjective, as in "the Example fiscal year".                                                    |
| `brand.officialSite`   | true, false             | false    | Whether the site says that it is an official one.                                                             |
| `brand.footerLink`     | text                    | Terms    | The label of the legal link in the page footer.                                                               |
| `brand.site`           | host name               | none     | No effect.                                                                                                    |
| `terms.tenant`         | lower case words        | account  | Whom a service is run for. It is part of names: `department` gives a setting `department`.                    |
| `terms.identifier`     | lower case words        | site     | What the identifier at the end of a page names. It is part of a tag: `county` gives `<cf-county-identifier>`. |
| `terms.serviceName`    | text                    | Services | What the brand calls its services.                                                                            |
| `place.region`         | 2 upper case letters    | NY       | The region that address fields start with.                                                                    |
| `place.postalCode`     | 5 digits                | 10001    | The postal code that address fields start with.                                                               |
| `fiscal.startMonth`    | English name of a month | January  | The month that the fiscal year starts in.                                                                     |
| `compat.fontSizeOrder` | ascending, trailing     | none     | No effect.                                                                                                    |
