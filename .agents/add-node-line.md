# Add or drop a Node.js line

Confection is developed on the Node.js version in `.nvmrc`. The package supports every Node.js line that the Node.js project still maintains
(https://github.com/nodejs/Release). `engines` in `package.json` names the first release of the oldest line that runs the builder, and
`site/project.yaml` and `README.md` say the same. The entry "Build a library" of `.github/pipeline.json` runs the package on the first
supported release and the latest release of each line. `spec-support/node-lines.test.ts` checks that the list and `engines` agree.

## A new line is released

1. Open an issue of type Task, and make a branch for it.
2. Add the line to the entry "Build a library" in `.github/pipeline.json`, as `{ "node": "<line>.0.0" }, { "node": "<line>" }`.
3. Run `npm test` on the new line. Fix what fails, as in `fix-bug.md`.
4. When the new line is the newest even-numbered line, set it in `.nvmrc`.
5. Open the pull request with `change_scope: minor` and a change log entry that names the line.

## A line reaches its end of life

1. Open an issue of type Task, and make a branch for it.
2. Remove the line from the entry "Build a library" in `.github/pipeline.json`. Raise `engines` in `package.json`, `site/project.yaml` and `README.md` to the first
   release of the oldest line still maintained, and make that release the first of the list.
3. Open the pull request with `change_scope: major` and a change log entry that names the line and says to upgrade Node.js.
