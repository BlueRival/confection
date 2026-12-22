# Add or drop a Node.js line

Confection is developed on the Node.js version in `.nvmrc`. The package supports every Node.js line that the Node.js project still maintains
(https://github.com/nodejs/Release). `engines` in `package.json` names the first release of the oldest line that runs the builder, and
`site/project.yaml` and `README.md` say the same. The job `node-lines` of `.github/workflows/tests.yml` runs the package on the first supported
release and the latest release of each line, on every platform it names. `spec-support/node-lines.test.ts` checks that the list and `engines` agree.

Each release in that list is a required check of the rule set `main`, by the name `Node.js <release>`. An admin adds a name after its check has run on the
pull request that adds it, and removes a name when the pull request that drops it is ready to merge: a required check that no longer runs blocks every merge.

## A new line is released

1. Open an issue of type Task, and make a branch for it.
2. Add the line to the `node` list of the job `node-lines` in `.github/workflows/tests.yml`, as `'<line>.0.0', '<line>'`.
3. Run `npm test` on the new line. Fix what fails, as in `fix-bug.md`.
4. When the new line is the newest even-numbered line, set it in `.nvmrc`.
5. Open the pull request with `change_scope: minor` and a change log entry that names the line.

## A line reaches its end of life

1. Open an issue of type Task, and make a branch for it.
2. Remove the line from the `node` list of `tests.yml`. Raise `engines` in `package.json`, `site/project.yaml` and `README.md` to the first
   release of the oldest line still maintained, and make that release the first of the list.
3. Open the pull request with `change_scope: major` and a change log entry that names the line and says to upgrade Node.js.
