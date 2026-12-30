// The build edits the runtime of Stencil in a few places (early-values.ts, event-delivery.ts).

/** The text with a part that it holds once replaced. A new version of Stencil that no longer holds the part stops the build here. */
export function replaceOnce(text: string, part: string, by: string): string {
  if (text.split(part).length !== 2) {
    throw new Error(`The runtime of Stencil has changed. This part is expected in it once:\n${part}`);
  }
  return text.replace(part, () => by);
}
