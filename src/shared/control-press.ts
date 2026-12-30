// A region that a person can press, such as a card that is a link or a row of a tree, may hold controls of its own. A press on one of them is not a
// press on the region.

const CONTROL =
  'a, button, input, select, textarea, label, summary, option, audio[controls], video[controls], [contenteditable=""], [contenteditable="true"], [tabindex], [role="button"]';

/** Whether an element is a control. */
export const isControl = (one: Element): boolean => one.matches(CONTROL);

/** Whether the click met a control on its way up to the region that listens for it. */
export const hitControl = (event: Event): boolean => {
  const path = event.composedPath();
  const inside = path.slice(
    0,
    path.findIndex((one) => one === event.currentTarget),
  );
  return inside.some((one) => one instanceof Element && isControl(one));
};
