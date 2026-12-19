# Add or drop a Node.js line

Confection is developed on the Node.js version in `.nvmrc`. The package supports every Node.js line that the Node.js project still maintains
(https://github.com/nodejs/Release). `engines` in `package.json` names the oldest of them.

## A new line is released

1. Open an issue of type Task, and make a branch for it.
2. Add the line to every Node.js version list of the workflows in `.github/workflows/`.
3. Run `npm test` on the new line. Fix what fails, as in `fix-bug.md`.
4. When the new line is the newest even-numbered line, set it in `.nvmrc`.
5. Open the pull request with `change_scope: minor` and a change log entry that names the line.

## A line reaches its end of life

1. Open an issue of type Task, and make a branch for it.
2. Remove the line from the workflows, and raise `engines` in `package.json` to the oldest line still maintained.
3. Open the pull request with `change_scope: major` and a change log entry that names the line and says to upgrade Node.js.
