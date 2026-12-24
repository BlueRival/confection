#!/bin/sh
# Installs the packed package in an empty application, as a user does, and builds a library
# from a brand, on the Node.js that is active.
#
#   sh test/real/run-package.sh <packed package, confection-<version>.tgz>
set -eu
package="$(realpath "${1:?the packed package}")"
brand="$(realpath trial-apps/html/brand.json)"
application="$(mktemp -d)"
cd "${application:?}"
cp "$brand" brand.json
echo '{ "name": "application", "private": true, "type": "module" }' > package.json
npm install --no-audit --no-fund --save-dev "$package"
node_modules/.bin/confection build brand.json
test -s design-system/dist/library.json
test -s design-system/package.json
