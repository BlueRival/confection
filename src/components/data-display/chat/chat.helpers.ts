// What a chat finds out about its messages.

// How far from the end still counts as the end, in pixels: a user who is this near reads the newest message.
const NEAR = 48;

/** Whether the end of a list that scrolls is in sight. */
export const isAtEnd = ({ scrollHeight, scrollTop, clientHeight }: Pick<HTMLElement, 'scrollHeight' | 'scrollTop' | 'clientHeight'>): boolean =>
  scrollHeight - scrollTop - clientHeight <= NEAR;

// Who wrote a message. The messages of the user are one person, whatever name they have. Any other element is nobody.
const writerOf = (item: Element | undefined): string | null => {
  if (!item?.localName.endsWith('-chat-message')) {
    return null;
  }
  return item.hasAttribute('own') ? 'own' : `/${item.getAttribute('author') ?? ''}`;
};

/** Marks each message that follows one of the same person, which shows no name and no picture. */
export const markRuns = (items: Iterable<Element>): void => {
  const all = [...items];
  all.forEach((item, index) => {
    const writer = writerOf(item);
    if (writer !== null) {
      item.toggleAttribute('continued', writer === writerOf(all[index - 1]));
    }
  });
};
