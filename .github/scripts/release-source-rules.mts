// The rule of where a release may come from: only the merge commit of a pull request into
// main, or into main_v<major> for an older major line, that the branch holds. The tag rule set
// lets only the release bot make a tag; this rule holds even if a tag gets past it. GitHub is
// asked through `api`, which the caller gives, so every case is tested with a mock of it.

import { z } from 'zod';
import { commitIdSchema } from './commit-id.mts';
import { parseWith, type Unchecked } from './parse.mts';

/** Asks the GitHub API for a path, such as repos/owner/name/branches/main. Undefined when GitHub has nothing there. */
export type Api = (address: string) => Unchecked;

/** Whether the tag is released, and the line that says why. */
export interface ReleaseSource {
  readonly released: boolean;
  readonly line: string;
}

const MAX_TEXT = 1000;
const MAX_PULLS = 100;

const tagSchema = z
  .string()
  .max(MAX_TEXT)
  .regex(/^v(\d+)\.\d+\.\d+$/u, 'not a version tag');
const commitSchema = z.object({ sha: commitIdSchema });
const pullsSchema = z
  .array(z.object({ number: z.int(), merge_commit_sha: z.string().max(MAX_TEXT).nullable(), base: z.object({ ref: z.string().max(MAX_TEXT) }) }))
  .max(MAX_PULLS);
const compareSchema = z.object({ status: z.string().max(MAX_TEXT) });

// The number of the pull request into the branch whose merge commit `sha` is, if the branch holds it.
function mergedInto(base: string, sha: string, ask: (address: string) => Unchecked): number | undefined {
  if (ask(`branches/${base}`) === undefined) {
    return undefined;
  }
  const pulls = parseWith(pullsSchema, ask(`commits/${sha}/pulls`) ?? [], 'The pull requests of the commit are not valid');
  const pull = pulls.find((one) => one.merge_commit_sha === sha && one.base.ref === base);
  if (pull === undefined) {
    return undefined;
  }
  const compared = ask(`compare/${base}...${sha}`);
  if (compared === undefined) {
    return undefined;
  }
  const { status } = parseWith(compareSchema, compared, 'The comparison with the branch is not valid');
  return status === 'behind' || status === 'identical' ? pull.number : undefined;
}

/** Whether `tag` of the repository `repo` (owner/name) may be released. */
export function releaseSource(tag: string, repo: string, api: Api): ReleaseSource {
  const major = parseWith(tagSchema, tag, 'The tag is not valid').replace(/^v(\d+)\..*$/u, '$1');
  const ask = (address: string): Unchecked => api(`repos/${repo}/${address}`);
  // One file per page: every page holds the commit itself, and the whole file list of a large commit is more than gh's output may be.
  const commit = ask(`commits/tags/${tag}?per_page=1`);
  const sha = commit === undefined ? 'unknown' : parseWith(commitSchema, commit, 'The commit of the tag is not valid').sha;
  for (const base of commit === undefined ? [] : ['main', `main_v${major}`]) {
    const pull = mergedInto(base, sha, ask);
    if (pull !== undefined) {
      return { released: true, line: `${tag} is the merge commit of pull request #${pull} into ${base}.` };
    }
  }
  return { released: false, line: `${tag} (${sha}) is not the merge commit of a pull request into main or main_v${major}. Nothing is released.` };
}
