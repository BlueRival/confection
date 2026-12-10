// Waits until a library element has drawn itself. A component that has just been created has no control to focus or
// measure until it has. An element that is not a library component is drawn already.
export const whenDrawn = async (element: Element): Promise<void> => {
  const whenReady: unknown = Reflect.get(element, 'componentOnReady');
  if (typeof whenReady === 'function') await whenReady.call(element);
};
