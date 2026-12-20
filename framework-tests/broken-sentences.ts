// Finds text that a page gives a component and the component puts straight into a column. A column makes a row of each piece it holds, so a
// sentence with a link or a bold word in it breaks into three rows. Text has to be in a box that flows as text does.

/** Runs in the page. The boxes that hold text given by the page as rows of a column, each with the name of its sample. */
export function brokenSentences(): string[] {
  const isColumn = (box: Element): boolean => {
    const { display, flexDirection } = getComputedStyle(box);
    return display.endsWith('grid') || (display.endsWith('flex') && flexDirection.startsWith('column'));
  };
  const holdsText = (slot: HTMLSlotElement): boolean => slot.assignedNodes().some((node) => node instanceof Text && node.data.trim() !== '');
  return [...document.querySelectorAll<HTMLElement>('[data-sheet="sample"]')].flatMap((sample) =>
    [...sample.querySelectorAll('*')].flatMap((host) =>
      [...(host.shadowRoot?.querySelectorAll('slot') ?? [])].flatMap((slot) => {
        const box = slot.parentElement ?? host;
        return holdsText(slot) && isColumn(box) ? [`${sample.title}: ${host.localName} ${box.className}`] : [];
      }),
    ),
  );
}
