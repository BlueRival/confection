// The address forms of the examples: the address that a form shows meets the rules of that form, and an empty form asks for what the country needs.
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { libraryDescriptionSchema } from '../builder/boundaries/library-description.ts';

const LIBRARY = path.resolve(import.meta.dirname, '..', 'dist', 'library.json');
const { examples } = libraryDescriptionSchema.parse(JSON.parse(fs.readFileSync(LIBRARY, 'utf8')));
const forms = examples.filter(({ group }) => group === 'Address Forms');

const rulesSchema = z.record(
  z.string(),
  z.object({ required: z.boolean().optional(), pattern: z.string().optional(), message: z.record(z.string(), z.string()) }),
);
const choicesSchema = z.record(z.string(), z.object({ options: z.array(z.object({ value: z.string(), label: z.string() })) }));

/** The value that each field of the HTML of a form starts with, by the name of the field. */
const answersIn = (html: string): Record<string, string> =>
  Object.fromEntries(
    Array.from(html.matchAll(/<cf-(?:text-input|select) (?<settings>[^>]*)>/gu), ({ groups }) => {
      const settings = groups?.['settings'] ?? '';
      return [/ name="(?<name>[^"]*)"/u.exec(settings)?.groups?.['name'] ?? '', / value="(?<value>[^"]*)"/u.exec(settings)?.groups?.['value'] ?? ''];
    }),
  );

describe.each(forms.map((form) => [form.title, form.samples] as const))('the address form of %s', (_title, [empty, filled]) => {
  const rules = rulesSchema.parse(filled?.settings?.['rules']);
  const problems = (html = ''): string[] => {
    const answers = answersIn(html);
    return Object.entries(rules).flatMap(([name, { required = false, pattern = '.*', message }]) => {
      const answer = answers[name] ?? '';
      if (answer === '') {
        return required ? [message['required'] ?? name] : [];
      }
      return new RegExp(`^(?:${pattern})$`, 'u').test(answer) ? [] : [message['pattern'] ?? name];
    });
  };

  it('accepts the address that it shows', () => {
    expect(problems(filled?.html)).toEqual([]);
  });

  it('asks for every part that the country needs when it is empty', () => {
    const needed = Object.values(rules).filter(({ required }) => required === true);
    expect(needed.length).toBeGreaterThan(1);
    expect(problems(empty?.html)).toEqual(needed.map(({ message }) => message['required']));
  });

  it('has the chosen region in its list', () => {
    const answers = answersIn(filled?.html ?? '');
    const lists = Object.entries(choicesSchema.parse(filled?.inner ?? {}));
    expect(lists.filter(([name, { options }]) => !options.some(({ value }) => value === answers[name])).map(([name]) => name)).toEqual([]);
  });
});

it('shows the forms of many countries', () => {
  expect(forms.length).toBeGreaterThan(15);
});
