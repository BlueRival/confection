# Add an element

An element is one whole part that a build delivers: a token group, a font family, the icons, the base stylesheet, a component, or a layout.
`ELEMENTS.md` says how elements are listed and tested.

First decide whether it is an element at all ("What becomes a component" in `AGENTS.md`). A variation is a setting of the component it varies. An
arrangement of components is an example: one file, `src/examples/<name>.example.ts`, with a title, a group, a description and its samples.
The groups are `EXAMPLE_GROUPS` in `spec-support/sample.ts`; the menu of the component library shows the examples under them.
`library-tests/examples.test.ts` fails when an example uses a tag or a class that the library does not have.

1. Open an issue of type Feature, or take one, and make a branch for it.
2. Make the folder of the element. A component lives in `src/components/<group>/<name>/` with these files, named after the folder:
   - `<name>.tsx`: the source, a Stencil component with the tag `cf-<name>`.
   - `<name>.css`: its styles, and `<name>.host.css` when it styles its host element.
   - `<name>.guidance.md`: when and how to use it. `npm run check:guidance` checks it.
   - `<name>.samples.ts`: three samples that differ in their settings.
   - `<name>.spec.ts`: its tests.
3. Write the tests first and see them fail: about ten, in the order of `ELEMENTS.md`. What every element has in common is checked by
   `spec-support/contract.ts` and is not written again.
4. Take every font, color, corner and line from tokens. A component never holds such a value itself, and fits every brand without its own styling.
5. Give it the events that a page needs, and no event of its own for what a shared one says:
   - A component that a person can press or move the focus to extends `CfInteractive` (`src/shared/interactive.tsx`), and a field extends `CfField`.
     They send the common events.
   - `cf-change` says that something changed, `cf-open` and `cf-close` that it opened and closed. Another name is for something that these do not say.
   - The comment above each `@Event` says when it is sent and what `detail` holds. The component library shows it.
   - `src/shared/event-delivery.ts` decides where an event ends. A component at which the events from inside it end has `get stopsEvents()` and the
     line `@stopsEvents` in its comment.
6. Add the entry, `elements/components/<group>/<name>.md` for a component (copy the form of an entry beside it),
   and its line in the table of `ELEMENTS.md`, in the same commit as the folder.
   `spec-support/elements.test.ts` fails when an element has no entry or no spec file.
7. Run `npm run test:elements -- <folder>` while you work, then `npm run -s check` and `npm test`.
8. Run `npm run -s sizes:write`, commit, and open the pull request with `change_scope: minor` and a change log entry that names the element.
