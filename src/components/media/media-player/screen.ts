// Full screen and the small window over other windows. Browsers offer them in different ways, and may refuse.

/** Safari on the iPhone fills the screen only with a video element, by a function of its own. */
const nativeFill = (media: HTMLMediaElement | undefined): (() => void) | undefined => {
  const enter: object | undefined = media && Reflect.get(media, 'webkitEnterFullscreen');
  return typeof enter === 'function' ? () => Reflect.apply(enter, media, []) : undefined;
};

/** Whether the screen can be filled here. */
export const canFill = (media: HTMLMediaElement | undefined): boolean =>
  typeof document !== 'undefined' && (document.fullscreenEnabled || nativeFill(media) !== undefined);

/** Fills the screen with an element, or leaves full screen. */
export function fill(stage: HTMLElement | undefined, media: HTMLMediaElement | undefined, isFull: boolean): void {
  if (!document.fullscreenEnabled) {
    nativeFill(media)?.();
    return;
  }
  const change = isFull ? document.exitFullscreen() : stage?.requestFullscreen();
  change?.catch(() => undefined);
}

/** Whether a video can stand in a small window over other windows. */
export const canFloat = (): boolean => typeof document !== 'undefined' && document.pictureInPictureEnabled;

/** Moves a video to the small window, or back into the page. */
export function float(media: HTMLMediaElement | undefined): void {
  if (media instanceof HTMLVideoElement) {
    const change = document.pictureInPictureElement ? document.exitPictureInPicture() : media.requestPictureInPicture();
    change.catch(() => undefined);
  }
}
