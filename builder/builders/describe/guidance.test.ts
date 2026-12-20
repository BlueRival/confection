import { describe, expect, it } from 'vitest';
import { guidanceProblems, parseGuidance } from './guidance.ts';

const SECTIONS = ['When to use', 'When not to use', 'Content rules', 'Accessibility', 'Related items'];
const textOf = (headings: readonly string[], body = '- A line.'): string => headings.map((heading) => `## ${heading}\n\n${body}\n`).join('\n');
const same = (text: string): string => text;

describe('parseGuidance', () => {
  it('gives each section under its own name, without its heading', () => {
    const text = SECTIONS.map((heading, index) => `## ${heading}\n\n- Text ${index}.\n`).join('\n');
    expect(parseGuidance(text, same)).toEqual({
      whenToUse: '- Text 0.',
      whenNotToUse: '- Text 1.',
      contentRules: '- Text 2.',
      accessibility: '- Text 3.',
      relatedItems: '- Text 4.',
    });
  });

  it('keeps the paragraphs and the lists inside a section as they are written', () => {
    const body = 'Use it rarely:\n\n- One.\n- Two.\n\n1. First.';
    expect(parseGuidance(textOf(SECTIONS, body), same)?.whenToUse).toBe(body);
  });

  it('gives the text in the names of the config', () => {
    const guidance = parseGuidance(textOf(SECTIONS, 'Use `cf-tabs`.'), (text) => text.replaceAll('cf-', 'zz-'));
    expect(guidance?.whenToUse).toBe('Use `zz-tabs`.');
  });

  it('gives nothing for a text with a problem, and does not stop', () => {
    expect(parseGuidance(textOf(SECTIONS.slice(1)), same)).toBeUndefined();
  });
});

describe('guidanceProblems', () => {
  it('finds none in a text with each section once', () => {
    expect(guidanceProblems(textOf(SECTIONS))).toEqual([]);
  });

  it('names a missing section, an empty one, one given twice and one with another name', () => {
    expect(guidanceProblems(textOf(SECTIONS.slice(1)))).toEqual(['the section "When to use" is missing']);
    expect(guidanceProblems(textOf(SECTIONS).replace('- A line.', ''))).toEqual(['the section "When to use" is empty']);
    expect(guidanceProblems(textOf([...SECTIONS, 'Accessibility']))).toEqual(['the section "Accessibility" is there 2 times']);
    expect(guidanceProblems(textOf([...SECTIONS, 'Anatomy']))).toEqual(['the section "Anatomy" is not a section of guidance']);
  });

  it('finds text before the first section', () => {
    expect(guidanceProblems(`A title.\n\n${textOf(SECTIONS)}`)).toEqual(['there is text before the first section']);
  });

  it('gives every problem of a text, not only the first', () => {
    expect(guidanceProblems(`A title.\n\n${textOf(['Anatomy', ...SECTIONS.slice(2)])}`)).toHaveLength(4);
  });
});
