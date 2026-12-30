// The edge of the custom components of an application: it reads their folders, checks everything that can be checked before a compile, and gives what is
// written into the source of the library. Every problem of every component is reported together.
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';
import type { BuildFailure } from 'esbuild';
import { guidanceProblems } from '../builders/describe/guidance.ts';
import { formatProblem } from '../config/problems.ts';
import { BuilderError, messageOf } from '../pipeline/builder-error.ts';
import type { JsonValue } from '../pipeline/schemas.ts';
import { styleProblems } from './check-styles.ts';
import { classesIn, sampleProblems, templateProblems } from './check-template.ts';
import type { Known } from './check-template.ts';
import { KEBAB, parseDefinition } from './definition.ts';
import type { Definition } from './definition.ts';
import { lineOf } from './problem.ts';
import type { FileProblem } from './problem.ts';
import { sheetsOf } from './source-names.ts';
import type { SourceNames } from './source-names.ts';
import { readTemplate } from './template.ts';
import type { Piece } from './template.ts';

/** The files of a component. */
const DEFINITION = 'component.json';
const TEMPLATE = 'template.html';
const HANDLERS = ['handlers.ts', 'handlers.js'];
const STYLES = 'styles.css';
const GUIDANCE = 'guidance.md';

/** The script of the handlers of a component, and the names that it exports. */
export interface Handlers {
  readonly script: string;
  readonly names: readonly string[];
}

/** A component that was read, with nothing wrong in it. */
export interface ReadComponent {
  readonly id: string;
  readonly folder: string;
  readonly definition: Definition;
  readonly pieces: readonly Piece[];
  /** The stylesheets of the library that its template needs, as paths under the source. */
  readonly sheets: readonly string[];
  /** Its handlers with everything that they import, as one script. */
  readonly handlers?: Handlers | undefined;
  readonly styles?: string | undefined;
  readonly guidance?: string | undefined;
}

/** What the components are read with: the prefix of the config, the names of the library, and the folder that the paths in messages start at. */
export interface Surroundings {
  readonly prefix: string;
  readonly names: SourceNames;
  readonly application: string;
}

/** A folder that holds a component. */
interface Folder {
  readonly id: string;
  readonly folder: string;
}

const textOf = (folder: string, file: string): string | undefined => {
  const whole = path.join(folder, file);
  return fs.existsSync(whole) ? fs.readFileSync(whole, 'utf8') : undefined;
};

/** The folders of the components under a root: those that hold one of the two files that every component has. */
function foldersIn(root: string): readonly Folder[] {
  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
    throw new BuilderError(`components: there is no folder ${root}`);
  }
  return fs
    .readdirSync(root)
    .toSorted()
    .map((id) => ({ id, folder: path.join(root, id) }))
    .filter(({ folder }) => [DEFINITION, TEMPLATE].some((file) => fs.existsSync(path.join(folder, file))));
}

/** The names that cannot be: of a wrong form, of the library, or of two folders. */
function nameProblems(folders: readonly Folder[], { prefix, names }: Surroundings): FileProblem[] {
  return folders.flatMap(({ id, folder }, index) => {
    const tag = `${prefix}-${id}`;
    const first = folders.findIndex((one) => one.id === id);
    return [
      ...(KEBAB.test(id)
        ? []
        : [{ file: folder, message: `"${id}" cannot be the name of a component: use lower case words with a hyphen between them` }]),
      ...(names.tags.has(tag) ? [{ file: folder, message: `the library has a component <${tag}> already, so take another name` }] : []),
      ...(first < index ? [{ file: folder, message: `<${tag}> is in ${folders[first]?.folder} already, so take another name` }] : []),
    ];
  });
}

function jsonOf(text: string): { readonly value?: JsonValue; readonly problem?: string } {
  try {
    return { value: JSON.parse(text) };
  } catch (error) {
    return { problem: `is not JSON: ${messageOf(error)}` };
  }
}

function readDefinition(folder: string): { readonly definition?: Definition; readonly problems: readonly FileProblem[] } {
  const file = path.join(folder, DEFINITION);
  const text = textOf(folder, DEFINITION);
  if (text === undefined) {
    return { problems: [{ file, message: 'is missing' }] };
  }
  const { value, problem } = jsonOf(text);
  if (value === undefined) {
    return { problems: [{ file, message: problem ?? 'is empty' }] };
  }
  const { definition, problems } = parseDefinition(value);
  return { ...(definition && { definition }), problems: problems.map((one) => ({ file, message: formatProblem(one) })) };
}

const isBuildFailure = <Thrown>(thrown: Thrown): thrown is Thrown & BuildFailure => thrown instanceof Error && 'errors' in thrown;

/** The script of the handlers and the names that it exports. */
async function readHandlers(folder: string): Promise<{ handlers?: Handlers; problems: readonly FileProblem[] }> {
  const file = HANDLERS.map((name) => path.join(folder, name)).find((one) => fs.existsSync(one));
  if (file === undefined) {
    return { problems: [] };
  }
  try {
    const { outputFiles, metafile } = await build({
      entryPoints: [file],
      outfile: 'handlers.js',
      bundle: true,
      format: 'esm',
      platform: 'browser',
      write: false,
      metafile: true,
      logLevel: 'silent',
    });
    const names = Object.values(metafile.outputs).flatMap((one) => one.exports);
    return { handlers: { script: outputFiles[0]?.text ?? '', names }, problems: [] };
  } catch (error) {
    const problems = isBuildFailure(error) ? error.errors : [{ text: messageOf(error), location: null }];
    return { problems: problems.map(({ text, location }) => ({ file, ...(location && { line: location.line }), message: text })) };
  }
}

const inFile =
  (file: string) =>
  <Problem extends { readonly message: string }>(problem: Problem): FileProblem & Problem => ({ ...problem, file });

const guidanceProblemsOf = (folder: string, guidance: string | undefined): readonly FileProblem[] =>
  guidance === undefined ? [] : guidanceProblems(guidance).map((message) => ({ file: path.join(folder, GUIDANCE), message }));

async function readOne(
  { id, folder }: Folder,
  { prefix, names }: Surroundings,
  tags: ReadonlySet<string>,
): Promise<{ component?: ReadComponent; problems: readonly FileProblem[] }> {
  const { definition, problems } = readDefinition(folder);
  const template = textOf(folder, TEMPLATE);
  if (definition === undefined || template === undefined) {
    return { problems: [...problems, ...(template === undefined ? [{ file: path.join(folder, TEMPLATE), message: 'is missing' }] : [])] };
  }
  const { handlers, problems: inHandlers } = await readHandlers(folder);
  const known: Known = { prefix, tags, classes: new Set(names.sheets.keys()), handlers: handlers?.names ?? [] };
  const read = readTemplate(template);
  const [styles, guidance] = [textOf(folder, STYLES), textOf(folder, GUIDANCE)];
  // When the handlers cannot be read, their names are not known, and each use of one would be a second message on the same fault.
  const inTemplate = inHandlers.length > 0 ? read.problems : templateProblems(read, definition, known);
  const classes = read.pieces.flatMap((piece) => (piece.kind === 'open' ? classesIn(piece.attributes) : []));
  return {
    component: { id, folder, definition, pieces: read.pieces, sheets: sheetsOf(classes, names, prefix), handlers, styles, guidance },
    problems: [
      ...inHandlers,
      ...inTemplate.map(inFile(path.join(folder, TEMPLATE))),
      ...styleProblems(styles ?? '').map(inFile(path.join(folder, STYLES))),
      ...guidanceProblemsOf(folder, guidance),
      ...definition.samples.flatMap(({ name, html }) =>
        sampleProblems(readTemplate(html), known).map((message) => ({
          file: path.join(folder, DEFINITION),
          message: `the sample "${name}": ${message}`,
        })),
      ),
    ],
  };
}

/** Reads the components under the root folders. Stops with every problem when there is one. */
export async function readComponents(roots: readonly string[], surroundings: Surroundings): Promise<readonly ReadComponent[]> {
  const folders = roots.flatMap(foldersIn);
  const tags = new Set([...surroundings.names.tags, ...folders.map(({ id }) => `${surroundings.prefix}-${id}`)]);
  const read = await Promise.all(folders.map((one) => readOne(one, surroundings, tags)));
  const problems = [...nameProblems(folders, surroundings), ...read.flatMap((one) => one.problems)];
  if (problems.length > 0) {
    const lines = problems.map((one) => `  ${lineOf({ ...one, file: path.relative(surroundings.application, one.file) })}`);
    throw new BuilderError(['The custom components are not valid:', ...lines].join('\n'));
  }
  return read.flatMap(({ component }) => component ?? []);
}
