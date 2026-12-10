// What a link that opens a new tab says and sets, the same for every item that draws one (the link, the link card, the link list). Components import these from here, so the words and the attributes are in one place.

/** The visually hidden text that names a link that opens a new tab. */
export const NEW_TAB_TEXT = ' (opens in a new tab)';

/** The `target` of a link that opens a new tab. */
export const NEW_TAB_TARGET = '_blank';

/** The name of the icon (shared/icon-paths) that a link that opens a new tab draws inside the link: the external-site icon. */
export const NEW_TAB_ICON = 'external';

/** The `rel` of a link that opens a new tab: the new page gets no access to this one and no referrer. */
export const NEW_TAB_REL = 'noopener noreferrer';

/** The address that the examples of the library give an external link. It is on a reserved example host, so it is another site than any page that shows the example. */
export const EXAMPLE_EXTERNAL_HREF = 'https://example.com/';
