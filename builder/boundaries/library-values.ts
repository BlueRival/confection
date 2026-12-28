// The boundary between the builder and the components: the values of a config that components read when they are compiled. The builder writes them as
// src/generated/values.ts; every component that needs one imports it from there.
import { z } from 'zod';

export const libraryValuesSchema = z
  .object({
    brand: z
      .object({
        name: z.string(),
        formalName: z.string(),
        adjective: z.string(),
        officialSite: z.boolean(),
        // What an official site is, after the words "An official": "Example website", or "website of the Example Office".
        officialWebsite: z.string(),
        serviceName: z.string(),
      })
      .readonly(),
    // The theme of a page that names none.
    theme: z.object({ default: z.enum(['light', 'dark']) }).readonly(),
    // The brand band: the number of its colors. 0 means the brand has no band.
    band: z.object({ count: z.number().int().min(0) }).readonly(),
    // The names of the color families that the tokens of the sequential scales are named after.
    scales: z.object({ info: z.string().min(1) }).readonly(),
    // How dates, times and numbers are written, in the text of the attribute data-formats: "uk; time: 24h".
    formats: z.string(),
  })
  .readonly();

export type LibraryValues = z.infer<typeof libraryValuesSchema>;
