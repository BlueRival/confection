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
# The package server closest to a machine of GitHub is now and then very slow, and the system goes to its next server only when the first one fails. So the
# first one leaves the list.
servers=/etc/apt/apt-mirrors.txt
if [ -f "$servers" ]; then
  sudo sed -i '/priority:1$/d' "$servers"
fi
# shellcheck disable=SC2086 # Each browser is a word of its own.
install() { node test/real/retry.mts 4 1 -- node_modules/.bin/playwright install --with-deps $browsers; }
# An attempt that its time limit stops while it unpacks leaves packages half installed, and the system refuses every install until they are repaired.
install_again() {
  if command -v dpkg >/dev/null; then
    sudo dpkg --configure -a || true
    sudo apt-get install --fix-broken --yes
  fi
  install
}
install || install_again || install_again
npm run -s build:before
tar -xzf "$package" --strip-components=1 package/dist
# This machine starts with an empty npm cache, so the trial applications may download.
npm_config_offline=false npm run "$@"
