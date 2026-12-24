# Release a version

Every merge into `main` is a release. `RELEASING.md` is the one description of how a release works; follow it.

- Nobody sets a version, writes `CHANGELOG.md` or `site/pages/overview/history.md`, creates a tag, or publishes from a laptop. The release queue and
  the release workflow do all of it.
- An AI agent directed by an owner or release manager is a release manager: when its work is finished, it approves it with the label `release`, without
  asking. After a push, it adds the label again. It approves internal work the same way.
- It never approves, labels or merges a pull request from the public. It reviews it and comments, and an owner approves.
- Before approving a pull request of Dependabot, check that only versions change and that each pinned commit is the one of its release.
- Never merge past a required test that failed, was skipped or did not run, and never turn off or bypass a test that a merge starts. Only an owner approves
  an exception, case by case. `RELEASING.md` has the table of who may approve what.
- The `## Change scope` of a pull request decides the version, and its `## Change log` the entries.
- What is particular to this repository is in `.github/pipeline.json`. A change to it, or to what `release.yml` says to the shared workflow, comes with
  tests in `release-tests/`.
- A change to how releases work for every project is made in https://github.com/BlueRival/.github-oss. It reaches this repository through a pull request
  that moves the commit id in `.github/workflows/release.yml`.
