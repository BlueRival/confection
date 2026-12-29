// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { pathFrom, watchPresses } from './outside-press.ts';

type Path = readonly EventTarget[];

const stops: (() => void)[] = [];
/** The paths of the presses that a watcher was told about, from the time it starts. */
const watched = (): Path[] => {
  const paths: Path[] = [];
  stops.push(watchPresses((path) => paths.push(path)));
  return paths;
};
const put = (html: string): void => {
  document.body.innerHTML = html;
};
const found = (selector: string): HTMLElement => {
  const element = document.body.querySelector<HTMLElement>(selector);
  if (element === null) {
    throw new Error(`The page has no ${selector}.`);
  }
  return element;
};
/** Whether a path starts with these elements, one by one. Elements are compared as themselves, not by what they hold. */
const startsWith = (path: Path | undefined, elements: readonly (EventTarget | null)[]): boolean[] =>
  elements.map((element, index) => path?.[index] === element);
const press = (on: EventTarget): boolean => on.dispatchEvent(new Event('pointerdown', { bubbles: true, composed: true }));
/** The focus goes into a frame, as after a press inside it: the frame is the focused element and the window loses the focus. */
const pressInFrame = (frame: HTMLElement | null | undefined): void => {
  window.dispatchEvent(new Event('blur'));
  // Firefox names the frame as the focused element only after the event.
  frame?.focus();
  vi.runAllTimers();
};

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  vi.useRealTimers();
  for (const stop of stops.splice(0)) {
    stop();
  }
  document.body.innerHTML = '';
});

describe('pathFrom', () => {
  it('lists an element and what holds it, out to the page', () => {
    put('<section><p><b id="start"></b></p></section>');
    const path = pathFrom(found('#start'));
    expect(startsWith(path, [found('#start'), found('p'), found('section'), document.body])).toEqual([true, true, true, true]);
    expect(path.at(-1)).toBe(document);
  });

  it('goes through a shadow root to the element that has it', () => {
    put('<div id="host"></div>');
    const root = found('#host').attachShadow({ mode: 'open' });
    root.innerHTML = '<span><i></i></span>';
    const start = root.querySelector('i');
    expect(startsWith(start === null ? [] : pathFrom(start), [start, root.querySelector('span'), root, found('#host')])).toEqual([
      true,
      true,
      true,
      true,
    ]);
  });

  it('goes through the slot that shows an element', () => {
    put('<div id="host"><b id="start"></b></div>');
    const root = found('#host').attachShadow({ mode: 'open' });
    root.innerHTML = '<section><slot></slot></section>';
    // The page of the tests does not say which slot shows an element, so a mock of that setting says it here. The browsers say it themselves.
    Object.defineProperty(found('#start'), 'assignedSlot', { value: root.querySelector('slot') });
    const shown = [found('#start'), root.querySelector('slot'), root.querySelector('section'), root, found('#host')];
    expect(startsWith(pathFrom(found('#start')), shown)).toEqual([true, true, true, true, true]);
  });
});

describe('watchPresses', () => {
  it('tells of a press in the page, with the elements from the pressed one outward', () => {
    put('<main><button></button></main>');
    const paths = watched();
    press(found('button'));
    expect(paths).toHaveLength(1);
    expect(startsWith(paths[0], [found('button'), found('main'), document.body])).toEqual([true, true, true]);
  });

  it('tells of a press that a handler of the page stops on its way up', () => {
    put('<main><button></button></main>');
    found('main').addEventListener('pointerdown', (event) => event.stopPropagation());
    const paths = watched();
    press(found('button'));
    expect(paths).toHaveLength(1);
  });

  it('tells of a press inside a frame of the page, as a press on the frame', () => {
    put('<main><iframe srcdoc="<p>A page</p>"></iframe></main>');
    const paths = watched();
    pressInFrame(found('iframe'));
    expect(paths).toHaveLength(1);
    expect(startsWith(paths[0], [found('iframe'), found('main'), document.body])).toEqual([true, true, true]);
  });

  it('tells of a press inside a frame that is in a shadow root, with the element that has the root', () => {
    put('<div id="host"></div>');
    const root = found('#host').attachShadow({ mode: 'open' });
    root.innerHTML = '<iframe srcdoc="<p>A page</p>"></iframe>';
    const paths = watched();
    pressInFrame(root.querySelector('iframe'));
    expect(paths[0]?.includes(found('#host'))).toBe(true);
  });

  it('tells nothing when the window loses the focus to another window', () => {
    put('<main><button></button><iframe srcdoc="<p>A page</p>"></iframe></main>');
    const paths = watched();
    found('button').focus();
    window.dispatchEvent(new Event('blur'));
    vi.runAllTimers();
    expect(paths).toEqual([]);
  });

  it('tells nothing of a press on something else than the pointer going down', () => {
    put('<main><button></button></main>');
    const paths = watched();
    found('button').dispatchEvent(new Event('click', { bubbles: true }));
    found('button').dispatchEvent(new Event('blur'));
    expect(paths).toEqual([]);
  });

  it('tells every watcher, each of its own', () => {
    put('<main><button></button></main>');
    const [first, second] = [watched(), watched()];
    press(found('button'));
    expect([first.length, second.length]).toEqual([1, 1]);
  });

  it('tells nothing more after it was stopped, and the other watchers go on', () => {
    put('<main><button></button><iframe srcdoc="<p>A page</p>"></iframe></main>');
    const paths: Path[] = [];
    const stop = watchPresses((path) => paths.push(path));
    const others = watched();
    stop();
    press(found('button'));
    pressInFrame(found('iframe'));
    expect(paths).toEqual([]);
    expect(others).toHaveLength(2);
  });

  it('tells nothing of a press inside a frame when it was stopped right after the press', () => {
    put('<main><iframe srcdoc="<p>A page</p>"></iframe></main>');
    const paths: Path[] = [];
    const stop = watchPresses((path) => paths.push(path));
    window.dispatchEvent(new Event('blur'));
    found('iframe').focus();
    stop();
    vi.runAllTimers();
    expect(paths).toEqual([]);
  });

  it('can be stopped twice', () => {
    const stop = watchPresses(() => undefined);
    stop();
    expect(stop).not.toThrow();
  });
});
