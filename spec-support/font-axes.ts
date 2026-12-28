// The variation axes of a WOFF2 font file, for the tests of the font stock.
import fs from 'node:fs';
import zlib from 'node:zlib';

const HEADER_BYTES = 48;
const OWN_TAG = 63;
/** The numbers that WOFF2 gives to the tables fvar, glyf and loca. */
const FVAR = 47;
const GLYPH_TABLES = new Set([10, 11]);

/** Reads a number of 7 bits a byte, and says where the next one starts. */
function numberAt(bytes: Buffer, start: number): { value: number; next: number } {
  let value = 0;
  let next = start;
  let byte = 0;
  do {
    byte = bytes.readUInt8(next);
    value = value * 128 + (byte % 128);
    next += 1;
  } while (byte >= 128);
  return { value, next };
}

/** One table of the directory: its number, its length in the packed data, and where the next entry starts. */
function tableAt(bytes: Buffer, start: number): { table: number; length: number; next: number } {
  const flags = bytes.readUInt8(start);
  const table = flags % 64;
  const version = Math.floor(flags / 64);
  const full = numberAt(bytes, start + (table === OWN_TAG ? 5 : 1));
  const changed = GLYPH_TABLES.has(table) ? version === 0 : version !== 0;
  const packed = changed ? numberAt(bytes, full.next) : full;
  return { table, length: packed.value, next: packed.next };
}

/** The names of the variation axes of a font file, such as wght (weight) and opsz (optical size). Nothing for a font without axes. */
export function axesOfFont(file: string): string[] {
  const bytes = fs.readFileSync(file);
  let entry = { table: -1, length: 0, next: HEADER_BYTES };
  let offset = 0;
  let start = -1;
  for (let index = 0; index < bytes.readUInt16BE(12); index += 1) {
    entry = tableAt(bytes, entry.next);
    start = entry.table === FVAR ? offset : start;
    offset += entry.length;
  }
  if (start === -1) {
    return [];
  }
  const fvar = zlib.brotliDecompressSync(bytes.subarray(entry.next, entry.next + bytes.readUInt32BE(20))).subarray(start);
  const first = fvar.readUInt16BE(4);
  const size = fvar.readUInt16BE(10);
  return Array.from({ length: fvar.readUInt16BE(8) }, (_, index) => fvar.toString('latin1', first + index * size, first + index * size + 4));
}
