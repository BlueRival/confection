## When to use

- Show how a value differs between places: orders by country, stores by state, deliveries on time by county.
- Let a reader go from the whole to a part: from the world to a country, and from a country to its regions.
- Show where the largest cities of a country lie.

### Get the maps

1. Copy the files of the places you show from https://github.com/BlueRival/confection-geography into your own project. Your application must not load them from GitHub.
2. Load them in your page, and give them to the component in `maps`, each under its id: `world`, or the code of the country in capitals.
3. Give the values in `data`, one list for all maps: `{ id: 'US', value: 9800 }` for a country, `{ id: 'US-CA', value: 900 }` for a region. The ids are those in the map files.

```js
const load = async (file) => (await fetch(`/maps/${file}.json`)).json();
map.maps = { world: await load('world') };
map.data = [{ id: 'US', value: 9800 }];

// Load the map of a country when a person chooses it.
map.addEventListener('cf-region-open', async ({ detail }) => {
  map.maps = { ...map.maps, [detail.id]: await load(detail.id.toLowerCase()) };
  map.place = detail.id;
});
```

Parts of a country that lie far from the rest, such as Alaska and Hawaii, stand in frames under the map. The `insets` of a map file name them.

## When not to use

- Comparing exact values or ranking places: use `horizontal-bar-chart`.
- The US states when small ones matter as much as large ones: use `choropleth-map`, which gives each state a tile of the same size.
- Counts that only follow how many people live in a place. Show a rate, such as orders for each 1,000 people.
- Finding a way, measuring a distance, or a map with streets. The outlines are simplified.
- A statement about a border. The map files follow ISO 3166, and carry no warranty.

## Content rules

1. The `label` says what is mapped, the unit, and the period: "Orders by country, 2026".
2. The `summary` is one sentence with a figure.
3. Say in the summary when places have no data, and why if it is known.
4. Show at most 10 cities. A city keeps its mark but loses its name when there is no room beside it.
5. Name the source of the map near it when its license asks for that. Each map file lists its sources.

## Accessibility

- 1.1.1 Non-text content: the drawing is `aria-hidden`. The `summary` states the finding, the data table holds every region and its value, and a text names the cities.
- 1.4.1 Use of color: the legend names each class. The tooltip and the table state every value. A region with no value has an outline of its own.
- 1.4.11 Non-text contrast: the active region has an outline in the color of the text.
- 2.1.1 Keyboard: the arrow keys read each region by name, Enter opens it, and the button leads back.
- 2.4.3 Focus order: after the way back, the focus is on the map.
- 4.1.3 Status messages: the name of the map that shows is a status, so a change of map is announced.

## Related items

- `choropleth-map`: the US states as equal tiles.
- `horizontal-bar-chart`: ranking places.
- `chart-with-table-fallback`: the rules for the summary and the data table.
- `chart-axis`, `chart-tooltip`, `chart-data-table`, `legend`, `back-link`: the parts it reuses.
