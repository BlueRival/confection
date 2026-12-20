import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Link to the main content, shown', html: '<a class="cf-skip-link cf-skip-link--visible" href="#main">Skip to main content</a>' },
  { name: 'Link to the navigation, shown', html: '<a class="cf-skip-link cf-skip-link--visible" href="#navigation">Skip to navigation</a>' },
  {
    name: 'Link to the search, hidden until it has the focus',
    html: '<a class="cf-skip-link" href="#search">Skip to search</a><p>A link to the search is hidden above this line. It shows when the Tab key moves the focus to it.</p>',
  },
];
