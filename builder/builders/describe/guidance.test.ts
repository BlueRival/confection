import { describe, expect, it } from 'vitest';
import { parseGuidance } from './guidance.ts';

const SECTIONS = ['When to use', 'When not to use', 'Content rules', 'Accessibility', 'Related items'];
const FILE = 'tabs.guidance.md';
const textOf = (headings: readonly string[], body = '- A line.'): string => headings.map((heading) => `## ${heading}\n\n${body}\n`).join('\n');
const same = (text: string): string => text;

describe('parseGuidance', () => {
  it('gives each section under its own name, without its heading', () => {
    const text = SECTIONS.map((heading, index) => `## ${heading}\n\n- Text ${index}.\n`).join('\n');
    expect(parseGuidance(text, FILE, same)).toEqual({ whenToUse: '- Text 0.', whenNotToUse: '- Text 1.', contentRules: '- Text 2.', accessibility: '- Text 3.', relatedItems: '- Text 4.' });
  });

  it('keeps the paragraphs and the lists inside a section as they are written', () => {
    const body = 'Use it rarely:\n\n- One.\n- Two.\n\n1. First.';
    expect(parseGuidance(textOf(SECTIONS, body), FILE, same).whenToUse).toBe(body);
  });

  it('gives the text in the names of the config', () => {
    const { whenToUse } = parseGuidance(textOf(SECTIONS, 'Use `bx-tabs`.'), FILE, (text) => text.replaceAll('bx-', 'zz-'));
    expect(whenToUse).toBe('Use `zz-tabs`.');
  });

  it('stops at a missing section and names it and the file', () => {
    expect(() => parseGuidance(textOf(SECTIONS.slice(1)), FILE, same)).toThrow(/tabs\.guidance\.md.*"When to use"/);
  });

  it('stops at an empty section', () => {
    expect(() => parseGuidance(textOf(SECTIONS, ''), FILE, same)).toThrow(/tabs\.guidance\.md/);
  });

  it('stops at a section with another name, at one given twice, and at text before the first', () => {
    expect(() => parseGuidance(textOf([...SECTIONS, 'Anatomy']), FILE, same)).toThrow(/tabs\.guidance\.md/);
    expect(() => parseGuidance(textOf([...SECTIONS, 'Accessibility']), FILE, same)).toThrow(/tabs\.guidance\.md/);
    expect(() => parseGuidance(`A title.\n\n${textOf(SECTIONS)}`, FILE, same)).toThrow(/tabs\.guidance\.md/);
  });
});
