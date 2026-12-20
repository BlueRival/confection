// The texts of the languages the library comes with: each has every text of English, with the same values in braces, the plural forms its language
// has, and the spaces English keeps at either end. And the words of each language for a time can be typed.
import { describe, expect, it } from 'vitest';
import { english } from './english';
import { arabic, chinese, hindi, spanish } from './languages';
import type { Text, Texts } from './language';
import { addTexts } from './language';
import { parseTime } from '../times';

const LANGUAGES: Record<string, Texts> = { es: spanish, zh: chinese, hi: hindi, ar: arabic };
const ENGLISH: Texts = english;
// A value English needs for its grammar alone, which another language may leave out: "a" or "an" before a word.
const GRAMMAR_ONLY = new Set(['article']);

const formsOf = (text: Text): string[] => (typeof text === 'string' ? [text] : Object.values(text).filter((words) => words !== undefined));
const namesOf = (words: string): string[] => [...words.matchAll(/\{(\w+)\}/g)].flatMap((match) => (match[1] ? [match[1]] : [])).toSorted();
const otherOf = (text: Text): string => (typeof text === 'string' ? text : text.other);
const kept = (names: string[]): string[] => [...new Set(names.filter((name) => !GRAMMAR_ONLY.has(name)))];

describe.each(Object.entries(LANGUAGES))('the texts in %s', (code, texts) => {
  it('have every key of English, and no other', () => {
    expect(Object.keys(texts).toSorted()).toEqual(Object.keys(ENGLISH).toSorted());
  });

  it('put in the values English puts in, and no other', () => {
    const wrong = Object.entries(ENGLISH).filter(([key, text]) => {
      const own = texts[key];
      if (own === undefined) {
        return true;
      }
      const names = new Set(formsOf(text).flatMap(namesOf));
      const others = formsOf(own).flatMap(namesOf);
      return (
        others.some((name) => !names.has(name) && name !== 'count') || kept(namesOf(otherOf(own))).join() !== kept(namesOf(otherOf(text))).join()
      );
    });
    expect(wrong.map(([key]) => key)).toEqual([]);
  });

  it('give plural forms only for the plural rules of the language, and always "other"', () => {
    const rules = new Set<string>(new Intl.PluralRules(code).resolvedOptions().pluralCategories);
    const wrong = Object.entries(texts).filter(([, text]) => typeof text !== 'string' && Object.keys(text).some((form) => !rules.has(form)));
    expect(wrong.map(([key]) => key)).toEqual([]);
  });

  it('keep the spaces that English keeps at the start and the end, and have no empty text', () => {
    const edges = (words: string): string => `${words.startsWith(' ') ? 'start' : ''}${words.endsWith(' ') ? 'end' : ''}`;
    const wrong = Object.entries(ENGLISH).filter(([key, text]) => {
      const own = texts[key];
      return own === undefined || formsOf(own).some((words) => words.trim() === '' || edges(words) !== edges(otherOf(text)));
    });
    expect(wrong.map(([key]) => key)).toEqual([]);
  });

  it('let a time be typed with its words for noon and midnight', () => {
    addTexts(code, texts);
    expect(parseTime(otherOf(texts.noon ?? ''), code).value).toBe('12:00');
    expect(parseTime(otherOf(texts.midnight ?? ''), code).value).toBe('00:00');
  });
});
