# How a version is released

GitHub tests and uploads a version. npm then holds it, and nobody can install it until a maintainer approves it with two-factor login.

The version follows the change: the first number rises when a user of the library has to change something, the second for something new, the third for a
fix.

## Once, before the first release

1. The npm account of the maintainer has two-factor login.
2. In the settings of the package on npmjs.com, under "Trusted Publisher", add GitHub Actions with the organization `BlueRival`, the repository
   `confection` and the workflow file `release.yml`. Allow only `npm stage publish`. Do this on the day of the release: npm drops the setting when
   nothing is published with it within two days.
3. Under "Publishing access", choose "Require two-factor authentication and disallow tokens".
4. Remove `"private": true` from `package.json`, and the section "Status" from `README.md`.

## Every release

1. Set the version in `package.json` and `package-lock.json`: `npm version <version> --no-git-tag-version`.
2. Give the version an entry in `CHANGELOG.md`, with the date: `## 1.0.0, 2026-01-31`. A change that breaks a user says how to upgrade.
3. Check the commit: `npm run -s check:release -- v<version>`. It prints what is missing, and nothing when the commit is ready.
4. Commit, push to `main`, and wait until the workflow "Tests" has passed.
5. Tag that commit and push the tag: `git tag v<version>`, then `git push origin v<version>`. The workflow "Release" runs every test again and uploads the
   package to npm.
6. Look at what npm holds. `npm stage list confection` gives its id, and `npm stage download <id>` the file.
7. Approve it: `npm stage approve <id>`. From here on everybody can install the version, and its number can never be used again. To turn it down:
   `npm stage reject <id>`.
8. Install it from npm in an empty folder and build a brand with it: `npm install confection@<version>`, then `npx confection build brand.json`.
9. Make the GitHub release: `gh release create v<version> --verify-tag`, with the entry of `CHANGELOG.md` as its text.
10. Publish the home page, https://bluerival.com/oss/confection, with the new version and date.

A fault in a published version is fixed in a new version. `npm deprecate confection@<version> "<what is wrong, and the version to use>"` warns everybody who
installs the old one.
