// The description of a builder: one small part of a build that makes one kind of output. The core of the factory
// knows this description and the list of builders (factory/builders/index.ts), and no builder by name. Everything
// here is plain data, types, and the checks of them: nothing touches a file or a process. Each type is derived from its zod schema.
// The function members of a type are z.custom (see functionOf), and the types of their arguments and results come from the schemas here.
import { z } from 'zod';
import { poolSchema } from './worker-pool.ts';
import { functionOf } from './schemas.ts';
import { tokenRolesSchema } from './token-roles.ts';

/** The variables of the process, passed in so that a decision never reads the machine it runs on. */
export const environmentSchema = z.record(z.string(), z.string().optional()).readonly();
export type Environment = z.infer<typeof environmentSchema>;

/** What a builder reads of the config of the system. */
const builderConfigSchema = z.object({ outputs: z.record(z.string(), z.unknown()).readonly().optional() }).readonly();
export type BuilderConfig = z.infer<typeof builderConfigSchema>;

/** Whether a builder is on. A builder that is off says why, in words that go into the build's list of skipped steps. */
export const availabilitySchema = z.discriminatedUnion('on', [z.object({ on: z.literal(true) }).readonly(), z.object({ on: z.literal(false), reason: z.string() }).readonly()]);
export type Availability = z.infer<typeof availabilitySchema>;

export const ON: Availability = { on: true };

export const off = (reason: string): Availability => ({ on: false, reason });

/** The plain facts of a system that the path of a delivered file can depend on. Pass what is needed and nothing more. */
const factsSchema = z.object({ artifact: z.string() }).readonly();
export type Facts = z.infer<typeof factsSchema>;

/** A file that a builder delivers: its path inside the delivered CDN folder, and a short description for a list of files. */
export const deliverySchema = z.object({ path: z.string(), description: z.string() }).readonly();
export type Delivery = z.infer<typeof deliverySchema>;

/** Lines for the build report: a heading and the lines under it. */
export const reportSectionSchema = z.object({ heading: z.string(), lines: z.array(z.string()).readonly() }).readonly();
export type ReportSection = z.infer<typeof reportSectionSchema>;

/** What a run gives back. `section` is null when the builder has nothing to add to the report. */
export const builderResultSchema = z.object({ section: reportSectionSchema.nullable() }).readonly();
export type BuilderResult = z.infer<typeof builderResultSchema>;

/** What a builder may use when it runs. */
const builderContextSchema = z
  .object({
    /** The directory of the whole project of the system. */
    workDir: z.string(),
    /** Runs one npm script of the project in the work directory. It rejects when the script fails. */
    runScript: functionOf<(script: string) => Promise<void>>(),
    /**
     * Runs one tool of the project with node in the work directory: `script` is the name of the file in tools/ without `.mjs`. It rejects when
     * the tool fails, with the end of what it wrote, and when it has no end after the hung limit (hung.ts), with the tool ended.
     */
    runTool: functionOf<(script: string) => Promise<void>>(),
    /** Writes one line to the log of the build. */
    log: functionOf<(line: string) => void>(),
    environment: environmentSchema,
    /** The pool of workers of the process: a place that starts tools side by side takes its width from it (factory/pipeline/worker-pool.ts). */
    pool: poolSchema,
    /** The time of the build: the one time that every date in what the build makes comes from. */
    now: z.date(),
    /** The token of the template that fills each role the factory needs, read once from the template's `.factory/token-roles.json` (pipeline/token-roles.ts). The work directory holds no copy. */
    tokenRoles: tokenRolesSchema,
  })
  .readonly();
export type BuilderContext = z.infer<typeof builderContextSchema>;

export const outputBuilderSchema = z
  .object({
    /** One word, in lower case. Other builders name it in `needs`, and the data of the system says whether it is on by this name. */
    name: z.string(),
    /** How the build's list of skipped steps names this builder, for example `npm run test:fast`. */
    step: z.string(),
    /** The names of the builders that must have run before this one. */
    needs: z.array(z.string()).readonly(),
    /** The reason this builder is skipped when a builder it needs is skipped. Without it the reason names that builder. */
    whenNeedSkipped: z.string().optional(),
    enabled: functionOf<(config: BuilderConfig, environment: Environment) => Availability>(),
    /** The files this builder will deliver, known without running it. */
    delivers: functionOf<(facts: Facts) => readonly Delivery[]>(),
    run: functionOf<(context: BuilderContext) => Promise<BuilderResult>>(),
  })
  .readonly();
export type OutputBuilder = z.infer<typeof outputBuilderSchema>;

const problemsOf = (error: z.ZodError): string => error.issues.map((issue) => (issue.path.length === 0 ? issue.message : `${issue.path.map(String).join('.')}: ${issue.message}`)).join('; ');

const nameSchema = z.looseObject({ name: z.string() });

// A builder is named by its name, and a value that has none by its place in the list, counted from 1.
const nameOfBuilder = (value: unknown, index: number): string => {
  const named = nameSchema.safeParse(value);
  return named.success ? `builder ${named.data.name}` : `the builder at position ${index + 1}`;
};

/**
 * The builders of a list that comes from modules, each checked to be a builder. The first value that is not one is refused with an error that names the
 * builder, or its place in the list when it has no name, and every member that is wrong. The values that come back are new objects.
 */
export function parseBuilders(builders: readonly unknown[]): readonly OutputBuilder[] {
  return builders.map((value, index) => {
    const parsed = outputBuilderSchema.safeParse(value);
    if (parsed.success) return parsed.data;
    throw new Error(`${nameOfBuilder(value, index)} is wrong: ${problemsOf(parsed.error)}`);
  });
}

/** What the builder called `builder` gave back, checked to be a result. A value that is not one is refused with an error that names the builder and what is wrong. */
export function parseResult(builder: string, value: unknown): BuilderResult {
  const parsed = builderResultSchema.safeParse(value);
  if (parsed.success) return parsed.data;
  throw new Error(`builder ${builder} gave a wrong result: ${problemsOf(parsed.error)}`);
}
