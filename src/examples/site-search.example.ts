import type { Example, SampleValue } from '../../spec-support/sample.ts';

const suggestions: SampleValue = [
  {
    group: 'Reports',
    options: [{ value: '#budget-2026', label: 'Budget 2026', hint: 'Yearly planning', icon: 'file' }],
  },
  { group: 'Meetings', options: [{ value: '#budget-review', label: 'Budget review', icon: 'calendar' }] },
  { group: 'Projects', options: [{ value: '#storefront', label: 'Storefront launch', icon: 'folder' }] },
  { group: 'Teams', options: [{ value: '#records-team', label: 'Records team', icon: 'users' }] },
];

// One search form. `inner` is the name of its combobox, which gets the suggestions.
const form = (inner: string, settings: string, button = '<cf-button type="submit" icon-start="search">Search</cf-button>'): string =>
  `<form role="search" action="#search" class="cf-cluster cf-cluster--bottom">
  <cf-combobox data-inner="${inner}" name="q" allow-custom auto-highlight="false" custom-text='See all results for "{text}"' ${settings}></cf-combobox>
  ${button}
</form>`;

export const example: Example = {
  title: 'Site search',
  group: 'Navigation',
  description:
    'The search of a whole site or application, with suggestions while a person types. It is a `combobox` in a form with the role `search`, and a `button` that sends it. `allow-custom` lets the typed text be the value, and `auto-highlight="false"` leaves every suggestion inactive until an arrow key, so Enter sends the query to the results page of the form. Each suggestion holds the address of its page as its value: the page listens for `change`, and goes to the value when it is one of the suggestions. For suggestions from a server, give the combobox a `filter` function; it can also return nothing before the second letter. `custom-text` names the last entry of the list, which sends the query.',
  samples: [
    {
      name: 'With suggestions open',
      html: form('search-open', 'label="Search the portal" value="bud" open'),
      inner: { 'search-open': { options: suggestions } },
    },
    {
      name: 'Empty, with words in the field',
      html: form('search-empty', 'label="Search" placeholder="Reports and projects"'),
      inner: { 'search-empty': { options: suggestions } },
    },
    {
      name: 'Not available',
      html: form(
        'search-off',
        'label="Search" value="quarterly" disabled',
        '<cf-button type="submit" icon-start="search" disabled>Search</cf-button>',
      ),
      inner: { 'search-off': { options: suggestions } },
    },
  ],
};
