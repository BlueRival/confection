// @vitest-environment happy-dom
// The entry for Ember: the arguments of a component on its element.
import { describe, expect, it, vi } from 'vitest';
import { applySettings } from './settings.ts';
import type { Applied } from './settings.ts';

const component = () => {
  const element = document.createElement('a-card');
  const given: Applied['given'] = new Map();
  return { element, use: (args: Applied['args']) => applySettings(element, { args, given }) };
};

describe('the arguments of a component', () => {
  it('are properties of the element, a list as it is', () => {
    const { element, use } = component();
    const rows = [{ id: 1 }];
    use({ heading: 'Offices', rows });
    expect(element).toMatchObject({ heading: 'Offices' });
    expect(Reflect.get(element, 'rows')).toBe(rows);
  });

  it('leave the default alone while they have no value, and take it away again later', () => {
    const { element, use } = component();
    Object.assign(element, { size: 'medium' });
    use({ size: undefined });
    expect(element).toMatchObject({ size: 'medium' });
    use({ size: 'large' });
    use({ size: undefined });
    expect(Reflect.get(element, 'size')).toBeUndefined();
  });

  it('are written only when they change, so what a person typed stays', () => {
    const { element, use } = component();
    use({ value: 'a', label: 'Name' });
    Object.assign(element, { value: 'typed' });
    use({ value: 'a', label: 'Full name' });
    expect(element).toMatchObject({ value: 'typed', label: 'Full name' });
  });

  it('hear an event with one handler at a time', () => {
    const { element, use } = component();
    const [first, second] = [vi.fn<EventListener>(), vi.fn<EventListener>()];
    const send = () => element.dispatchEvent(new Event('cf-before-close'));
    use({ onCfBeforeClose: first });
    send();
    use({ onCfBeforeClose: second });
    send();
    use({ onCfBeforeClose: undefined });
    send();
    expect([first.mock.calls.length, second.mock.calls.length]).toEqual([1, 1]);
  });
});
