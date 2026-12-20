# Fix a bug

1. Open an issue of type Bug, or take one: what is wrong, where, and what is right instead. Make a branch for it.
2. Write a test that fails because of the bug, at the lowest layer that shows it: the spec file of the element, a unit test of the builder, or a test
   of the built library. See it fail.
3. Fix the cause, not the symptom. If the fault comes from an earlier decision, redo that decision.
4. See the test pass. Run the tests of what changed (`npm run test:elements -- <folder>` or `node_modules/.bin/vitest run <file>`), then
   `npm run -s check` and `npm test`.
5. A fault in one browser engine is a fault of the library, and is fixed for that engine.
6. Run `npm run -s sizes:write` if the library changed, commit, and open the pull request with `change_scope: revision` and a change log entry that
   says what now works.
