// The OpenSSF Scorecard score of the repository, from the answer of the Scorecard service. The service is outside this project and fails at times.
// A failure of it must not keep the other health numbers from being recorded, so a failed request gives no score and a note that says why, and
// the score that metrics.json already holds stays (metrics.ts keeps a number that was not measured).
import { z } from 'zod';

// https://api.securityscorecards.dev/ gives the latest score of a public repository as { score, checks, ... }.
const scorecardSchema = z.object({ score: z.number().min(0).max(10) });
const bodySchema = z.string().transform((text, context) => {
  try {
    return z.json().parse(JSON.parse(text));
  } catch {
    context.addIssue({ code: 'custom', message: 'not JSON' });
    return z.NEVER;
  }
});

/** The part of the answer to a request that is read here. The answer of `fetch` has it. */
export interface Answer {
  readonly ok: boolean;
  readonly status: number;
  readonly text: () => Promise<string>;
}

/** A score, or no score with a note that says why the recorded one is kept. */
export type Scored = { readonly score: number; readonly note: null } | { readonly score: null; readonly note: string };

const kept = (why: string): Scored => ({ score: null, note: `OpenSSF Scorecard: the recorded score is kept, because ${why}.` });

/** The score that a request to the Scorecard service gives. `ask` makes the request. */
export async function scoreOf(ask: () => Promise<Answer>): Promise<Scored> {
  let answer: Answer;
  try {
    answer = await ask();
  } catch (error) {
    return kept(`the service did not answer (${error instanceof Error ? error.message : String(error)})`);
  }
  if (!answer.ok) {
    return kept(`the service answered ${String(answer.status)}`);
  }
  const body = bodySchema.pipe(scorecardSchema).safeParse(await answer.text());
  return body.success ? { score: body.data.score, note: null } : kept('the answer of the service holds no score');
}
