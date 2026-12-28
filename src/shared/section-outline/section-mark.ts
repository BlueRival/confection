// The number of a section as it is written: 3, C or III.

/** How a section is numbered. */
export type Numbering = 'numbers' | 'letters' | 'roman' | 'none';

const LETTERS = 26;
const FIRST_LETTER = 65;
const ROMAN: readonly (readonly [number, string])[] = [
  [1000, 'M'],
  [900, 'CM'],
  [500, 'D'],
  [400, 'CD'],
  [100, 'C'],
  [90, 'XC'],
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
];

// After Z comes AA, as in the columns of a spreadsheet.
function lettersOf(count: number): string {
  let letters = '';
  for (let left = count; left > 0; left = Math.floor((left - 1) / LETTERS)) {
    letters = String.fromCodePoint(FIRST_LETTER + ((left - 1) % LETTERS)) + letters;
  }
  return letters;
}

function romanOf(count: number): string {
  let roman = '';
  let left = count;
  for (const [size, sign] of ROMAN) {
    roman += sign.repeat(Math.floor(left / size));
    left %= size;
  }
  return roman;
}

/** The number in its style. Letters and roman numerals have no zero, so a number below one is written in digits. */
export function markOf(count: number, numbering: Numbering): string {
  if (numbering === 'letters' && count > 0) {
    return lettersOf(count);
  }
  return numbering === 'roman' && count > 0 ? romanOf(count) : String(count);
}
