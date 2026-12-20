// Checks the calls between the workflows of a repository: a job that calls another workflow
// (uses: ./.github/workflows/<file>) must grant every permission the jobs of that workflow ask
// for. GitHub refuses to start a run that breaks this, with "startup_failure". It reads only
// the layout the workflows here use: two spaces a level, and a permission on a line of its own.

type Permissions = Readonly<Record<string, string>>;

interface Job {
  readonly name: string;
  readonly permissions: Permissions | undefined;
  readonly calls: string | undefined;
}

interface Workflow {
  readonly file: string;
  readonly permissions: Permissions | undefined;
  readonly jobs: readonly Job[];
}

const LEVELS: Readonly<Record<string, number>> = { none: 0, read: 1, write: 2 };
const JOB = /^ {2}([\w-]+):\s*$/u;
const CALL = /^ {4}uses: \.\/\.github\/workflows\/(\S+)\s*$/u;

/** The permissions block that starts at line `at`, whose keys are indented by `indent`. */
function readPermissions(lines: readonly string[], at: number, indent: string): Permissions {
  const inline = /^\s*permissions:\s*(\S.*)?$/u.exec(lines[at] ?? '')?.[1];
  if (inline !== undefined) {
    return {};
  }
  const entry = new RegExp(`^${indent}([\\w-]+): (read|write|none)\\b`, 'u');
  const found: Record<string, string> = {};
  for (let line = at + 1; line < lines.length; line += 1) {
    const match = entry.exec(lines[line] ?? '');
    if (match === null) {
      break;
    }
    found[match[1] ?? ''] = match[2] ?? 'none';
  }
  return found;
}

function readJobs(lines: readonly string[], from: number): Job[] {
  const jobs: { name: string; permissions: Permissions | undefined; calls: string | undefined }[] = [];
  for (let line = from; line < lines.length; line += 1) {
    const text = lines[line] ?? '';
    const name = JOB.exec(text)?.[1];
    const current = jobs.at(-1);
    if (name !== undefined) {
      jobs.push({ name, permissions: undefined, calls: undefined });
    } else if (current !== undefined && text.startsWith('    permissions:')) {
      current.permissions = readPermissions(lines, line, ' {6}');
    } else if (current !== undefined) {
      current.calls = CALL.exec(text)?.[1] ?? current.calls;
    }
  }
  return jobs;
}

function readWorkflow(file: string, text: string): Workflow {
  const lines = text.split('\n');
  const top = lines.findIndex((line) => line.startsWith('permissions:'));
  const jobs = lines.findIndex((line) => line.startsWith('jobs:'));
  return {
    file,
    permissions: top < 0 ? undefined : readPermissions(lines, top, ' {2}'),
    jobs: jobs < 0 ? [] : readJobs(lines, jobs + 1),
  };
}

function gaps(granted: Permissions, asked: Permissions): string[] {
  return Object.entries(asked)
    .filter(([scope, level]) => (LEVELS[level] ?? 0) > (LEVELS[granted[scope] ?? 'none'] ?? 0))
    .map(([scope, level]) => `${scope}: ${level}`);
}

/** The lines of `missingPermissions` for one calling job, named by `caller`, that grants `granted`. */
function callGaps(caller: string, granted: Permissions, called: Workflow): string[] {
  return called.jobs.flatMap((calledJob) =>
    gaps(granted, calledJob.permissions ?? called.permissions ?? {}).map(
      (gap) => `${caller}, does not grant ${gap}, which ${called.file}, job ${calledJob.name}, asks for`,
    ),
  );
}

/** Every permission a calling job does not grant and a called job asks for, one line each. */
export function missingPermissions(texts: Readonly<Record<string, string>>): string[] {
  const workflows = new Map(Object.entries(texts).map(([file, text]) => [file, readWorkflow(file, text)]));
  return [...workflows].flatMap(([file, workflow]) =>
    workflow.jobs.flatMap((job) => {
      const called = workflows.get(job.calls ?? '');
      return called === undefined ? [] : callGaps(`${file}, job ${job.name}`, job.permissions ?? workflow.permissions ?? {}, called);
    }),
  );
}
