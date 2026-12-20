import type { QueryPart } from './search-results-page.types';

// The words of a query. A result marks each of them in its title and its snippet.
const words = (query: string): string[] => query.toLowerCase().split(/\s+/).filter(Boolean);

// The text split into the parts that match a query word and the parts between them. A matched word is marked in bold with a
// background, so the match does not rely on color alone.
export const splitByQuery = (text: string, query: string): QueryPart[] => {
  const terms = words(query).map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!terms.length) {
    return [{ text, match: false }];
  }
  return text.split(new RegExp(`(${terms.join('|')})`, 'gi')).map((part, i) => ({ text: part, match: i % 2 === 1 }));
};

// The value of the control that sent the event, as a text.
export const targetValue = (event: Event): string => {
  const value: unknown = event.target === null ? undefined : Reflect.get(event.target, 'value');
  return typeof value === 'string' ? value : '';
};
