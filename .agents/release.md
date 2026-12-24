# Release a version

Every merge into `main` is a release. `RELEASING.md` is the one description of how a release works; follow it.

- Nobody sets a version, writes `CHANGELOG.md` or `site/pages/overview/history.md`, creates a tag, or publishes from a laptop. The release queue and
  the release workflow do all of it.
- Work done for a maintainer needs no approval: when it is finished and its checks pass, add the label `release`, without asking. After a push, add it
  again. A pull request from the public waits for a maintainer's approval; an agent may comment on it, and never approves or labels it.
- For a pull request of Dependabot, check that only versions change and that each pinned commit is the one of its release, then add the label `release`.
- The `## Change scope` of a pull request decides the version, and its `## Change log` the entries.
- What is particular to this repository is in `.github/pipeline.json`. A change to it, or to what `release.yml` says to the shared workflow, comes with
  tests in `release-tests/`.
- A change to how releases work for every project is made in https://github.com/BlueRival/.github-oss. It reaches this repository through a pull request
  that moves the commit id in `.github/workflows/release.yml`.
