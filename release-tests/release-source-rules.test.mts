import assert from 'node:assert/strict';
import { describe, it } from 'vitest';
import type { Unchecked } from '../.github/scripts/parse.mts';
import { releaseSource } from '../.github/scripts/release-source-rules.mts';

const REPO = 'owner/name';
const MERGE = 'a'.repeat(40);
const HEAD = 'b'.repeat(40);

interface Pull {
  readonly number: number;
  readonly merge_commit_sha: string | null;
  readonly base: { readonly ref: string };
}

interface World {
  readonly tagged: string;
  readonly branches: readonly string[];
  readonly pulls: readonly Pull[];
  // The status of the compare call of each branch with the tagged commit.
  readonly status: Readonly<Record<string, string>>;
}

// A mock of the GitHub API that gh would call: the answer to each path, or undefined where gh fails.
const mockApi =
  (world: World) =>
  (address: string): Unchecked => {
    const answers: Readonly<Record<string, Unchecked>> = {
      // One file per page: the commit's own data is on every page, and its file list can be larger than gh's output may be.
      [`repos/${REPO}/commits/tags/v0.3.1?per_page=1`]: { sha: world.tagged },
      [`repos/${REPO}/commits/tags/v2.0.4?per_page=1`]: { sha: world.tagged },
      [`repos/${REPO}/commits/${world.tagged}/pulls`]: world.pulls,
      ...Object.fromEntries(world.branches.map((branch) => [`repos/${REPO}/branches/${branch}`, { name: branch }])),
      ...Object.fromEntries(
        Object.entries(world.status).map(([branch, status]) => [`repos/${REPO}/compare/${branch}...${world.tagged}`, { status }]),
      ),
    };
    return answers[address];
  };

const mergedInto = (base: string): Pull => ({ number: 12, merge_commit_sha: MERGE, base: { ref: base } });

describe('releaseSource', () => {
  it('releases the merge commit of a pull request into main', () => {
    const world = { tagged: MERGE, branches: ['main'], pulls: [mergedInto('main')], status: { main: 'behind' } };
    assert.deepEqual(releaseSource('v0.3.1', REPO, mockApi(world)), {
      released: true,
      line: 'v0.3.1 is the merge commit of pull request #12 into main.',
    });
  });

  it('releases a merge commit with a SHA-256 id, as this repository makes them', () => {
    const merge = 'c'.repeat(64);
    const pull = { number: 12, merge_commit_sha: merge, base: { ref: 'main' } };
    const world = { tagged: merge, branches: ['main'], pulls: [pull], status: { main: 'behind' } };
    assert.equal(releaseSource('v0.3.1', REPO, mockApi(world)).released, true);
  });

  it('releases the merge commit at the tip of main', () => {
    const world = { tagged: MERGE, branches: ['main'], pulls: [mergedInto('main')], status: { main: 'identical' } };
    assert.equal(releaseSource('v0.3.1', REPO, mockApi(world)).released, true);
  });

  it('does not release the head commit of a merged pull request, though main holds it', () => {
    const world = { tagged: HEAD, branches: ['main'], pulls: [mergedInto('main')], status: { main: 'behind' } };
    assert.deepEqual(releaseSource('v0.3.1', REPO, mockApi(world)), {
      released: false,
      line: `v0.3.1 (${HEAD}) is not the merge commit of a pull request into main or main_v0. Nothing is released.`,
    });
  });

  it('does not release a commit of a branch that main does not hold', () => {
    for (const status of ['ahead', 'diverged']) {
      const world = { tagged: MERGE, branches: ['main'], pulls: [mergedInto('main')], status: { main: status } };
      assert.equal(releaseSource('v0.3.1', REPO, mockApi(world)).released, false, status);
    }
  });

  it('does not release the merge commit of a pull request into another branch', () => {
    const world = { tagged: MERGE, branches: ['main', 'other'], pulls: [mergedInto('other')], status: { main: 'behind', other: 'behind' } };
    assert.equal(releaseSource('v0.3.1', REPO, mockApi(world)).released, false);
  });

  it('releases the merge commit of a pull request into the line branch of the major of the tag', () => {
    const world = { tagged: MERGE, branches: ['main', 'main_v2'], pulls: [mergedInto('main_v2')], status: { main_v2: 'behind' } };
    assert.deepEqual(releaseSource('v2.0.4', REPO, mockApi(world)), {
      released: true,
      line: 'v2.0.4 is the merge commit of pull request #12 into main_v2.',
    });
  });

  it('does not release the merge commit into the line branch of another major', () => {
    const world = { tagged: MERGE, branches: ['main', 'main_v2'], pulls: [mergedInto('main_v2')], status: { main_v2: 'behind' } };
    assert.equal(releaseSource('v0.3.1', REPO, mockApi(world)).released, false);
  });

  it('releases nothing when GitHub does not know the tag, or the branch, or an answer is not what GitHub sends', () => {
    const world = { tagged: MERGE, branches: ['main'], pulls: [mergedInto('main')], status: { main: 'behind' } };
    assert.equal(releaseSource('v9.9.9', REPO, mockApi(world)).released, false);
    assert.equal(releaseSource('v0.3.1', REPO, mockApi({ ...world, branches: [] })).released, false);
    for (const unknown of ['/pulls', '/compare/']) {
      const api = mockApi(world);
      assert.equal(releaseSource('v0.3.1', REPO, (address) => (address.includes(unknown) ? undefined : api(address))).released, false, unknown);
    }
    assert.throws(() => releaseSource('v0.3.1', REPO, () => ({ sha: 42 })), /not valid/u);
  });

  it('releases nothing for a tag that is not a version', () => {
    assert.throws(() => releaseSource('latest', REPO, () => undefined), /not a version tag/u);
  });
});
