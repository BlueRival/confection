// The map files in a folder of the page, as https://github.com/BlueRival/confection-geography names them: the world, and one file for each country.
import type { MapFile } from './region-map.types';

/** The name of the file with the map of a place: `world.json`, or the code of the country, such as `us.json`. Other places have no file with a known name. */
export function fileOf(id: string): string | undefined {
  return id === 'world' || /^[A-Z]{2}$/u.test(id) ? `${id.toLowerCase()}.json` : undefined;
}

const isMap = (content: MapFile | null): content is MapFile => Array.isArray(content?.features);

/** Loads the map of a place. Gives nothing when the folder has no such file, or when the file holds no map. */
export async function loadMap(folder: string, file: string): Promise<MapFile | undefined> {
  try {
    const answer = await fetch(`${folder.replace(/\/+$/u, '')}/${file}`);
    const content: MapFile | null = answer.ok ? await answer.json() : null;
    return isMap(content) ? content : undefined;
  } catch {
    return undefined;
  }
}
