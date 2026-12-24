import { describe, expect, it } from 'vitest';
import { fieldChecked, fieldText, targetOf } from './event-target.ts';

class Field extends EventTarget {
  readonly value = 'Spring budget';
  readonly name = 'title';
  readonly checked = true;
}
class Slot extends EventTarget {}

/** The event as a handler on the target reads it. */
function sent(from: EventTarget): Event {
  const event = new Event('press');
  from.dispatchEvent(event);
  return event;
}

describe('targetOf', () => {
  it('gives the target of the event as the kind it is, and stops at one of another kind', () => {
    const slot = new Slot();
    expect(targetOf(sent(slot), Slot)).toBe(slot);
    expect(() => targetOf(sent(slot), Field)).toThrow('The event press did not come from a Field.');
  });
});

describe('the field an event came from', () => {
  it('gives its value, its name, and whether it is checked', () => {
    const event = sent(new Field());
    expect([fieldText(event), fieldText(event, 'name'), fieldChecked(event)]).toEqual(['Spring budget', 'title', true]);
  });

  it('stops at an element that is no field, and at an event nothing sent', () => {
    for (const event of [sent(new Slot()), new Event('press')]) {
      expect(() => fieldText(event)).toThrow('The event press came from an element without the text value.');
      expect(() => fieldChecked(event)).toThrow('The event press did not come from a checkbox.');
    }
  });
});
