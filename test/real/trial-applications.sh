#!/bin/sh
# Installs, builds and uses each trial application in the three engines. It starts from a
# checkout with nothing installed.
set -eu
npm ci
npm run install:angular-tools
# An engine comes from a mirror that is sometimes slow: 3 attempts of 4 minutes at most.
node .github/scripts/retry.mts 4 3 -- node_modules/.bin/playwright install --with-deps chromium firefox webkit
npm run build:all
npm_config_offline=false npm run test:trial
