# Build times: estimate and actual

Minutes of wall-clock time for each piece of work, from its start to the commit in which it is tested and done. Time spent waiting for an answer
is left out. The estimates were committed before the work started and are never edited. Difference = (actual - estimate) / estimate. A difference of more
than 5 percent, in either direction, has a theory of its cause. A theory is an inference unless it says what was measured.

| Batch | Item | Work | Estimate | Start | End | Actual | Difference | Theory |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Step 0 | 28 | test time: first run after a change under 60 s | 15 | 2026-12-12 14:01 | 2026-12-12 14:05 | 3.7 | -75% | The cause was one setting: measuring each stage once showed that starting a worker and a DOM for each of 326 spec files took over half of the element tests. The estimate left room for several rounds of changes. First run after a change: 65 to 67 s before, 45.7 s after (measured). |
| Batch A | 1 | one-time-code-input | 10 | 2026-12-12 14:05 | 2026-12-12 14:12 | 6.7 | -33% | The first design and its tests took about 3 minutes, as fast as past tickets. The rest went to writing the script that shows an element in Chromium, which later items reuse, and to two faults only the browser showed: 8 boxes were wider than a small phone, and the field was still invalid when it said the code was complete. |
| Batch A | 2 | date-time-picker | 15 | 2026-12-12 14:12 | 2026-12-12 14:21 | 9.2 | -38% | Interrupted: the time includes the design review the user asked for in between and a pause of the session. Extra work inside it: the time rules moved to shared code, and a form reset that left unreadable text was fixed in three existing pickers. |
| Batch A | 3 | time-range-picker | 9 | 2026-12-12 14:21 | 2026-12-12 14:25 | 4.0 | -55% | The shared base for a pair of pickers was built in item 2, so this item was one small class, its tests, and its guidance. |
| Batch A | 4 | clock-face | 15 | 2026-12-12 14:25 | 2026-12-12 14:37 | 11.6 | -23% | Half of the estimate was for dial layout and keyboard use, which worked on the first run. The calendar and the segmented control gave the pattern and the a.m./p.m. part ready made. |
| Batch A | A | batch check: full run, contact sheet, review | 8 | 2026-12-12 14:37 | 2026-12-12 14:45 | 8.5 | +7% | The full run found two faults that the runs of one element could not: mocks that stayed in a shared worker since Step 0, which failed about one coverage run in three, and a private name that the obfuscated build missed. Finding and proving the first took most of the time (12 runs in a row). The check itself took about 3 minutes. |
| Batch B | 27 | primary-navigation: dropdown panels | 13 | 2026-12-12 20:32 | 2026-12-12 20:42 | 9.8 | -24% | The placement code and the disclosure pattern already existed in the library, so only the panel styles and the closing rules were new. |
| Batch B | 12 | primary-navigation: overflow menu | 13 | 2026-12-12 20:42 | 2026-12-12 20:48 | 6.5 | -50% | Item 27 had already built the panel, the closing rules and the placement, so this item was the measuring of the row and one more kind of panel content. |
| Batch B | 10 | menubar | 16 | 2026-12-12 20:48 | 2026-12-12 20:57 | 8.9 | -44% | The shared menu code, the item styles and the placement were already there, so only the bar, the submenu and their keys were new. All specs passed on the first run. The estimate assumed a rework round. |
| Batch B | 9 | command-palette | 13 | 2026-12-12 20:57 | 2026-12-12 21:07 | 9.2 | -29% | The window, the field and the list reuse the styles of modal-dialog and global-search. The minutes include a pause of the session, a focus fault found in the browser, and a sample the framework check rejected. |
| Batch B | 11 | bottom-navigation | 6 | 2026-12-12 21:07 | 2026-12-12 21:10 | 3.8 | -36% | Links only, so no keyboard code, no placement code and no state; the current-page look came from primary-navigation. One pass of fixes to a sample and to the guidance. |
| Batch B | 13 | floating-action-button | 5 | 2026-12-12 21:10 | 2026-12-12 21:15 | 4.2 | -16% | The button look, the tooltip and the edge placement already existed. Time includes one placement fault with bottom-navigation, found in the browser look, and two full runs to look into the test time. |
| Batch B | 14 | speed-dial | 8 | 2026-12-12 21:15 | 2026-12-12 21:27 | 11.5 | +43% | The button, menu keys, item styles and placement existed. The time went to three faults the item exposed: a placement fault in the shared menu code, the page scrolling on opening, and a fault in the contract check that had forced 59 needless exceptions. |
| Batch B | B | batch check | 8 | 2026-12-12 21:27 | 2026-12-12 21:28 | 1.4 | -82% | The elements were each looked at as they were built, so the check found no new fault. Most of the time was coverage runs and making the contact sheet of the batch. |
| Batch C | 8 | floating labels | 11 | 2026-12-12 21:28 | 2026-12-12 21:38 | 9.6 | -13% | One shared class and one shared style sheet cover nine fields, but each field builds its box in its own way, so prefixes, buttons, tags and text areas each needed a look. A click check that ran before the browser had redrawn also took time to explain. |
| Batch C | 7 | password-strength | 8 | 2026-12-12 21:38 | 2026-12-12 21:42 | 4.0 | -51% | One look and one failed contract check, both small. Following a field already existed in character-count and was moved to a shared file instead of being written again. Two missing checks were found after the commit and added in the first minute of item 5. |
| Batch C | 5 | rating-input | 9 | 2026-12-12 21:42 | 2026-12-12 21:51 | 9.2 | +2% | Copied the shape of radio-group. The time includes about three minutes for item 7: two missing checks, and a mutation run that was started twice by mistake. |
| Batch C | 6 | transfer-list | 13 | 2026-12-12 21:51 | 2026-12-12 21:58 | 6.7 | -49% | The estimate allowed for a new list control with its own form code. The form code of checkbox-group moved to a shared base class instead, and the buttons and checkboxes already existed. |
| Batch C | C | batch check | 8 | 2026-12-12 21:58 | 2026-12-12 22:02 | 3.6 | -55% | The full run found a fault from item 7: character-count and password-strength failed when a server draws them. It was fixed and everything ran again. The packaging tests now run with every item. |
| Batch D | 20 | keyboard-key | 4 | 2026-12-12 22:02 | 2026-12-12 22:03 | 1.9 | -53% | The key is a style on the native kbd element with no behavior, so there was little to build or test. |
| Batch D | 18 | timeline | 6 | 2026-12-12 22:03 | 2026-12-12 22:07 | 4.0 | -34% | The child tag, the slots and the list markup follow process-list, so only the line and the two layouts were new. |
| Batch D | 19 | hover-card | 9 | 2026-12-12 22:07 | 2026-12-12 22:16 | 8.6 | -4% | The place in the window came from the popover. A first try that shifted the card made the page scroll sideways at 320, which cost about 2 minutes. |
| Batch D | 17 | masonry | 11 | 2026-12-12 22:16 | 2026-12-12 22:23 | 7.1 | -35% | Four faults found by the looks and the tests (a field name that hid the children of the element, columns that never dropped, sample cards without padding, drawing on a server), each fixed in one round. |
| Batch D | 16 | image-gallery | 6 | 2026-12-12 22:23 | 2026-12-12 22:30 | 6.6 | +10% | The dialog, its focus and its closing came from modal-dialog, so only the list and the moves were new; the rest is the looks, which found one fault (a small scroll in a low window). |
| Batch D | 15 | carousel | 13 | 2026-12-12 22:30 | 2026-12-12 22:36 | 6.5 | -50% | The browser does the swiping and the stopping at an item, so only the buttons and the count were built. Some time went to a fault in the check: the full-page picture tool moved the row. |
| Batch D | D | batch check | 8 | 2026-12-12 22:36 | 2026-12-12 22:44 | 8.0 | +0% | The sheet showed the hover card a few pixels wide, a fault the checks had missed. The fix, a stricter width check and six tests for coverage took the time. |
| Batch E | 26 | range-bar-chart | 9 | 2026-12-12 22:44 | 2026-12-12 22:51 | 6.5 | -28% | The shared chart code and the horizontal bar chart gave the layout, the keyboard reading and the table; one look found axis lines running through the values, which was fixed. |
| Batch E | 23 | candlestick-chart | 9 | 2026-12-12 22:51 | 2026-12-12 23:00 | 8.9 | -1% | The tooltip covered the candle it described, so the shared code that places tooltips had to learn the width of a mark, and its first test proved nothing and was rewritten. Reading the older charts for their patterns also counts in the time. |
| Batch E | 24a | funnel-chart | 8 | 2026-12-12 23:00 | 2026-12-12 23:05 | 5.3 | -34% | The range bar chart gave the row layout, and only the shares and the slopes were new. |
| Batch E | 24b | pyramid-chart | 6 | 2026-12-12 23:05 | 2026-12-12 23:10 | 4.9 | -19% | Moving the side texts shared with the funnel into one file, and a second look after the values ran past the edge, took the extra time. |
| Batch E | 25a | radial-bar-chart | 11 | 2026-12-12 23:10 | 2026-12-12 23:15 | 5.1 | -54% | The circle code, its styles and the pointer code were written once for both radial charts, and the radar chart already had the pattern. |
| Batch E | 25b | radial-line-chart | 8 | 2026-12-12 23:15 | 2026-12-12 23:30 | 14.7 | +84% | The circle code of the radial bar chart was reused. The look found ring numbers on the names and a tooltip far from its point; fixing the shared tooltip order, and a mutation run cut off by its time limit, took the extra time. |
| Batch E | E | batch check | 8 | 2026-12-12 23:30 | 2026-12-12 23:35 | 5.3 | -34% | The full test failed on a test file with the wrong name, and four full runs were needed to show that a slower time came from load on the machine. |

Total estimate: 319 minutes.

## Any brand through four controls

| Batch | id | name | est | start | end | actual | delta | theory |
|---|---|---|---|---|---|---|---|---|
| Brand | F1 | line thickness and corners | none | 2026-12-13 06:03 | 2026-12-13 06:14 | 11.2 | | No estimate was made before the start. |
| Brand | F2 | frameworks compared with each other | 25 | 2026-12-13 06:14 | 2026-12-13 06:24 | 9.4 | -62% | The estimate allowed for faults in the wrappers of each framework. There were none: the differences came from rounding, from two faults in how the test pages were written and read, and from two faults in shared code, each fixed once. |
| Brand | F3 | six brand configs in one framework | 30 | 2026-12-13 06:28 | 2026-12-13 06:46 | 18.6 | -38% | Writing the test took the estimated time. The rest went to what it found: text without enough contrast on yellow and near-black brands, titles and actions that ran off a phone in wide fonts, and a tooltip that did not follow a change of size. |
| Brand | F4 | closest stock font for a raw brand font | 45 | 2026-12-13 06:56 | 2026-12-13 07:08 | 11.2 | -75% | The browser that the tests already use reads the fonts, so no font software had to be found or written. Seven more fonts of the stock also got their check, which was not in the estimate. |
| Brand | F5 | extreme brand colors | 30 | 2026-12-13 06:46 | 2026-12-13 06:56 | 9.7 | -68% | The code change itself was quick. The time includes finding why one sheet test failed now and then (a toast took itself off the page after six seconds) and a second look at the brands, which led to a separate rule for checked controls. |
| Brand | F6 | chart alignment and timeline slides | 20 | 2026-12-13 07:08 | 2026-12-13 07:13 | 5.8 | -71% | The shapes of the charts were already drawn as groups, so each change was a few lines. Two of the four planned checks on round and half-empty drawings needed no change. |
| Brand | F7 | feature comparison inside shared components | 15 | 2026-12-13 07:13 | 2026-12-13 07:16 | 2.4 | -84% | The component list of the library is generated, so only the pages of the other libraries had to be read. The comparison found 11 missing features, which are the next table. |

## Features inside components that Material, shadcn/ui or Bootstrap have

| Batch | id | name | est | start | end | actual | delta | theory |
|---|---|---|---|---|---|---|---|---|
| Feature | P1 | avatar: photo, and a group of avatars | 8 | 2026-12-13 07:16 | 2026-12-13 07:19 | 3.4 | -57% | The existing avatar already had the style and the rules for a photo, so only the group was new work; most of the time went into reading files after a restart of the session and into two small corrections of the look |
| Feature | P2 | menus: headings, shortcut text, checkbox and radio items | 10 | 2026-12-13 07:19 | 2026-12-13 07:28 | 9.1 | -9% | The clock includes the wait between two working sessions, so the time is longer than the work. The shared menu code let one change reach six elements. |
| Feature | P3 | menus: submenus | 8 | 2026-12-13 07:28 | 2026-12-13 07:38 | 9.3 | +17% | The submenu existed in the menu bar, so most of the time went into moving it to a shared place and giving the two menus one list with one set of keys. Getting pictures of open submenus took three tries. |
| Feature | P4 | tag: remove button and click | 6 | 2026-12-13 07:38 | 2026-12-13 07:40 | 2.5 | -59% | The estimate assumed new shapes for the two buttons. The remove button of the multiselect and the state layers were there to follow, so only the content and the words were new. |
| Feature | P5 | slider: range with two thumbs | 10 | 2026-12-13 07:40 | 2026-12-13 07:45 | 4.4 | -56% | It became an element of its own, range-slider, with two values as the date and time ranges have. The number rules moved to a shared module. The press on the track, the one part the browser does not give, was small. |
| Feature | P6 | data table: rows that open to show detail | 10 | 2026-12-13 07:45 | 2026-12-13 07:51 | 6.7 | -33% | The button column touched five other parts of the table: striping, sticky columns, loading rows, empty row, phone form. The phone header also showed names with nothing to press and was fixed. The clock includes a pause between two stretches of work. |
| Feature | P7 | combobox: clear button and own values | 9 | 2026-12-13 07:51 | 2026-12-13 07:57 | 5.7 | -37% | The element was an empty class on a shared base, so both settings fit in one small file. The clock also includes a context reset and a picture blocked by an overlapping sample. |
| Feature | P8 | text input: icon and clear button | 6 | 2026-12-13 07:57 | 2026-12-13 07:59 | 2.2 | -64% | The search input already had the same button and icon, so the pattern was known; only the fixed widths and the floating label needed new room. |
| Feature | P9 | tabs: icons and vertical | 8 | 2026-12-13 07:59 | 2026-12-13 08:02 | 3.1 | -62% | Vertical needed no new logic except the two arrow keys; the rest was style rules. One picture round moved the marker in narrow spaces. |
| Feature | P10 | count or dot on an icon button | 5 | 2026-12-13 08:02 | 2026-12-13 08:04 | 1.9 | -63% | Close to a plain style task; the first picture showed the count covering small icons, which took a second round. |
| Feature | P11 | segmented control: more than one choice | 7 | 2026-12-13 08:04 | 2026-12-13 08:07 | 2.5 | -65% | The single choice already had the segments, the form value and the look; only the toggle semantics and a list of values were new. |
| Feature | P | full check of all of them | 8 | 2026-12-13 08:07 | 2026-12-13 08:10 | 3.9 | -51% | The full check found two faults that the tests of single elements could not see. |

## The package as a user installs it

| Batch | id | name | est | start | end | actual | delta | theory |
|---|---|---|---|---|---|---|---|---|
| Package | I1 | the built library is in the package | 8 | 2026-12-13 10:29 | 2026-12-13 10:44 | 15 for I1 to I4 | -72% for I1 to I4 | Built as one piece with the other three of I1 to I4, so the four share one clock: 15 minutes against an estimate of 53. The build steps existed and needed one entry point, not new code. |
| Package | I2 | the builder runs once installed | 12 | 2026-12-13 10:29 | 2026-12-13 10:44 | 15 for I1 to I4 | -72% for I1 to I4 | See I1. |
| Package | I3 | one command for users | 25 | 2026-12-13 10:29 | 2026-12-13 10:44 | 15 for I1 to I4 | -72% for I1 to I4 | See I1. |
| Package | I4 | frameworks as optional requirements | 8 | 2026-12-13 10:29 | 2026-12-13 10:44 | 15 for I1 to I4 | -72% for I1 to I4 | See I1. |
| Package | I5 | four trial apps from the packed file | 25 | 2026-12-13 10:44 | 2026-12-13 11:02 | 18 | -28% | The four applications showed three faults of the library that no earlier test had: a type without a definition, values lost when the library registers late, and a header that did not line up with the content. Each fault got a test and a fix. |

## Browser engines

| Batch | id | name | est | start | end | actual | delta | theory |
|---|---|---|---|---|---|---|---|---|
| Engines | E1 | all browser tests in Chromium, Firefox and WebKit | none | 2026-12-13 12:02 | 2026-12-13 13:20 | 78 | none | No estimate was written before the work. Most of the time went into results that changed from run to run: a chart drawn before its font came, and text in columns in Firefox. |

## Up to the first release

The estimates of this section start from the times above: work of a known kind took about 40 percent less than its estimate, and work that looked for an
unknown fault took as long as estimated or longer.

| Batch | id | name | est | start | end | actual | delta | theory |
|---|---|---|---|---|---|---|---|---|
| Release | R1 | the security warning about `glob` | 10 | 2026-12-14 08:48 | 2026-12-14 08:55 | 7 | -30% | the parser of token files was there already, so the replacement was one small module |
| Release | R2 | trial applications with the Angular CLI and with Vue files | 30 | 2026-12-14 08:58 | 2026-12-14 09:20 | 8 | -73% | the applications that were there only needed the usual setup of each framework. The 14 minutes of R8 in between are not counted |
| Release | R8 | in WebKit, a component in the slot of another component does not respond to its width | 45 | 2026-12-14 09:03 | 2026-12-14 09:17 | 14 | -69% | a probe that asks every slot found all the cases at once, and one rule per kind of case fixed them. The drawers and dialogs were wrong in every engine and are fixed too |
| Release | R3 | the explorer, made from `library.json` | 90 | 2026-12-14 09:16 | 2026-12-14 10:42 | 82 | -9% | the explorer needed no change to show the new items, but reading how it takes its pages from the template took most of the time. The 4 minutes of R2 at the start are not counted, and a pause of the session is |
| Release | R4 | automatic tests on GitHub | 35 | 2026-12-14 08:54 | 2026-12-14 08:58 | 4 | -89% | a fresh checkout with four processors passed at the first try. The first run on GitHub itself is not in this time |
| Release | R5 | documentation site | 60 | 2026-12-14 10:43 | 2026-12-14 11:27 | 42 | -30% | the description of the library already held every text, setting and sample, so the pages only had to be laid out. The 2 minutes of R9 are not counted. The full test went from 51.8 to 55.6 seconds: its new tests first took it to 62.9, and running the engines side by side, and the tests of the builder beside the build, brought it back |
| Release | R9 | the app header and the app shell leave the right space: a header without navigation, and a side menu under a low header | 12 | 2026-12-14 11:08 | 2026-12-14 11:10 | 2 | -83% | the cause of both faults was read in the styles before the estimate, and the test of the edges of a page already had the page to measure |
| Release | R6 | home page | 25 | 2026-12-14 11:28 | 2026-12-14 11:31 | 4 | -84% | The website already had a page for tools and the side view of the animal, so the work was the text, an example of two files, and a tool that has no count of downloads yet |
| Release | R7 | release process and npm package | 30 | 2026-12-14 11:31 | 2026-12-14 11:43 | 9 | -70% | npm can hold an uploaded version for approval, so the process needed one workflow, one check and the written steps. The 3 minutes of R10 are not counted. The upload itself ran only as a dry run |
| Release | R10 | tests for the page of an item with several components, so the covered branches are back above 91.57% | 6 | 2026-12-14 11:39 | 2026-12-14 11:42 | 3 | -50% | one item with two components reached all the missing branches. They went from 91.32% to 91.71%. The final runs are in this time |

## Correct, with proper coverage

The estimates use the same experience as the section above.

| Batch | id | name | est | start | end | actual | delta | theory |
|---|---|---|---|---|---|---|---|---|
| Correct | C1 | the 24 type errors in the tests, and the type check of the tests in `npm test` | 15 | 2026-12-14 13:55 | 13:57 | 2 | -87% | 17 of the 24 errors had one cause, a test helper that asked for a narrower type than it needs, and it was found before the start |
| Correct | C2 | samples of one item do not share ids | 12 | 2026-12-14 13:57 | 14:03 | 6 | -50% | the rule went into the schema of the samples, so no new test per item was needed; the time went into looking at the pages in three engines |
| Coverage | C3 | the 52 functions of the elements that no element test runs | 40 | 2026-12-14 14:38 | 15:01 | 23 | -43% | a part of the 52 was code that could never run, which was removed in place of tested, and 28 were one function counted twice by the measurement. Breaking each tested place once took 4 of the minutes and found one test that proved nothing |
| Coverage | C4 | the unrun branches of the elements that are behavior, without the fallbacks that only satisfy the type check | 60 | 2026-12-14 15:01 | 15:20 | 19 | -68% | most unrun branches were such fallbacks, so about 60 tests were enough where the estimate assumed one for nearly every branch. It includes the repair of two faults that the new tests found: the email of C11, and a line chart with both ends fixed that showed a single number on its axis |
| Coverage | C5 | the builder: what its tests leave out, and the code that runs in a browser | 30 | 2026-12-14 15:20 | 2026-12-14 15:29 | 10 | -67% | Most gaps were code that nothing calls, and removing it was faster than testing it. |
| Correct | C6 | columns in Firefox that are taller than needed | 25 | 2026-12-14 14:11 | 14:12 | 1 | -96% | not a fault of the library, so nothing was built: a page of plain CSS columns with no part of the library changes its height in Firefox by up to 12 px after its width or its font has changed, measured against a fresh layout. Chromium and WebKit always come back to the same height |
| Correct | C7 | `defineAll` with shadow roots and with components that are registered one by one | 20 | 2026-12-14 14:12 | 14:16 | 4 | -80% | one edit of Stencil's runtime, in the class under all components, covers every way to register, so `defineAll` lost its own code for this. A first edit at a later place took the defaults of the base classes for values of the page, and the tests showed it |
| Correct | C8 | a sticky side menu that is taller than the window | 20 | 2026-12-14 14:16 | 14:24 | 8 | -60% | one rule of style was enough for the five regions; only the help region of the form page needed code, because its text may hold no link that the keyboard can reach |
| Correct | C10 | the header of the application shell covers the top of a side region in its content, found while C8 was checked | 8 | 2026-12-14 14:24 | 14:26 | 2 | -75% | the fix was one offset in three style files; the rest of the time went to the checks and to a website question answered in between |
| Correct | C11 | an email whose message holds the text `var(` fails, or has its words replaced, found while C4 was read | 5 | 2026-12-14 15:12 | 15:13 | 1 | -80% | the fault was in one line of the function that escapes the values of a message |
| Correct | C12 | on a documentation page, a list that follows a nested list loses its opening tag when it is of another kind, found while C5 was written | 5 | 2026-12-14 15:24 | 15:25 | 1 | -80% | one condition looked only at the item before and not at the list around it |
| Speed | C9 | `npm test` back under 50 seconds, without losing a test | 30 | 2026-12-14 14:03 | 14:12 | 9 | -70% | no test had to change: the checks and the closest font test need no build, and the packaging and framework tests do not need each other, so they now run side by side (57.8 s before, 49.8 and 49.4 s after, measured twice while the machine was busy) |
| Correct | C13 | controls that lose their value when a browser restores a form: multiselect, period picker, file upload, date range picker, time range picker, range slider, address entry, segmented control | 30 | 2026-12-14 17:40 | 2026-12-14 17:51 | 11 | -63% | All eight saved their value the same way, so one way of reading it back and one shape of test served all of them. Three controls whose render waits for a control inside them had to send their value at once on a restore, which the tests found. |
| Explorer | C14 | the explorer shows the 84 email, diagram, document and slide items, and is checked in Chromium, Firefox and WebKit | 150 | | | | | |
| Guidance | C15 | guidance for the 55 page, screen, slide, document and diagram items that have none | 210 | | | | | |
