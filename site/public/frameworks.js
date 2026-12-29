// The row of frameworks on the main page slides without an end: the row stands in a track with copies of itself, and the track moves by one copy, again and
// again. A screen reader reads the names once, as the copies are hidden from it. The row pauses while a visitor scrolls it, presses on it or is on one of its
// links with the keyboard. Without this script, or for a visitor who asked the system for less motion, the row stands still.
{
  const row = document.querySelector('.confection-frameworks > ul');
  if (row && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Three rows are wider than any window, and the fourth comes in while the first one leaves.
    const COPIES = 4;
    const DURATION = 48_000;
    // A press that moves less than this many pixels is a click on a link.
    const CLICK = 5;
    // A wheel or a trackpad does not say when the visitor lets go: the row goes on this long after its last move.
    const WHEEL_END = 300;

    const view = document.createElement('div');
    const track = document.createElement('div');
    view.className = 'confection-frameworks-window';
    track.className = 'confection-frameworks-track';
    row.before(view);
    view.append(track);
    track.append(row);
    for (let count = 1; count < COPIES; count += 1) {
      const copy = row.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      for (const link of copy.querySelectorAll('a')) {
        link.tabIndex = -1;
      }
      track.append(copy);
    }

    const slide = track.animate({ transform: ['none', `translateX(${-100 / COPIES}%)`] }, { duration: DURATION, iterations: Infinity });
    // Each load starts at another place. The golden ratio sets two loads that are a second apart far from each other.
    slide.currentTime = ((Math.floor(Date.now() / 1000) * 0.618034) % 1) * DURATION;

    let pressedAt;
    let dragged = false;
    let wheelEnd;
    const update = () => {
      if (pressedAt !== undefined || wheelEnd !== undefined || view.querySelector(':focus-visible')) {
        slide.pause();
      } else {
        slide.play();
      }
    };
    // Moves the row to the left by a number of pixels, or to the right by a negative one. It has no end on either side.
    const move = (pixels) => {
      const time = slide.currentTime + (pixels / (track.offsetWidth / COPIES)) * DURATION;
      slide.currentTime = ((time % DURATION) + DURATION) % DURATION;
    };

    view.addEventListener('pointerdown', ({ button, clientX }) => {
      if (button === 0) {
        pressedAt = clientX;
        dragged = false;
        update();
      }
    });
    view.addEventListener('pointermove', ({ clientX, pointerId }) => {
      if (pressedAt === undefined || (!dragged && Math.abs(clientX - pressedAt) < CLICK)) {
        return;
      }
      dragged = true;
      view.setPointerCapture(pointerId);
      move(pressedAt - clientX);
      pressedAt = clientX;
    });
    const letGo = () => {
      pressedAt = undefined;
      update();
    };
    addEventListener('pointerup', letGo);
    addEventListener('pointercancel', letGo);
    // The end of a drag is no click, and the browser does not drag the link itself.
    view.addEventListener(
      'click',
      (event) => {
        if (dragged && event.detail > 0) {
          event.preventDefault();
        }
      },
      true,
    );
    view.addEventListener('dragstart', (event) => event.preventDefault());

    view.addEventListener(
      'wheel',
      (event) => {
        const pixels = event.shiftKey && event.deltaX === 0 ? event.deltaY : event.deltaX;
        if (Math.abs(pixels) < Math.abs(event.deltaY) && !event.shiftKey) {
          return;
        }
        event.preventDefault();
        clearTimeout(wheelEnd);
        wheelEnd = setTimeout(() => {
          wheelEnd = undefined;
          update();
        }, WHEEL_END);
        update();
        move(pixels);
      },
      { passive: false },
    );

    // The row stands at its start while the keyboard is on one of its links, so that the link is in view. A click with the mouse moves nothing.
    view.addEventListener('focusin', ({ target }) => {
      update();
      if (target.matches(':focus-visible')) {
        slide.currentTime = 0;
        target.scrollIntoView({ block: 'nearest', inline: 'center' });
      }
    });
    view.addEventListener('focusout', () => {
      view.scrollLeft = 0;
      // The next link has the focus only after this event.
      setTimeout(update);
    });
  }
}
