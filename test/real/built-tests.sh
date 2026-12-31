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
# shellcheck disable=SC2086 # Each browser is a word of its own.
install() { node test/real/retry.mts "$1" "$2" -- node_modules/.bin/playwright install --with-deps $browsers; }
# The install takes less than a minute, but the package server closest to the machine is sometimes very slow. The system goes to its next server
# only when the first one fails, so after 2 minutes the first one leaves the list.
if ! install 2 1; then
  servers=/etc/apt/apt-mirrors.txt
  if [ -f "$servers" ]; then
    sudo sed -i '/priority:1$/d' "$servers"
  fi
  install 4 2
fi
npm run -s build:before
tar -xzf "$package" --strip-components=1 package/dist
# This machine starts with an empty npm cache, so the trial applications may download.
npm_config_offline=false npm run "$@"
