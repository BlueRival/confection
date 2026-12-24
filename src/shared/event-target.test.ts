import { describe, expect, it } from 'vitest';
import { targetOf } from './event-target.ts';

class Button extends EventTarget {
  readonly label = 'Save';
}

class Slot extends EventTarget {}

/** The event as a handler on the target reads it. */
function sent(from: EventTarget): Event {
  const seen: Event[] = [];
  from.addEventListener('press', (event) => seen.push(event));
  const event = new Event('press');
  from.dispatchEvent(event);
  return seen[0] ?? event;
}

describe('targetOf', () => {
  it('gives the target of the event as the kind it is', () => {
    expect(targetOf(sent(new Button()), Button).label).toBe('Save');
  });

  it('takes any of several kinds', () => {
    const slot = new Slot();
    expect(targetOf<Button | Slot>(sent(slot), Button, Slot)).toBe(slot);
  });

  it('stops at a target of another kind, and names the event', () => {
    expect(() => targetOf(sent(new Slot()), Button)).toThrow('The event press did not come from a Button.');
  });
});
