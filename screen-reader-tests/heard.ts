// What the container writes about a page: the samples it read, what Orca said in each, and the parts that the browser gave Orca to say.
import { z } from 'zod';

const partSchema = z
  .object({
    role: z.string(),
    name: z.string(),
    value: z.string(),
    inside: z.array(z.string()).readonly(),
    checked: z.string(),
    selected: z.string(),
    invalid: z.string(),
  })
  .readonly();
/** One part of a sample that has a name, as the browser gives it to a screen reader. `inside` is the roles of the parts around it, the outermost first. */
export type Part = z.infer<typeof partSchema>;

const readingSchema = z.object({ index: z.number().int(), speech: z.string(), parts: z.array(partSchema).readonly() }).readonly();
/** A page that Orca read from its start to its end. */
export const readPageSchema = z
  .object({ count: z.number().int(), errors: z.array(z.string()).readonly(), samples: z.array(readingSchema).readonly() })
  .readonly();

/** A page that was used with the keyboard: what Orca said after each key, for each walk. */
export const walkedPageSchema = z
  .array(z.object({ index: z.number().int(), said: z.array(z.string()).readonly(), errors: z.array(z.string()).readonly() }).readonly())
  .readonly();

/** One sample of the sheet, and what Orca said in it. */
export interface Reading {
  readonly element: string;
  readonly sample: string;
  readonly speech: string;
  readonly parts: readonly Part[];
}
