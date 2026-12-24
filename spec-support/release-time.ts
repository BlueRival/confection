// The release time: from the merge commit of a release to the time npm gives for its version.
// The merge commit is what the release queue makes when it merges, so its committer date is
// the time of the merge. npm lists the time of each version (`npm view <package> time`), next
// to the times the package was created and last changed.

const VERSION = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/u;

export interface ReleaseTimes {
  readonly version: string;
  /** The committer date of the merge commit, as git writes it, with or without an offset. */
  readonly mergedAt: string;
  /** What `npm view <package> time --json` gives. */
  readonly times: Readonly<Record<string, string>>;
}

/** The seconds from the merge to npm, or null when npm does not list the version. */
export function releaseSeconds(release: ReleaseTimes): number | null {
  const { version, mergedAt, times } = release;
  const published = VERSION.test(version) ? times[version] : undefined;
  if (published === undefined) {
    return null;
  }
  const seconds = (Date.parse(published) - Date.parse(mergedAt)) / 1000;
  if (seconds < 0) {
    throw new Error(`npm gives ${published} for ${version}, before the merge at ${mergedAt}`);
  }
  return seconds;
}
