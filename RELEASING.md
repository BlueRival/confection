# How a version is released

Every merge into `main` is a release. Nobody sets a version or a tag by hand, and nobody publishes from a laptop.

## The path of a change

1. Open a pull request from its own branch. Its description fills in the template: `## Change log` lists what a user would notice, one item each (a change
   with nothing for users has one entry that starts with `Internal:`), and `## Change scope` holds one line, `change_scope: revision`, `minor` or `major`.
   The checks "Change scope" and "Change log" read both and show the version the pull request would get now.
2. An admin of the repository approves the current head commit. For a pull request an admin opened, which GitHub does not let its author approve, the admin
   adds the label `release` (`release-label.yml` passes it on to the queue). A push after the approval needs a new approval. A `major` change needs the
   maintainer's own approval.
3. The release queue (`release-queue.yml`) takes one pull request at a time. It puts the branch on top of `main`, adds one commit that sets the version and
   writes the change log entries into `CHANGELOG.md` and `site/pages/overview/history.md`, waits for every required check, and merges.
   A check that failed before the queue took the pull request is run again once.
4. `main.yml` tags the merge `v<version>`.
5. `release.yml` runs every test on the tag, checks that the version below it is on npm, publishes the package to npm with its build provenance, creates
   the GitHub release with the change log entries, and asks bluerival.com to deploy the home page.

## Required checks

The rule set `main` requires every check of a pull request that can fail. Two are left out: "Test time" only warns, and "Socket Security: Project Report"
is a report. When a pull request renames, adds or removes a job, an admin changes the list of the rule set with it.

## Versions

Every version before 1.0.0 is a pre-release, and its GitHub release is marked as one. On this line `major` raises the second number (0.2.0 to 0.3.0), and
`minor` and `revision` raise the third (0.2.0 to 0.2.1). Leaving this line for 1.0.0 is a change to the version rule in
`.github/scripts/release-rules.mts`, made only by the maintainer.

The `confection` versions on npm up to 0.1.1 are an unrelated tool from 2012. `package.json` starts at 0.1.1, so the first release is 0.2.0: its pull
request has `change_scope: major`.

## Once, before the first release

1. In the settings of the package on npmjs.com, under "Trusted Publisher", add GitHub Actions with the organization `BlueRival`, the repository
   `confection` and the workflow file `release.yml`.
2. Under "Publishing access", choose "Require two-factor authentication and disallow tokens".
3. The rule set of `main` requires the check "Version", which only the release queue sets.
4. The release bot is installed on the repository, with the Actions variable `RELEASE_BOT_CLIENT_ID` and the secret `RELEASE_BOT_PRIVATE_KEY`, and it can
   bypass the rule set "main review".
5. The rule set "release tags" blocks creating, moving and deleting `v*` tags, and only the release bot may bypass it. `release.yml` also stops unless
   the tagged commit is the merge commit of a pull request into `main`, or into `main_v<major>` for an older major line.

## The first release

`released: true` in `site/project.yaml` makes the home page show the releases of `site/pages/overview/history.md`. It is set in the pull request of the first release, so the page and the package change together.

The summary of each release run says how long the release took, from its merge to npm, against the limit in `.github/release-time.json`. The limit
starts at 20 minutes, a guess. When the summary says the limit can come down, lower it to that number in a pull request.

## A release that does not start

A tag runs `release.yml` as the tagged commit has it, and a re-run of that run uses the same file. When that file cannot start (GitHub shows
`startup_failure`), the version can never be published, and every later release stops at the check that the version below it is on npm. Then:

1. Fix `release.yml` in a pull request. Its merge makes no release yet.
2. An admin adds the role "Repository admin" to the bypass list of the rule set "release tags", deletes the tag, and removes the role from the list again.
3. The next merge releases the next version, with every change of the deleted one. The deleted version keeps its entry in `CHANGELOG.md` and the history
   page, and never reaches npm.

The same holds for a release that starts and then stops on a fault of its own workflow or scripts. 0.2.0 went this way, because its
`release.yml` could not start, and so did 0.2.1, because a script took only SHA-1 commit ids. 0.2.2 is the first version on npm.

## A fault in a published version

It is fixed in a new version. `npm deprecate confection@<version> "<what is wrong, and the version to use>"` warns everybody who installs the old one.
