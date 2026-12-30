## When to use

- Show how a value differs between places: orders by country, stores by state, deliveries on time by county.
- Let a reader go from the whole to a part: from the world to a country, and from a country to its regions.
- Show where the largest cities of a country lie.

### Get the maps

1. Copy the files in `data` of https://github.com/BlueRival/confection-geography into a folder of your own site. Your application must not load them from GitHub.
2. Name that folder in `folder`. The map starts with the world, and loads the map of a country when a person opens it.
3. Give the values in `data`, one list for all maps: `{ id: 'US', value: 9800 }` for a country, `{ id: 'US-CA', value: 900 }` for a region. The ids are those in the map files.

```html
<cf-region-map label="Orders by country, 2026" folder="/maps"></cf-region-map>
```

```js
document.querySelector('cf-region-map').data = [{ id: 'US', value: 9800 }];
```

A country opens into its own first level: the states of Brazil, the provinces of Canada, the counties of Kenya. 36 small territories, such as Aruba and Monaco, have
no parts in the source of the maps, and open as one region. In about a quarter of the countries the regions may be out of date: the `note` in the file says so.

For a level below that, such as the counties of a state, load the map yourself and add it to `maps` under the id of the region. The event `cf-open` says which region
a person chose.

Parts of a country that lie far from the rest, such as Alaska and Hawaii, stand in frames under the map. The `insets` of a map file name them.

## When not to use

- Comparing exact values or ranking places: use `chart` with horizontal bars.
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
- 4.1.3 Status messages: the name of the map that shows is a status, so a change of map is announced. So is a map that is loading, or that did not load.

## Related items

- `chart`: ranking places.
- `legend`: the key that it draws.
