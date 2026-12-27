// The theme of the library is an attribute of a page. The page of a component has it for itself and for the samples on it, also for those in frames of
// their own: such a frame starts with settings of its own, in which nobody chose a theme, so it takes the theme of the page around it.
const themeNamed = (theme: string | undefined): string => (theme === 'dark' ? 'dark' : 'light');

// The page of documentation around a sample in a frame. The frame of the browser that holds the whole page is not of this kind.
const pageAround = (): Document | undefined => window.frameElement?.closest('.docs-story')?.ownerDocument;

/** Gives the page of a sample its theme. */
export function themeSample(theme: string | undefined): void {
  document.documentElement.dataset['theme'] = pageAround()?.documentElement.dataset['theme'] ?? themeNamed(theme);
}

/** Gives a page of documentation its theme, and the frames that are open on it. A frame that opens later takes it from the page. */
export function themePage(theme: string | undefined): void {
  const samples = [...document.querySelectorAll<HTMLIFrameElement>('.docs-story iframe')].map((frame) => frame.contentDocument);
  for (const one of [document, ...samples]) {
    one?.documentElement.setAttribute('data-theme', themeNamed(theme));
  }
}
