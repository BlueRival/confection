// Tells a component that measures its text when a font of the page has come: until then the text has the width of another font.
// WebKit says that a font starts to load, and not always that it is there, so the promise of the fonts is asked too.

/** Calls `run` each time fonts have come. Gives back what ends it. A page that knows nothing of its fonts, such as one drawn on a server, never calls it. */
export function watchFonts(run: () => void): () => void {
  const fonts = typeof document === 'undefined' ? undefined : document.fonts;
  if (!fonts?.addEventListener) {
    return () => undefined;
  }
  const ending = new AbortController();
  const whenReady = (): void => {
    void fonts.ready.then(() => (ending.signal.aborted ? undefined : run()));
  };
  fonts.addEventListener('loading', whenReady, { signal: ending.signal });
  fonts.addEventListener('loadingdone', run, { signal: ending.signal });
  if (fonts.status === 'loading') {
    whenReady();
  }
  return () => ending.abort();
}
