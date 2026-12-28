// Waits until a library element has drawn itself. A component that has just been created has no control to focus or
// measure until it has. An element that is not a library component is drawn already.
export const whenDrawn = async (element: Element): Promise<void> => {
  if ('componentOnReady' in element && typeof element.componentOnReady === 'function') {
    await element.componentOnReady();
  }
};

// The name of the event that a form control of the library sends from itself each time it has drawn itself. A value or a list of options that the
// page sets by code sends no `input` or `change`, so an element that shows what a control holds, such as a filter bar, listens to this as well.
export const FIELD_DRAWN = 'cf-field-drawn';

// The name of the event that a table of the library sends from itself each time it has drawn its rows, so a filter bar knows when there are others to filter.
export const ROWS_DRAWN = 'cf-rows-drawn';
