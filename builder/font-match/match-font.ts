// Finds the font of the stock that looks most like the font of a brand. Usage: npm run -s match:font -- <font file>. Give the regular weight of the
// font, as TTF, OTF, WOFF or WOFF2. The file is read on this machine and goes nowhere else.
import fs from 'node:fs';
import path from 'node:path';
import { facesFileSchema } from '../lib/font-faces.ts';
import { BuilderError, messageOf } from '../pipeline/builder-error.ts';
import { measureFonts } from './measure-fonts.ts';
import type { FontSource } from './measure-fonts.ts';
import type { Measurement } from './rank.ts';
import { reportLines } from './report.ts';

const STOCK_FONTS = path.resolve(import.meta.dirname, '..', 'stock', 'fonts');

// The upright Latin file of a family that holds the weight 400, alone or as the start of a range.
function regularOf(folder: string): FontSource {
  const { family, faces } = facesFileSchema.parse(JSON.parse(fs.readFileSync(path.join(folder, 'faces.json'), 'utf8')));
  const regular = faces.find(({ style, subset, weight }) => style === 'normal' && subset === 'latin' && Number(weight.split(' ')[0]) <= 400);
  if (regular === undefined) {
    throw new BuilderError(`The font family "${family}" of the stock has no regular Latin face`);
  }
  return { name: family, bytes: fs.readFileSync(path.join(folder, regular.file)) };
}

/** The font files of the stock, one for each family, in the order of their folders. */
export const stockFonts = (): readonly FontSource[] =>
  fs
    .readdirSync(STOCK_FONTS)
    .toSorted()
    .map((folder) => regularOf(path.join(STOCK_FONTS, folder)));

/** Takes the measurements of the fonts it is given, in their order. */
type Measure = (fonts: readonly FontSource[]) => Promise<readonly Measurement[]>;

/** The report about the font in `file`. */
export async function matchFont(file: string | undefined, measure: Measure): Promise<readonly string[]> {
  if (file === undefined || !fs.existsSync(file)) {
    throw new BuilderError('Give the path of a font file: npm run -s match:font -- <font file>');
  }
  const name = path.basename(file);
  const stock = stockFonts();
  const [brand, ...rest] = await measure([{ name, bytes: fs.readFileSync(file) }, ...stock]);
  if (brand === undefined) {
    throw new BuilderError(`${name} was not measured`);
  }
  return reportLines(
    name,
    brand,
    stock.flatMap(({ name: family }, index) => rest.slice(index, index + 1).map((measurement) => ({ family, measurement }))),
  );
}

/** Prints the report about the font in `file`, or the reason there is none, and gives the code that the program ends with: 0, or 1 for a failure. */
export async function runMatch(file: string | undefined, measure: Measure, print: (line: string) => void): Promise<number> {
  try {
    (await matchFont(file, measure)).forEach((line) => print(line));
    return 0;
  } catch (error) {
    print(messageOf(error));
    return 1;
  }
}

if (import.meta.main) {
  process.exitCode = await runMatch(process.argv[2], measureFonts, console.log);
}
