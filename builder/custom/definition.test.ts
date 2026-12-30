import { describe, expect, it } from 'vitest';
import type { JsonValue } from '../pipeline/schemas.ts';
import { parseDefinition, samplesOf } from './definition.ts';

const SAMPLES = [{ name: 'One' }];
const problemsOf = (rest: Readonly<Record<string, JsonValue>>): readonly string[] =>
  parseDefinition({ description: 'A form.', samples: SAMPLES, ...rest }).problems.map(({ path, message }) => `${path}: ${message}`);
const setting = (rest: Readonly<Record<string, JsonValue>>): JsonValue => ({ type: 'text', description: 'Words.', ...rest });

describe('parseDefinition', () => {
  it('fills in what is left out', () => {
    const { definition, problems } = parseDefinition({ description: 'A form.', samples: SAMPLES });
    expect(problems).toEqual([]);
    expect(definition).toEqual({
      description: 'A form.',
      settings: {},
      state: {},
      slots: {},
      events: {},
      stopsEvents: false,
      samples: [{ name: 'One', html: '' }],
    });
    expect(definition && samplesOf('cf-contact', definition)).toMatchObject([{ name: 'One', tag: 'cf-contact' }]);
  });

  it('asks for a description and a sample', () => {
    expect(parseDefinition({ samples: [] }).problems).toEqual([
      expect.objectContaining({ message: expect.stringContaining('description') }),
      expect.objectContaining({ path: 'samples' }),
    ]);
  });

  it('refuses a name of a setting that every element has, or that is no name', () => {
    expect(problemsOf({ settings: { title: setting({}) } })).toEqual(['settings.title: every element has "title" already, so take another name']);
    expect(problemsOf({ settings: { 'page-size': setting({}) } })).toEqual([
      'settings.page-size: "page-size" is not valid: use letters and digits, with a lower case letter first, such as pageSize',
    ]);
  });

  it('refuses a default of another type', () => {
    expect(problemsOf({ settings: { size: setting({ type: 'number', default: 'big' }) } })).toEqual([
      'settings.size.default: is no value of the type "number"',
    ]);
    expect(problemsOf({ settings: { size: setting({ type: 'choices', choices: ['s', 'm'], default: 'xl' }) } })).toEqual([
      'settings.size.default: is no value of the type "choices"',
    ]);
    expect(problemsOf({ settings: { size: setting({ type: 'choices', choices: ['s', 'm'], default: 'm' }) } })).toEqual([]);
  });

  it('asks for the words of choices, and only of choices', () => {
    const message = 'settings.size.choices: a list of words goes with the type "choices", and only with it';
    expect(problemsOf({ settings: { size: setting({ type: 'choices' }) } })).toEqual([message]);
    expect(problemsOf({ settings: { size: setting({ choices: ['s', 'm'] }) } })).toEqual([message]);
  });

  it('refuses a state with the name of a setting, and a sample with a setting that does not exist', () => {
    expect(problemsOf({ settings: { sent: setting({}) }, state: { sent: false } })).toEqual(['state.sent: a setting has this name already']);
    expect(problemsOf({ samples: [{ name: 'One', settings: { topic: 1 } }] })).toEqual([
      'samples.0.settings.topic: the component has no such setting',
    ]);
  });

  it('refuses the name of an event that is not in lower case', () => {
    expect(problemsOf({ events: { pageChange: 'When the page changes.' } })).toEqual([
      'events.pageChange: "pageChange" is not valid: use lower case words with a hyphen between them, such as page-change',
    ]);
  });
});
