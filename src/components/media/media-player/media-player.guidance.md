## When to use

- Show a training video, a demonstration, a recorded talk, a podcast or a virtual tour.
- Publish a video that has captions and a transcript, as the law requires in many places.
- Keep one look for everything that plays, whatever it is and wherever it comes from.

### Choose the controls

`controls` is `none`, `simple` (play, time, sound) or `full`. Two more settings change a set, control by control:

```html
<cf-media-player controls="simple" with-controls="captions full-screen" src="/tour.mp4"></cf-media-player>
<cf-media-player controls="full" without-controls="speed picture-in-picture" src="/talk.mp4"></cf-media-player>
```

A control without anything to do is not drawn: there is no caption button without captions, and no quality button for one size. With `controls="none"` the
picture itself is the button that plays and pauses.

### Add captions, chapters and sizes

```html
<cf-media-player id="talk" controls="full" src="/talk-720.mp4" poster="/talk.jpg" heading="How to plan a garden"></cf-media-player>
<script>
  Object.assign(document.getElementById('talk'), {
    tracks: [{ src: '/talk-en.vtt', language: 'en', label: 'English', default: true }],
    chapters: [
      { start: 0, label: 'The soil' },
      { start: 95, label: 'The plan' },
    ],
    qualities: [
      { label: '720p', src: '/talk-720.mp4' },
      { label: '1080p', src: '/talk-1080.mp4' },
    ],
  });
</script>
```

Several things to play after each other go in `playlist`. Each one has its own `src`, `heading`, `tracks` and so on.

### Use a player of another site

Put its `iframe` between the tags. It has the frame, the title and the transcript of this player, and its own controls:

```html
<cf-media-player heading="How to plan a garden" transcript="Read the transcript" transcript-href="/transcript">
  <iframe src="https://video.example/embed/42" title="How to plan a garden" allowfullscreen></iframe>
</cf-media-player>
```

## When not to use

- A picture or a chart: use `image` or `figure-and-caption`.
- A video that starts by itself or repeats as decoration. There is no setting for it, because it draws the eye away from the text and cannot be stopped.
- A live meeting or a call: link to the meeting.
- A short sound for an event of the page, such as a new message.

## Content rules

1. `heading` names what plays, in at most 8 words and without a period at the end: "How to plan a garden".
2. `description` says what the reader learns, in at most 2 sentences.
3. Every video has captions, a transcript, and an audio description when the picture carries information.
4. The transcript link names the video when the page has several: "Read the transcript of How to plan a garden". A short transcript can stand on the page itself, in `slot="transcript"`.
5. Set `duration` in minutes and seconds, "4:12", so a reader can decide before the video loads.
6. Caption files come from the same site as the page. A browser does not load them from another one.
7. Pick `place="text"` in an article, `wide` at the top of a page, `lightbox` when the video is an extra, and `full-screen` for a tour or a film.

## Accessibility

- 1.2.1 to 1.2.5 Time-based media: every video has captions, a transcript, and an audio description when needed.
- 1.4.2 Audio control: nothing plays by itself. When one player starts, the others on the page stop.
- 2.1.1 Keyboard: every control is a button, a slider or a menu. The keys Space, K, J, L, M, C, F, the arrows and 0 to 9 work as well.
- 2.1.4 Character key shortcuts: these keys work only while the focus is in the player.
- 2.4.11 Focus not obscured: the controls stand under the picture and always show. They never cover it or go away.
- 4.1.2 Name, role, value: the time slider says "0:42 of 4:12". Give an `iframe` a `title`.
- 4.1.3 Status messages: a file that cannot be played is reported at once.
- ARIA pattern: none for the player. Its menus follow the menu button pattern.

## Related items

- `lightbox`: opens anything large over the page.
- `aspect-ratio`: keeps the shape of any other content.
- `figure-and-caption`: a picture with a caption and a credit.
- `image`: a still picture.
