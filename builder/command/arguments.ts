// What a user types after `confection`, as a request that the command can carry out.
import { parseArgs } from 'node:util';
import { z } from 'zod';
import { BuilderError, messageOf } from '../pipeline/builder-error.ts';

/** The folder that a library is written to when the user names none. */
const DEFAULT_OUT = 'design-system';

/** How the command is used. */
export const USAGE = `Usage: confection build <config.json> [--out <folder>] [--name <package name>]

Builds a component library that fits your brand, as a package for your application.

  <config.json>   the file that describes the brand: its colors, fonts, corners and line thickness
  --out, -o       the folder to write the package to (default: ${DEFAULT_OUT})
  --name, -n      the name to import the package by (default: the name of the folder)
  --version, -v   prints the version of Confection
  --help, -h      prints this text`;

const requestSchema = z.discriminatedUnion('command', [
  z.object({ command: z.literal('help') }),
  z.object({ command: z.literal('version') }),
  z.object({ command: z.literal('build'), config: z.string().min(1), out: z.string().min(1), name: z.string().optional() }),
]);
export type Request = z.infer<typeof requestSchema>;

const OPTIONS = {
  out: { type: 'string', short: 'o', default: DEFAULT_OUT },
  name: { type: 'string', short: 'n' },
  version: { type: 'boolean', short: 'v', default: false },
  help: { type: 'boolean', short: 'h', default: false },
} as const;

function parse(args: readonly string[]) {
  try {
    return parseArgs({ args: [...args], options: OPTIONS, allowPositionals: true });
  } catch (error) {
    throw new BuilderError(`${messageOf(error)}\n\n${USAGE}`);
  }
}

/** The request in the words given. Words that make no request throw, with how the command is used. */
export function readArguments(args: readonly string[]): Request {
  const { values, positionals } = parse(args);
  if (values.help || args.length === 0) {
    return { command: 'help' };
  }
  if (values.version) {
    return { command: 'version' };
  }
  const [command, config, ...more] = positionals;
  const request = requestSchema.safeParse({ command, config, out: values.out, name: values.name });
  if (!request.success || more.length > 0 || command !== 'build') {
    throw new BuilderError(`Give the command build and one config file.\n\n${USAGE}`);
  }
  return request.data;
}
