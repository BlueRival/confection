# How a version is released

Every merge into `main` is a release. Nobody sets a version or a tag by hand, and nobody publishes from a laptop.

The steps are in the release workflow that every BlueRival project shares (https://github.com/BlueRival/.github-oss). `.github/workflows/release.yml` calls
it at a fixed commit, and `.github/pipeline.json` says what is particular to this repository: the commands, the Node.js versions and where it publishes.

## The path of a change

1. Open a pull request from its own branch. Its description fills in the template: `## Change log` lists what a user would notice, one item each (a change
   with nothing for users has one entry that starts with `Internal:`), and `## Change scope` holds one line, `change_scope: revision`, `minor` or `major`.
   The check "OSS / Description" reads both and shows the version the pull request would get now.
2. Someone who may do so approves the current head commit, and it enters the release queue. A push after the approval needs a new one. An approval is an
   approving review, or the label `release`, which is also how owners and release managers approve their own work, because GitHub lets nobody review their
   own pull request.

   | Role               | Who                                                                          | May approve                                                       |
   | ------------------ | ---------------------------------------------------------------------------- | ----------------------------------------------------------------- |
   | Owner              | The admins of the organization, the team `maintainers`                       | Anything: their own work, internal work, and work from the public |
   | Release manager    | Some people, and a personal AI agent directed by an owner or release manager | Their own work and internal work, never work from the public      |
   | Internal developer | The other engineers of the organization                                      | Nothing                                                           |
   | Public developer   | Everyone else                                                                | Nothing                                                           |
   - Owners and release managers approve their own finished work without asking anyone.
   - Dependabot counts as internal work. Whoever approves it first checks that only versions change and that each pinned commit is the one of its release.
   - A pull request from the public waits for an owner. A release manager or an AI agent reviews it and comments, and never approves, labels or merges it.
   - Nobody merges past a required test that failed, was skipped or did not run. Only an owner approves an exception, case by case.
   - The tests that a merge starts are never turned off or bypassed. The one exception is a stuck release or a circular dependency that cannot be solved with
     the test on, and an owner approves that one case.

3. The queue takes one pull request at a time. It puts the branch on top of `main`, adds one commit that sets the version and writes the change log entries
   into `CHANGELOG.md` and `site/pages/overview/history.md`, waits for every required check, and merges.
4. The merge is tagged `v<version>`.
5. The tag starts the release. It checks that the version below it is on npm, builds the package again and stops unless it is byte for byte the one the
   checks tested, publishes it to npm, creates the GitHub release, and asks bluerival.com to deploy the home page.

By hand, for a pull request that should enter the queue, or for a tag that has no release yet:

```sh
gh workflow run release.yml -f pull_request=12
gh workflow run release.yml -f tag=v1.2.3
```

`-f stable=true` beside `pull_request` releases that pull request as 1.0.0, the first stable version. Only an owner decides that.

## Check where a package came from

Every release has a signed statement of the workflow and the commit that built it. For a downloaded package:

```sh
gh attestation verify confection-<version>.tgz --repo BlueRival/confection --signer-repo BlueRival/.github-oss
```

Versions up to 0.3.4 were released by a workflow of this repository. For those, leave out `--signer-repo`.

## Required checks

The rule set `main` requires "OSS / Description / Passed", "OSS / Check / Passed", "CodeQL", "Version" and "Outside checks". They cover every check, so a new
test or Node.js version needs no change of the rules. The rule sets are applied from the folder `rules` of the shared repository.

## Versions

Every version before 1.0.0 is a pre-release. On this line `major` raises the second number (0.2.0 to 0.3.0), and
`minor` and `revision` raise the third (0.2.0 to 0.2.1). No pull request leaves this line:
1.0.0 is a decision of the maintainer.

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

The summary of each release run says how long the release took, from its merge to npm, against `releaseTimeMinutes` in `.github/pipeline.json`.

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
