// How a demo library follows the component that is open in the others. Storybook is a mock here, which can undo a move the way the real one does while it starts.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

type Listener = (event: object) => void;
const PLACE = 'confection-demo-library-place';
const BUTTON = 'components-actions-button--docs';
const START = 'overview--overview';

const mocks = vi.hoisted(() => ({ register: vi.fn(), setConfig: vi.fn() }));
vi.mock('storybook/internal/core-events', () => ({ CURRENT_STORY_WAS_SET: 'set', GLOBALS_UPDATED: 'updated', SET_GLOBALS: 'globals' }));
vi.mock('storybook/manager-api', () => ({ addons: mocks }));
vi.mock('../design-system/storybook/looks.js', () => ({ LOOKS: {} }));
vi.mock('../design-system/storybook/menu.js', () => ({ themeOf: () => ({}) }));

const saved = new Map<string, string>();
const listeners = new Map<string, Listener>();
let isWaiting = true;
let current = START;
let undone = 0;

/** Opens the library, and says that Storybook has set its first story. */
async function start(search = ''): Promise<void> {
  vi.stubGlobal('location', { search });
  vi.resetModules();
  await vi.importActual('./manager.js');
  const api = {
    once: vi.fn(),
    on: (name: string, listener: Listener) => listeners.set(name, listener),
    updateGlobals: vi.fn(),
    getUrlState: () => ({ storyId: current }),
    selectStory: (id: string) => {
      if (undone > 0) {
        undone -= 1;
      } else {
        current = id;
      }
    },
  };
  mocks.register.mock.lastCall?.[1](api);
  listeners.get('set')?.({ storyId: current });
}
const visitorOpens = (id: string): void => {
  saved.set(PLACE, id);
  listeners.get('storage')?.({ key: PLACE, newValue: id });
};

beforeEach(() => {
  vi.useFakeTimers();
  saved.clear();
  listeners.clear();
  [isWaiting, current, undone] = [true, START, 0];
  vi.stubGlobal('sessionStorage', {
    getItem: (key: string) => saved.get(key) ?? null,
    setItem: (key: string, value: string) => saved.set(key, value),
  });
  vi.stubGlobal('frameElement', { classList: { contains: () => isWaiting } });
  vi.stubGlobal('addEventListener', (name: string, listener: Listener) => listeners.set(name, listener));
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('a demo library of the website', () => {
  it('starts at the component that is open in the others, also when Storybook undoes the first moves', async () => {
    saved.set(PLACE, BUTTON);
    undone = 2;
    await start();
    expect(current).toBe(START);
    vi.advanceTimersByTime(1000);
    expect(current).toBe(BUTTON);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('follows to a component that is opened later, and never writes a place while it waits', async () => {
    await start();
    undone = 1;
    visitorOpens(BUTTON);
    listeners.get('set')?.({ storyId: START });
    vi.advanceTimersByTime(1000);
    expect([current, saved.get(PLACE)]).toEqual([BUTTON, BUTTON]);
  });

  it('finishes its move when the visitor chooses it before it is there', async () => {
    await start();
    undone = 2;
    visitorOpens(BUTTON);
    isWaiting = false;
    listeners.get('set')?.({ storyId: START });
    vi.advanceTimersByTime(1000);
    expect([current, saved.get(PLACE)]).toEqual([BUTTON, BUTTON]);
  });

  it('leads the others while it is shown, and stays where the visitor goes', async () => {
    isWaiting = false;
    await start();
    current = BUTTON;
    listeners.get('set')?.({ storyId: BUTTON });
    vi.advanceTimersByTime(1000);
    expect([current, saved.get(PLACE)]).toEqual([BUTTON, BUTTON]);
  });

  it('opens the component that its address names', async () => {
    isWaiting = false;
    saved.set(PLACE, BUTTON);
    current = 'components-content-card--docs';
    await start(`?path=/docs/${current}`);
    expect([current, saved.get(PLACE)]).toEqual(['components-content-card--docs', 'components-content-card--docs']);
  });
});
