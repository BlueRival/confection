// What the command that matches a font prints: the closest fonts, the setting to put in the config, and what makes the font of the brand itself hard
// to lay out. Pure: it gives the lines and prints nothing.
import { kindOf, rankFonts } from './rank.ts';
import type { Kind, Match, MeasuredFont, Measurement } from './rank.ts';

const SHOWN = 3;
// Where text starts to look off center in a button: 0.05 em is one pixel at the common size of 16 to 20 pixels.
const OFF_CENTER = 0.05;
const DIGIT_SPREAD = 0.001;

const ARTICLES: Readonly<Record<Kind, string>> = { serif: 'a serif font', 'sans serif': 'a sans serif font', monospace: 'a monospace font' };

const matchLine = ({ family, difference, likeness }: Match, index: number): string =>
  `${index + 1}. ${family}: ${likeness}, difference ${difference.toFixed(2)}`;

const settingFor = (kind: Kind, family: string): string => {
  const role = { family };
  return JSON.stringify({ type: kind === 'monospace' ? { plain: role } : { headings: role, body: role } });
};

function adviceLines(kind: Kind, best: Match | undefined): readonly string[] {
  if (best === undefined) {
    return [`The stock has no ${kind} font.`];
  }
  const setting = `Config for ${best.family}: ${settingFor(kind, best.family)}`;
  return best.likeness === 'different' ? [`No font of the stock is close to this one. ${best.family} is the nearest.`, setting] : [setting];
}

function layoutLines({ offCenter, digitSpread }: Measurement): readonly string[] {
  const place = offCenter > 0 ? 'high' : 'low';
  return [
    ...(Math.abs(offCenter) >= OFF_CENTER
      ? [
          `The brand font itself sits ${Math.abs(offCenter).toFixed(2)} em too ${place} in its line, so its text looks off center in buttons and fields.`,
        ]
      : []),
    ...(digitSpread >= DIGIT_SPREAD ? ['The digits of the brand font have different widths, so numbers in a column do not line up.'] : []),
  ];
}

/** The report about one font file, named `name`. */
export function reportLines(name: string, brand: Measurement, stock: readonly MeasuredFont[]): readonly string[] {
  const kind = kindOf(brand);
  const matches = rankFonts(brand, stock);
  return [
    `${name} is ${ARTICLES[kind]}. The closest fonts of the stock:`,
    ...matches.slice(0, SHOWN).map(matchLine),
    ...adviceLines(kind, matches[0]),
    ...layoutLines(brand),
  ];
}
