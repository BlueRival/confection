#!/bin/sh
# Fails on a known vulnerability in any lock file but the one at the top, which the shared
# workflow checks. The list is the same as in .github/dependabot.yml.
set -eu
for folder in trial-apps/angular trial-apps/astro trial-apps/ember trial-apps/react trial-apps/solid trial-apps/solid1 trial-apps/vue wrappers/angular; do
  echo "== $folder"
  (cd "$folder" && npm audit --package-lock-only --audit-level=moderate)
done
