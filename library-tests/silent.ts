// Runs in a page of Firefox and WebKit, which have no setting that starts them muted. What plays is muted, and the page still reads and sets its own setting.

/** Mutes each video and sound of a page when it starts to play. */
export const muteWhatPlays = (): void => {
  const media = HTMLMediaElement.prototype;
  const real = Object.getOwnPropertyDescriptor(media, 'muted');
  const start = Object.getOwnPropertyDescriptor(media, 'play')?.value;
  // What the page set, for each element that has played.
  const asSet = new WeakMap<HTMLMediaElement, boolean>();
  Object.defineProperty(media, 'muted', {
    configurable: true,
    get(this: HTMLMediaElement) {
      return asSet.get(this) ?? real?.get?.call(this);
    },
    set(this: HTMLMediaElement, isMuted: boolean) {
      if (!asSet.has(this)) {
        real?.set?.call(this, isMuted);
      } else if (asSet.get(this) !== isMuted) {
        asSet.set(this, isMuted);
        this.dispatchEvent(new Event('volumechange'));
      }
    },
  });
  media.play = function play(this: HTMLMediaElement): Promise<void> {
    asSet.set(this, this.muted);
    real?.set?.call(this, true);
    return start.call(this);
  };
};
