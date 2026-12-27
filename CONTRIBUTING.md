# Contributing

Thank you for helping. This page says how to build and test Confection and how a change gets merged and released.

## Before you start

- Open an issue first, or take an open one, and say on it that you work on it. Every change has an issue, and one pull request closes one issue.
- A vulnerability is never reported in a public issue. See [SECURITY.md](SECURITY.md).
- Read [AGENTS.md](AGENTS.md): it holds the rules of the library. The main one: a component takes its font, colors, corners and lines from tokens, so
  that any brand fits through the global config alone.

## Build and test

Use the Node.js version in `.nvmrc` (`nvm use`), then:

```sh
npm ci
npm run install:angular-tools
npx playwright install chromium firefox webkit
npm run build:all
npm test
```

The tests open the library in three browser engines: Chromium (Chrome and Edge), Firefox, and WebKit (Safari). Playwright downloads them once.

The library is written to `dist/`, in the default brand.

`npm run test:trial` packs Confection, installs the package into each application of `trial-apps/`, and uses each one in all three. Each application also builds
and runs the example of the project page (`site/pages/overview/public`) as the page shows it.
npm stays offline in that test, so the packages of the four applications must be in the npm cache. To fill it the first time, run
`npm_config_offline=false npm run test:trial`.

GitHub runs all of this on every pull request, spread over several machines, together with the type check and the coverage. The framework tests of each
engine, the library tests and the trial applications take the build of one machine (`test/real/built-tests.sh`), so nothing is built twice.
`spec-support/pull-request-tests.test.ts` fails when a test of `npm test` is on no machine. `.github/pipeline.json` lists the commands, and the shared
release workflow of BlueRival (https://github.com/BlueRival/.github-oss) runs them.

`npm run -s test:screen-reader:report` builds the library and has Orca, the screen reader of Linux, read every sample aloud in Docker containers. It takes
minutes, so it is not part of `npm test`; run it on demand or on a schedule. It prints a short report and writes it to `.screen-reader/reports/`, and it
ends with a failure status when a test fails.

`npm run -s check` type checks the builder and the tests, and fails on any comment that switches a lint rule or the type check off: fix the code
it would hide. `npm test` builds and runs every test, in Chromium, Firefox and WebKit, and stays under 3 minutes. A fault in one engine is a fault of
the library.

`library-tests/misuse.ts` holds wrong uses of the library's types. Each line that ends with `// does not compile: <why>` must be refused by the
compiler, and no other line in it; `library-tests/types.test.ts` checks that. A setting, value or event that the types should refuse gets a line there.

The website shows the library of five brands in full, from `site/pages/demo-library`. After a change to `src` or to the component browser, run
`npm run -s build:all` and then `npm run -s build:site-demo`, and commit what it writes. `library-tests/demo-libraries.test.ts` fails when a demo was
built from an older library.

New code comes with its tests, written first. A test that passes only some of the time is a bug.

`metrics.json` holds the health numbers of the project: the coverage, the open vulnerabilities, the OpenSSF Scorecard score and the
time of the latest release. Coverage stays at 90 percent or more for lines, functions, statements and branches; above that it may rise and fall. The
vulnerabilities and the score only hold or improve. `npm test` measures the coverage. After it, `npm run -s metrics:write` records the numbers and
fails when one is worse than it may be; the check of a pull request does the same without writing. In `.github/pipeline.json`, `testTimeMinutes` is the limit of all checks
of a pull request and `releaseTimeMinutes` the limit of a release, from its merge to npm. A run that takes longer gets a warning.

## Open a pull request

1. Work on a branch of its own, made from `main`.
2. Fill in the pull request template:
   - `## What changes` and `## Checked`: what the change does, and how you checked it.
   - `## Change log`: what a user of the library would notice, one item each. A change with nothing for users has one entry that starts with
     `Internal:`.
   - `## Change scope`: one line, `change_scope: revision`, `minor` or `major`. `revision` fixes something, `minor` adds something, `major` breaks
     something a user relies on, such as the name of a tag, setting, slot, event, token or config key. A `major` change comes with an upgrade note in
     its change log entry.
3. End the description with `Closes #<issue number>`.
4. Every required check passes. The check "OSS / Description" reads the two sections and shows the version the pull request would get.
5. An owner approves a pull request from the public. Owners and release managers approve their own finished work and internal work with the label
   `release`. The release queue then merges it and releases it. Nobody merges past a required test, and nobody sets a version or a tag by hand.

[RELEASING.md](RELEASING.md) says how the release queue works.
