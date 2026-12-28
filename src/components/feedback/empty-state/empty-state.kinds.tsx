// What the empty state writes and draws itself when a search found nothing, and when something failed to load.
import { Fragment, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import type { TextKey } from '../../../shared/language/english';
import { textOf } from '../../../shared/language/language';

interface Search {
  readonly host: HTMLElement;
  readonly noun?: string;
  readonly query: string;
  readonly filters: readonly string[];
  readonly searched: string;
  readonly suggestions: readonly string[];
}

interface Failure {
  readonly host: HTMLElement;
  readonly reference: string;
  readonly time: string;
  readonly statusHref: string;
  readonly retrying: boolean;
}

// What a person can try when the page suggests nothing: about the search text first, then about the filters.
const FIXES: Readonly<Record<'query' | 'filters', readonly TextKey[]>> = {
  query: ['checkSpelling', 'shorterTerm', 'differentWord'],
  filters: ['removeAFilter', 'widerFilter', 'checkAccess'],
};
const LONGEST_QUERY = 60;

/** The suggestions of the page, or up to 3 that fit the search and the filters. */
export function fixesFor({ host, query, filters, suggestions }: Search): readonly string[] {
  if (suggestions.length > 0) {
    return suggestions;
  }
  const both = query !== '' && filters.length > 0;
  const keys = [...(query ? FIXES.query.slice(0, both ? 1 : 3) : []), ...(filters.length > 0 ? FIXES.filters.slice(0, both ? 1 : 3) : [])];
  return keys.map((key) => textOf(host, key));
}

/** The title that repeats the search text as it was typed, cut at 60 characters. */
export function renderNoResultsTitle({ host, noun, query, filters }: Search): VNode {
  const key = !query ? 'noneMatchFilters' : filters.length > 0 ? 'noneMatchQueryAndFilters' : 'noneMatchQuery';
  const [before, after] = textOf(host, key, { noun: noun ?? textOf(host, 'results') }).split('{query}');
  const shown = query.length > LONGEST_QUERY ? `${query.slice(0, LONGEST_QUERY)}...` : query;
  return (
    <Fragment>
      {before}
      {query ? (
        <span part="query" class="cf-empty-state__query">
          "{shown}"
        </span>
      ) : null}
      {after}
    </Fragment>
  );
}

/** The sentence that names the filters, or what was searched. */
export function searchedText({ host, filters, searched }: Search): string {
  if (filters.length > 0) {
    return `${filters.join(' and ')}.`;
  }
  return searched ? textOf(host, 'weSearched', { place: searched }) : '';
}

/** The button that clears the search, or the filters when there are some. */
export function renderClear({ host, query, filters }: Search, clear: () => void): VNode {
  const searchOnly = query !== '' && filters.length === 0;
  return (
    <cf-button part="clear" variant={searchOnly ? 'secondary' : 'primary'} onClick={clear}>
      {textOf(host, searchOnly ? 'clearSearch' : 'clearFilters')}
    </cf-button>
  );
}

/** The button that tries again, and the link to the status of the service. */
export function renderRetry({ host, retrying, statusHref }: Failure, retry: () => void): VNode[] {
  const button = (
    <cf-button part="retry" loading={retrying} onClick={retry}>
      {textOf(host, 'tryAgain')}
    </cf-button>
  );
  const link = (
    <cf-button part="status" variant="tertiary" href={statusHref}>
      {textOf(host, 'checkServiceStatus')}
    </cf-button>
  );
  return statusHref ? [button, link] : [button];
}

/** The line with the reference code and the time of the error. */
export function renderReference({ host, reference, time }: Failure): VNode {
  return (
    <p part="reference" class="cf-empty-state__reference">
      <span>{textOf(host, 'referenceCode')}</span>{' '}
      <span part="code" class="cf-empty-state__code">
        {reference}
      </span>
      {time ? [' ', <span>{textOf(host, 'atTime', { time })}</span>] : null}
    </p>
  );
}
