# Contributing

Thank you for helping. This page says how to build and test Confection and how a change gets merged and released.

## Before you start

- Open an issue first, or take an open one, and say on it that you work on it. Every change has an issue, and one pull request closes one issue.
- A vulnerability is never reported in a public issue. See [SECURITY.md](SECURITY.md).
- Read [AGENTS.md](AGENTS.md): it holds the rules of the library. The main one: a component takes its font, colors, corners and lines from tokens, so
  that any brand fits through the global config alone.

## Build and test

Use the Node.js version in `.nvmrc` (`nvm use`), then:

| Command               | What it does                                                                                     |
| --------------------- | ------------------------------------------------------------------------------------------------ |
| `npm ci`              | Installs the locked versions of the packages.                                                    |
| `npm run build:all`   | Builds the library into `dist/`.                                                                 |
| `npm run -s check`    | Type checks the builder and the tests.                                                           |
| `npm test`            | Builds and runs every test, in Chromium, Firefox and WebKit. It stays under 60 seconds.          |
| `npm run test:trial`  | Makes four small applications (plain HTML, Angular, React, Vue) from the file npm would publish, and uses each in every engine. Run `npm run build:all` first; it takes about a minute. |

The browser tests need Playwright's Chromium, Firefox and WebKit. A fault in one engine is a fault of the library.

New code comes with its tests, written first. A test that passes only some of the time is a bug.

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
4. Every required check passes. The checks "Change scope" and "Change log" show the version the pull request would get.
5. An admin of the repository reviews and approves it. The release queue then merges it and releases it. Nobody sets a version or a tag by hand.

[RELEASING.md](RELEASING.md) says how the release queue works.
