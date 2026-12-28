## When to use

- Show a training video, a demonstration of a service, or a recorded briefing.
- Publish a video that has captions and a transcript, as the law requires.

## When not to use

- A picture or a chart: use `image` or `figure-and-caption`.
- A video that starts by itself or loops as decoration: do not use video. Autoplay is not allowed.
- Audio only: link to the audio file and the transcript from the page text.
- A live meeting or a call: link to the meeting service.

## Content rules

1. The title is the `heading` attribute. It names the video: "How to request a service project". It is at most 8 words with no final period.
2. The description states what the viewer learns, in at most 2 sentences.
3. The transcript link reads "Read the transcript" followed by the title in the link name when the page has several videos: "Read the transcript of How to request a service project".
4. The duration is in minutes and seconds: "4:12".
5. Every video has captions, a transcript, and, when the picture carries information, an audio description.

## Accessibility

- 1.2.1 to 1.2.5 Time-based media: every video has captions, a transcript, and an audio description when needed.
- 1.4.2 Audio control: the video never plays by itself, and the player has a way to pause it.
- 2.2.2 Pause, stop, hide: the video does not autoplay and does not loop.
- 4.1.2 Name, role, value: the `iframe` has a `title` that names the video.
- 1.3.1 Info and relationships: the frame and its caption are a `figure` and a `figcaption`. The title is a real heading, and the `heading-level` attribute (1 to 6, default 3) sets its level.
- 2.4.7 Focus visible: the player and the link show the focus ring.
- ARIA pattern: none. Browsers provide the player controls.

## Related items

- `figure-and-caption`: the same frame and caption structure for an image.
- `image`: a still picture.
- `caption-text`: the style of the `description` part.
- `heading`: the element of the `title` part.
- `link`: the transcript link.
- `aspect-ratio`: keeps the shape of any other content.
