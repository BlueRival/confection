// The row of frameworks on the main page slides without an end: the row stands in a track with copies of itself, and the track moves by one copy, again and
// again. A screen reader reads the names once, as the copies are hidden from it. The button pauses the row. Without this script, or for a visitor who asked
// the system for less motion, the row stands still.
{
  const group = document.querySelector('.confection-frameworks');
  const row = group?.querySelector('ul');
  const button = group?.querySelector('button');
  if (row && button && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Three rows are wider than any window, and the fourth comes in while the first one leaves.
    const COPIES = 4;
    const view = document.createElement('div');
    const track = document.createElement('div');
    view.className = 'confection-frameworks-window';
    track.className = 'confection-frameworks-track';
    track.style.setProperty('--copies', String(COPIES));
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
    button.addEventListener('click', () => {
      button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
    });
    // The row stands still at its start while the keyboard is on one of its links, so that the link is in view. A click with the mouse moves nothing.
    view.addEventListener('focusin', ({ target }) => {
      if (target.matches(':focus-visible')) {
        for (const animation of track.getAnimations()) {
          animation.currentTime = 0;
        }
        target.scrollIntoView({ block: 'nearest', inline: 'center' });
      }
    });
    view.addEventListener('focusout', () => {
      view.scrollLeft = 0;
    });
    button.hidden = false;
  }
}
