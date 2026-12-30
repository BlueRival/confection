import { describe, expect, it } from 'vitest';
import { mistakesIn } from './diagram-check.ts';

const A = { id: 'a', label: 'Shop' };
const B = { id: 'b', label: 'Orders' };
/** Data as it comes from a file or a server, where no type checks it. */
const parsed = (nodes: string, links = '[]') => ({ nodes: JSON.parse(nodes), links: JSON.parse(links) });

describe('the check of the data of a diagram', () => {
  it('finds nothing in data that is right', () => {
    expect(mistakesIn({ nodes: [{ label: 'Zone', border: 'dashed', nodes: [A, B] }], links: [{ from: 'a', to: 'b', line: 'dashed' }] })).toEqual([]);
  });

  it('names a node without a label, and an id that is there twice, at any depth', () => {
    expect(mistakesIn(parsed('[{ "id": "a" }, { "label": "Zone", "nodes": [{ "id": "a", "label": "Shop" }] }]'))).toEqual([
      'The node "a" has no label.',
      'More than one node has the id "a".',
    ]);
  });

  it('names a link to a node that does not exist, with the ids that do', () => {
    expect(mistakesIn({ nodes: [A, B], links: [{ from: 'a', to: 'c' }] })).toEqual([
      'The link from "a" to "c" needs a node with the id "c". The ids are "a", "b".',
    ]);
    expect(mistakesIn({ nodes: [], links: [{ from: 'a', to: 'a' }] })).toEqual([
      'The link from "a" to "a" needs a node with the id "a". The ids are missing.',
    ]);
  });

  it('names a field that does not exist, and a value that a field does not allow', () => {
    const [field, shape, line] = mistakesIn(
      parsed('[{ "id": "a", "label": "Shop", "name": "x", "shape": "circle" }]', '[{ "from": "a", "to": "a", "line": "wavy" }]'),
    );
    expect(field).toMatch(/^The node "Shop" has the field "name", which does not exist\. The fields are "id", "label"/);
    expect(shape).toMatch(/^The node "Shop" has "shape": "circle"\. It can be "box", "pill"/);
    expect(line).toBe('The link from "a" to "a" has "line": "wavy". It can be "solid", "dashed", "dotted".');
  });
});
