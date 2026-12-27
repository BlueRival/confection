#!/bin/sh
# Runs tests of the built library on a machine with nothing installed. The build is that of
# the packed package, so no machine builds the library again.
#
#   sh test/real/built-tests.sh <packed package> "<browsers>" <npm script> [arguments]
set -eu
package="$(realpath "${1:?the packed package}")"
browsers="${2:?the browsers}"
shift 2
npm ci --ignore-scripts
npm --prefix wrappers/angular ci --ignore-scripts
# An engine comes from a mirror that is sometimes slow: 3 attempts of 4 minutes at most.
# shellcheck disable=SC2086 # Each browser is a word of its own.
node test/real/retry.mts 4 3 -- node_modules/.bin/playwright install --with-deps $browsers
npm run -s build:before
tar -xzf "$package" --strip-components=1 package/dist
# This machine starts with an empty npm cache, so the trial applications may download.
npm_config_offline=false npm run "$@"
