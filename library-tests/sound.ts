// A sound for the tests, answered as a server answers it. WebKit on Linux now and then never loads a sound whose file stands in the address itself
// (data:), in a player of the library and in a bare audio element alike: 10 of 500 loads stood still, against 0 of 500 of the same sound from a
// server (issue 507). So no test gives a browser a sound in its address.
import type { Page } from 'playwright';
import { melody } from '../src/shared/sample-melody.ts';

const ADDRESS = 'https://sounds.test/melody.wav';
const RANGE = /^bytes=(\d+)-(\d*)$/u;

/** What a page gets for a request. */
export interface Answer {
  readonly status: number;
  readonly contentType: string;
  readonly headers: Readonly<Record<string, string>>;
  readonly body: Buffer;
}

/** The answer to a request for a file, whole or the part that the request names. A browser only goes to a time in a file that it can ask for in parts. */
export function answerOf(body: Buffer, range: string | undefined): Answer {
  const headers = { 'accept-ranges': 'bytes' };
  const [, first, last] = RANGE.exec(range ?? '') ?? [];
  if (first === undefined) {
    return { status: 200, contentType: 'audio/wav', headers, body };
  }
  const from = Number(first);
  const to = Math.min(last ? Number(last) : body.length - 1, body.length - 1);
  return {
    status: 206,
    contentType: 'audio/wav',
    headers: { ...headers, 'content-range': `bytes ${String(from)}-${String(to)}/${String(body.length)}` },
    body: body.subarray(from, to + 1),
  };
}

/** Has a page answer one address with a sound of these notes, in hertz, and gives the address. */
export async function serveMelody(page: Page, notes: readonly number[]): Promise<string> {
  const inAddress = melody(notes);
  const body = Buffer.from(inAddress.slice(inAddress.indexOf(',') + 1), 'base64');
  await page.route(ADDRESS, (route) => route.fulfill(answerOf(body, route.request().headers()['range'])));
  return ADDRESS;
}
