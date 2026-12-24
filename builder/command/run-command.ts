// The command `confection`, from the words of the user to the code that the program ends with.
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { messageOf } from '../pipeline/builder-error.ts';
import { readArguments, USAGE } from './arguments.ts';
import type { Request } from './arguments.ts';
import { buildPackage } from './build-package.ts';
import type { BuiltPackage, Places } from './build-package.ts';

const versionSchema = z.object({ version: z.string() });

// How a person names a folder of the application in a command line.
const fromApplication = (folder: string, application: string): string => {
  const relative = path.relative(application, folder);
  return path.isAbsolute(relative) || relative.startsWith('..') ? relative : `./${relative.replaceAll(path.sep, '/')}`;
};

const NO_ANGULAR = 'It has no Angular wrappers, because @angular/compiler-cli is not installed here. Build in an Angular application to get them.';

function reportOf({ name, out, prefix, angular, report }: BuiltPackage, application: string): readonly string[] {
  const folder = fromApplication(out, application);
  return [
    ...(report.length > 0 ? ['What the builder worked out from the config:', ...report.map((line) => `- ${line}`), ''] : []),
    `Built ${name} in ${folder}. Its elements start with ${prefix}-, as in <${prefix}-button>.`,
    ...(angular ? [] : [NO_ANGULAR]),
    `Add it to your application: npm install ${folder}`,
  ];
}

/** Carries out a build. A test gives its own. */
type Build = typeof buildPackage;

async function answer(request: Request, places: Places, build: Build, print: (line: string) => void): Promise<void> {
  if (request.command === 'help') {
    return print(USAGE);
  }
  if (request.command === 'version') {
    return print(versionSchema.parse(JSON.parse(fs.readFileSync(path.join(places.confection, 'package.json'), 'utf8'))).version);
  }
  print('Building. This takes about half a minute.');
  reportOf(await build(places, request), places.application).forEach((line) => print(line));
}

/** Does what the words ask, prints about it, and gives the code that the program ends with: 0, or 1 for a failure. */
export async function runCommand(
  args: readonly string[],
  places: Places,
  { print, build = buildPackage }: { readonly print: (line: string) => void; readonly build?: Build },
): Promise<number> {
  try {
    await answer(readArguments(args), places, build, print);
    return 0;
  } catch (error) {
    print(messageOf(error));
    return 1;
  }
}
