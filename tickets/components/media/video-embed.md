# video-embed

- Kind: component of the group media
- Element: `src/components/media/video-embed`
- Spec file: `src/components/media/video-embed/video-embed.spec.ts`
- Run: `npm run test:elements -- src/components/media/video-embed/video-embed.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-video-embed`
- [x] Renders `bx-video-embed` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-video-embed`: settings

- [x] `description` (`string`, default `''`): what it changes; the attribute `description`
- [x] `duration` (`string`, default `''`): what it changes; the attribute `duration`
- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `headingLevel` (`number`, default `3`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `transcript` (`string`, default `''`): what it changes; the attribute `transcript`
- [x] `transcriptHref` (`string`, default `'#'`): what it changes; the attribute `transcript-href`

### `bx-video-embed`: slots

- [ ] the default slot: The player: an `iframe` or a `video` element. It covers the poster.

### `bx-video-embed`: parts

- [x] part `base`: The figure.
- [x] part `caption`: The region that holds the title, the description, and the transcript link.
- [x] part `description`: The description.
- [x] part `duration`: The length of the video.
- [x] part `frame`: The 16 by 9 area.
- [x] part `play`: The play mark.
- [x] part `poster`: The region shown when no player is supplied.
- [x] part `title`: The heading element.
- [x] part `transcript`: The transcript link.

### `bx-video-embed`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__caption`, `__duration`, `__frame`, `__play`, `__player`, `__poster`, `__transcript`, `__transcript-icon`
