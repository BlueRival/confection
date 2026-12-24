// The element behind an event. The type of `event.target` is any target, so a handler that reads a value from it says which element it expects.

/** The target of the event, which is one of the given kinds. Throws when it is another. */
export function targetOf<Kind extends EventTarget>(event: Event, ...kinds: readonly (new () => Kind)[]): Kind {
  const target = event.target;
  for (const kind of kinds) {
    if (target instanceof kind) {
      return target;
    }
  }
  throw new TypeError(`The event ${event.type} did not come from a ${kinds.map(({ name }) => name).join(' or ')}.`);
}
