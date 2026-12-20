# Release a version

Every merge into `main` is a release. `RELEASING.md` is the one description of how a release works; follow it.

- Nobody sets a version, writes `CHANGELOG.md` or `site/pages/overview/history.md`, creates a tag, or publishes from a laptop. The release queue and
  the release workflow do all of it.
- A pull request is released after an admin approves it. Its `## Change scope` decides the version, and its `## Change log` the entries.
- A change to how releases work is a change to `RELEASING.md` and to the workflows and scripts in `.github/`, in one pull request, with tests in
  `release-tests/`.
