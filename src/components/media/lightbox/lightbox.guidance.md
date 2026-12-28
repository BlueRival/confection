## When to use

- Let a reader look closely at one thing of the page, such as a picture, a map, a plan or a chart, and come back to the same place.
- Show a video or a virtual tour large, without leaving the page.
- Go through a set of different things, such as two pictures, a video and a map of one place.

### Open it from the page

Put the items between the tags. They do not show until the lightbox opens. `trigger` finds the elements of the page that open it, in the order of the items:

```html
<a class="view" href="/plan-large.png"><img src="/plan-small.png" alt="Plan of the ground floor" /></a>
<button class="view" type="button">Watch the tour</button>

<cf-lightbox trigger=".view" label="The new office">
  <img src="/plan-large.png" alt="Plan of the ground floor" data-caption="Ground floor, 1:100." />
  <video src="/tour.mp4" controls data-caption="A walk through the building, 2 minutes."></video>
</cf-lightbox>
```

A link to the large file, as in the first line, still works before the page has loaded all of its scripts. A script opens the lightbox with `show(2)`, or by setting
`current`.

## When not to use

- Many pictures with small versions to choose from: use `image-gallery`. It opens this lightbox.
- A form, a question or a message: use `modal-dialog`.
- More about one thing, beside the page: use `drawer` or `popover`.
- Content that the reader needs to understand the page. Show it in the page.

## Content rules

1. Each element between the tags is one item. `data-caption` is the line under it: at most 2 lines, about what the reader cannot see in the item.
2. Give each picture an `alt`, and each frame and video a `title`. A screen reader says it after each move.
3. Set `label` to say what the items are about: "The new office". Leave it out for one item with a name of its own.
4. Use a file that is large enough for the zoom. 2,000 px on the longer side is enough for most screens.
5. Put `loading="lazy"` on large pictures and frames, so they load when they open.
6. Make it clear that a press opens something: a button with a verb, or a picture with a name.

## Accessibility

- 2.1.1 Keyboard: the Left and Right arrow keys, Home and End go to another item. Plus, minus and 0 zoom a picture, and the arrow keys then move it. Escape closes. Keys that are pressed inside a video, a map or a form belong to it.
- 2.4.3 Focus order: the focus stays in the lightbox. When it closes, the focus goes back to the element that opened it.
- 2.5.1 Pointer gestures: a swipe, a double press and a drag do nothing that a button cannot do.
- 4.1.3 Status messages: after a move, a screen reader says the position and the name of the new item.
- 1.4.2 Audio control: what plays in an item stops when the reader goes on or closes. A frame of another site loads again for this.
- ARIA pattern: dialog (modal). Buttons on the page that open the lightbox have `aria-haspopup="dialog"`.

## Related items

- `image-gallery`: a grid of small pictures that open in a lightbox.
- `modal-dialog`: the window around the item.
- `media-player`: a video in the page. With `place="lightbox"` it opens in this lightbox.
- `aspect-ratio`: keeps the shape of a map or a frame in the page.
