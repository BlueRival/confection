# Release a version

Every merge into `main` is a release. `RELEASING.md` is the one description of how a release works; follow it.

- Nobody sets a version, writes `CHANGELOG.md` or `site/pages/overview/history.md`, creates a tag, or publishes from a laptop. The release queue and
  the release workflow do all of it.
- A pull request is released after an admin approves it. Its `## Change scope` decides the version, and its `## Change log` the entries.
- What is particular to this repository is in `.github/pipeline.json`. A change to it, or to what `release.yml` says to the shared workflow, comes with
  tests in `release-tests/`.
- A change to how releases work for every project is made in https://github.com/BlueRival/.github-oss. It reaches this repository through a pull request
  that moves the commit id in `.github/workflows/release.yml`.
