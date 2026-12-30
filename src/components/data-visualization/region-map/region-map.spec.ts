import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import type { SampleValue } from '../../../../spec-support/sample.ts';
import { allInside, click, heard, inside, press, textsOf } from '../../../../spec-support/user.ts';
import './region-map.tsx';
import { drawMap, largestCities } from './region-map.drawing.ts';
import { loadMap } from './region-map.folder.ts';
import { samples } from './region-map.samples.ts';
import type { MapFeature, MapFile, Place } from './region-map.types.ts';

const box = (west: number, south: number, east: number, north: number): Place[] => [
  [west, south],
  [east, south],
  [east, north],
  [west, north],
  [west, south],
];
const land = (id: string, name: string, ...boxes: Place[][]): MapFeature => ({
  type: 'Feature',
  properties: { type: 'region', id, name },
  geometry: { type: 'MultiPolygon', coordinates: boxes.map((one) => [one]) },
});
const city = (id: number, population: number, place: Place): MapFeature => ({
  type: 'Feature',
  properties: { type: 'city', id, name: `City ${id}`, population },
  geometry: { type: 'Point', coordinates: place },
});
const mapOf = (name: string, ...features: MapFeature[]): MapFile => ({ type: 'FeatureCollection', name, features });

const asSetting = (map: MapFile): SampleValue => z.json().parse(map);

const WORLD = mapOf('World', land('B', 'Beta', box(10, 0, 20, 10)), land('A', 'Alpha', box(0, 0, 10, 10)));
const ALPHA = mapOf(
  'Alpha',
  land('A-1', 'North', box(0, 5, 10, 10)),
  land('A-2', 'South', box(0, 0, 10, 5)),
  city(1, 50, [2, 2]),
  city(2, 900, [8, 8]),
);
const SETTINGS = {
  label: 'Orders',
  maps: { world: asSetting(WORLD), A: asSetting(ALPHA) },
  data: [
    { id: 'A', value: 10 },
    { id: 'A-1', value: 4 },
  ],
};
const SIZE = { width: 606, tallest: 1000, cities: 0 };

const framesWith = (insets: [number, number, number, number][]): number => drawMap({ ...WORLD, insets }, SIZE).frames.length;
const live = (host: HTMLElement): string => textsOf(host, '[aria-live="polite"]').join('');
const names = (host: HTMLElement): readonly string[] => textsOf(host, 'tbody th');

describe('the drawing of a map', () => {
  it('gives neighbors the same border, and lists the regions by name', () => {
    const { regions } = drawMap(WORLD, SIZE);
    expect(regions.map(({ name }) => name)).toEqual(['Alpha', 'Beta']);
    const [alpha, beta] = regions.map(({ path }) => path.match(/[\d.]+(?=,)/gu)?.map(Number) ?? []);
    expect(Math.max(...(alpha ?? []))).toBe(Math.min(...(beta ?? [])));
  });

  it('draws the parts far away in frames under the rest, which is larger then', () => {
    const near = land('N', 'Near', box(0, 0, 10, 10));
    const far = land('F', 'Far', box(-180, 0, -170, 10), box(170, 0, 180, 10));
    const whole = drawMap(mapOf('Both', near, far, city(1, 5, [175, 5])), { ...SIZE, tallest: 400 });
    const apart = drawMap({ ...mapOf('Both', near, far, city(1, 5, [175, 5])), insets: [[165, -5, -165, 15]] }, { ...SIZE, tallest: 400, cities: 1 });
    expect([whole.frames, apart.frames.length]).toEqual([[], 1]);
    const [frame] = apart.frames;
    const [first, second] = apart.regions;
    expect([first?.name, second?.name]).toEqual(['Far', 'Near']);
    expect(first?.middle[1]).toBeGreaterThan(frame?.y ?? Number.NaN);
    expect(apart.cities[0]?.y).toBeGreaterThan(frame?.y ?? Number.NaN);
    expect(second?.middle[1]).toBeLessThan(frame?.y ?? Number.NaN);
    expect(areaOf(second?.path ?? '')).toBeGreaterThan(4 * areaOf(whole.regions[1]?.path ?? ''));
    expect(apart.height).toBeLessThanOrEqual(400);
    const [named] = apart.cities;
    expect(named?.label?.x).toBeLessThan((frame?.x ?? 0) + (frame?.width ?? 0));
  });

  it('leaves out the name of a city that is wider than its frame', () => {
    const far = { ...city(1, 5, [175, 5]), properties: { type: 'city', id: 1, name: 'A city with a long name', population: 5 } } as const;
    const map = {
      ...mapOf('Both', land('N', 'Near', box(0, 0, 40, 10)), land('F', 'Far', box(170, 0, 180, 10)), far),
      insets: [[165, -5, 180, 15]],
    } as const;
    expect(drawMap(map, { ...SIZE, tallest: 400, cities: 1 }).cities[0]?.label).toBeNull();
  });

  it('draws a map whose boxes hold nothing, or everything, in one part', () => {
    expect([framesWith([[50, 50, 60, 60]]), framesWith([[-10, -10, 30, 30]])]).toEqual([0, 0]);
  });

  it('keeps a country on both sides of the date line in one piece', () => {
    const { regions, height } = drawMap(mapOf('Islands', land('E', 'East', box(-180, 0, -170, 10)), land('W', 'West', box(170, 0, 180, 10))), SIZE);
    expect(regions.map(({ middle: [x] }) => x > 303)).toEqual([true, false]);
    expect(height).toBeGreaterThan(280);
  });

  it('gives places of the same area the same area on a map of the world', () => {
    // Two bands around the globe that are equally large: from 0 to 30 degrees, and from 30 to 90.
    const { regions, height } = drawMap(mapOf('World', ...bands()), SIZE);
    const [low = 0, high = 0] = regions.map(({ path }) => areaOf(path));
    expect(Math.abs(low / high - 1)).toBeLessThan(0.01);
    expect(height).toBeLessThan(320);
  });

  it('is never taller than it may be, and is empty without an outline or without a width', () => {
    expect(drawMap(WORLD, { ...SIZE, tallest: 100 }).height).toBeLessThanOrEqual(100);
    expect(drawMap(mapOf('Nothing'), SIZE).regions).toEqual([]);
    expect(drawMap(WORLD, { ...SIZE, width: 0 }).regions).toEqual([]);
  });

  it('takes an outline that is one polygon, and one without a size', () => {
    const { regions } = drawMap(WORLD, SIZE);
    const single = WORLD.features.map((one): MapFeature =>
      one.geometry.type === 'MultiPolygon' ? { ...one, geometry: { type: 'Polygon', coordinates: one.geometry.coordinates[0] ?? [] } } : one,
    );
    expect(drawMap(mapOf('World', ...single), SIZE).regions).toEqual(regions);
    expect(drawMap(mapOf('Dot', land('D', 'Dot', box(5, 5, 5, 5))), SIZE).regions.map(({ middle }) => middle)).toEqual([[303, 3]]);
  });

  it('puts a city without a number of people last', () => {
    const { properties, ...rest } = city(3, 0, [5, 5]);
    const { population: _, ...unknown } = properties;
    const map = mapOf('Alpha', { ...rest, properties: unknown }, city(4, 10, [6, 6]), { ...rest, properties: { ...unknown, id: 5 } });
    expect(largestCities(map, 3).map((one) => one.properties.id)).toEqual([4, 3, 5]);
  });

  it('marks the largest cities', () => {
    expect(largestCities(ALPHA, 1).map(({ properties }) => properties.name)).toEqual(['City 2']);
    expect(drawMap(ALPHA, { ...SIZE, cities: 5 }).cities).toHaveLength(2);
  });

  it('puts the names of cities close together on different sides, and leaves out a name without room', () => {
    const near = Array.from({ length: 6 }, (_, i) => city(i, 100 - i, [5 + i / 100, 5]));
    const { cities } = drawMap(mapOf('Alpha', land('A', 'Alpha', box(0, 0, 10, 10)), ...near), { ...SIZE, cities: 6 });
    expect(cities.map(({ label }) => label?.anchor)).toEqual(['start', 'end', 'middle', 'middle', undefined, undefined]);
  });
});

function bands(): MapFeature[] {
  const around = Array.from({ length: 361 }, (_, i) => i - 180);
  const band = (south: number, north: number): Place[] => {
    const side = Array.from({ length: north - south + 1 }, (_, i) => south + i);
    return [
      ...around.map((x): Place => [x, south]),
      ...side.map((y): Place => [180, y]),
      ...around.toReversed().map((x): Place => [x, north]),
      ...side.toReversed().map((y): Place => [-180, y]),
    ];
  };
  return [land('low', 'A low band', band(0, 30)), land('high', 'The high band', band(30, 90))];
}

function areaOf(path: string): number {
  const points = [...path.matchAll(/([\d.]+),([\d.]+)/gu)].map(([, x, y]) => [Number(x), Number(y)] as const);
  return Math.abs(points.reduce((sum, [x, y], i) => sum + x * (points[i + 1]?.[1] ?? y) - (points[i + 1]?.[0] ?? x) * y, 0) / 2);
}

const hint = (host: HTMLElement): string => textsOf(host, '.cf-region-map__hint').join('');
const open = (host: HTMLElement, at: number): Promise<Event> => click(allInside(host, '[part~="region"]')[at] ?? host);

describe('region-map', () => {
  it('opens the map of a region with Enter, tells the page, and leads back with the focus on the map', async () => {
    const host = await mountElement('cf-region-map', SETTINGS);
    const opened = heard(host, 'cf-open');
    const plot = inside(host, '[part="plot"]');
    await press(plot, 'ArrowRight');
    expect(live(host)).toBe('Alpha: 10');
    await press(plot, 'Enter');
    expect([names(host), textsOf(host, '.cf-region-map__name'), opened]).toEqual([['North', 'South'], ['Alpha'], [{ id: 'A', name: 'Alpha' }]]);
    const back = inside(host, '[part="back"]');
    expect(back.textContent).toBe('Back to World');
    back.click();
    await rendered();
    expect([names(host), allInside(host, '[part="back"]').length]).toEqual([['Alpha', 'Beta'], 0]);
    expect(host.shadowRoot?.activeElement?.getAttribute('part')).toBe('plot');
  });

  it('opens a region with a click, and stays when the page has no map of it', async () => {
    const host = await mountElement('cf-region-map', SETTINGS);
    const opened = heard(host, 'cf-open');
    allInside(host, '[part~="region"]')[1]?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await rendered();
    expect([names(host), opened]).toEqual([['Alpha', 'Beta'], [{ id: 'B', name: 'Beta' }]]);
  });

  it('says that a region can be chosen only when a map of one is there', async () => {
    const invitation = 'Choose a region to open its map.';
    const host = await mountElement('cf-region-map', SETTINGS);
    expect(textsOf(host, '.cf-region-map__hint')).toEqual([invitation]);
    const alone = await mountElement('cf-region-map', { ...SETTINGS, maps: { world: asSetting(WORLD) } });
    expect(textsOf(alone, '.cf-region-map__hint')).toEqual(['']);
  });

  it('colors a region by its value, and gives a region without one a look and an entry of the legend', async () => {
    const host = await mountElement('cf-region-map', SETTINGS);
    expect(allInside(host, '[part~="region"]').map((one) => one.classList.contains('cf-region-map__region--empty'))).toEqual([false, true]);
    expect(textsOf(host, '.cf-legend__label').at(-1)).toBe('No data');
  });

  it('names the largest cities also for a screen reader', async () => {
    const host = await mountElement('cf-region-map', { ...SETTINGS, place: 'A', cities: 1 });
    expect(textsOf(host, '[part="city"]')).toEqual(['City 2']);
    expect(textsOf(host, '.cf-visually-hidden-text')).toContain('The largest cities: City 2.');
  });

  it('draws nothing, and does not fail, for a place without a map', async () => {
    const host = await mountElement('cf-region-map', { place: 'nowhere' });
    expect(names(host)).toEqual([]);
  });

  describe('with a folder of map files', () => {
    const FILES: Readonly<Record<string, MapFile>> = {
      '/maps/world.json': mapOf(
        'World',
        land('FR', 'France', box(0, 0, 10, 10)),
        land('ES', 'Spain', box(10, 0, 20, 10)),
        land('X-1', 'No country', box(20, 0, 30, 10)),
      ),
      '/maps/fr.json': mapOf('France', land('FR-A', 'North', box(0, 5, 10, 10)), land('FR-B', 'South', box(0, 0, 10, 5))),
    };
    const asked: string[] = [];

    beforeEach(() => {
      asked.length = 0;
      vi.stubGlobal('fetch', async (address: string): Promise<Response> => {
        asked.push(address);
        const file = FILES[address];
        return file ? Response.json(file) : new Response('Not found', { status: 404 });
      });
    });
    afterEach(() => vi.unstubAllGlobals());

    it('loads the world, and then the map of the country that a person opens, once', async () => {
      const host = await mountElement('cf-region-map', { label: 'Orders', folder: '/maps/' });
      await vi.waitFor(() => expect(names(host)).toEqual(['France', 'No country', 'Spain']));
      expect(hint(host)).toBe('Choose a region to open its map.');
      expect(allInside(host, '.cf-region-map__region--opens')).toHaveLength(2);
      await open(host, 0);
      await vi.waitFor(() => expect(names(host)).toEqual(['North', 'South']));
      expect(hint(host)).toBe('');
      await click(inside(host, '[part="back"]'));
      await open(host, 0);
      await vi.waitFor(() => expect(names(host)).toEqual(['North', 'South']));
      expect(asked).toEqual(['/maps/world.json', '/maps/fr.json']);
    });

    it('keeps the map, and says so, when the map of a country does not load', async () => {
      const host = await mountElement('cf-region-map', { label: 'Orders', folder: '/maps' });
      await vi.waitFor(() => expect(names(host)).toHaveLength(3));
      await open(host, 2);
      await vi.waitFor(() => expect(hint(host)).toBe('This map could not be loaded: Spain. Try again.'));
      expect(names(host)).toHaveLength(3);
      await open(host, 1);
      expect(hint(host)).toBe('Choose a region to open its map.');
    });

    it('shows the last country that a person chose, whichever map comes first', async () => {
      const waiting = new Map<string, () => void>();
      const answer = globalThis.fetch;
      vi.stubGlobal('fetch', async (address: string): Promise<Response> => {
        await new Promise<void>((done) => {
          waiting.set(address, done);
        });
        return answer(address);
      });
      const host = await mountElement('cf-region-map', {
        label: 'Orders',
        folder: '/maps',
        maps: { world: asSetting(FILES['/maps/world.json'] ?? WORLD) },
      });
      await open(host, 0);
      expect(hint(host)).toBe('Loading the map: France');
      await open(host, 2);
      waiting.get('/maps/fr.json')?.();
      await rendered();
      expect(hint(host)).toBe('Loading the map: Spain');
      waiting.get('/maps/es.json')?.();
      await vi.waitFor(() => expect(hint(host)).toContain('could not be loaded'));
      expect(names(host)).toHaveLength(3);
    });

    it('loads the map of the place that the page sets, and starts again with another folder', async () => {
      const host = await mountElement('cf-region-map', { label: 'Orders', folder: '/maps', place: 'FR' });
      await vi.waitFor(() => expect(names(host)).toEqual(['North', 'South']));
      Object.assign(host, { folder: '/none' });
      await vi.waitFor(() => expect(hint(host)).toBe('This map could not be loaded: Orders. Try again.'));
      expect(asked).toEqual(['/maps/fr.json', '/none/fr.json']);
    });

    it('takes a file that holds no map, and a folder out of reach, as a map that did not load', async () => {
      vi.stubGlobal('fetch', () => Promise.resolve(Response.json(null)));
      expect(await loadMap('/maps', 'fr.json')).toBeUndefined();
      vi.stubGlobal('fetch', () => Promise.reject(new TypeError('Failed to fetch')));
      expect(await loadMap('/maps', 'fr.json')).toBeUndefined();
    });
  });

  checkReading(samples, { keepsPlaces: true });
});

// The samples have 5 or 3 classes of values. The even steps of the ramp color maps with 2, 4 or 6 classes, and the outline marks the region that is read.
const NOT_IN_SAMPLES = [2, 4, 6, 8].flatMap((step) => [`cf-region-map__key--b${step}`, `cf-region-map__region--b${step}`]);
checkContract(import.meta.dirname, samples, {
  parts: ['tooltip', 'back'],
  settings: ['cities', 'folder'],
  classes: [...NOT_IN_SAMPLES, 'cf-region-map__outline'].toSorted(),
});
