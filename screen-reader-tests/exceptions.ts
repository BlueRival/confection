// What Orca does not say when it reads the contact sheet from start to end, and why that is right, or the same on plain HTML with no component.
// Each entry was checked. A new silent part fails the test until it is fixed, or is entered here with its reason.

/** The samples of which nothing is said, as `element: sample`. */
export const SAYS_NOTHING: Readonly<Record<string, string>> = {
  'alert-banner: Warning that is announced': 'an alert is said when it appears, not when the page is read',
  'avatar: Small, account with no known name': 'the sample gives no name',
  'cell-grid: Five rows by six columns': 'the sample gives no label',
  'error-callout: Form errors list': 'an alert is said when it appears, not when the page is read',
  'error-callout: Single problem with a link': 'an alert is said when it appears, not when the page is read',
  'form-layout: A field that does not fit starts the next line, and the order stays': 'an empty field is said when it has the focus',
  'form-layout: Two columns, with fields that take both': 'an empty field is said when it has the focus',
  'percent-sparkline: MFA sign-ins, decorative': 'decoration',
  'pull-quote: Centered': 'hidden on purpose: it repeats a sentence of the article',
  'pull-quote: With name and role': 'hidden on purpose: it repeats a sentence of the article',
  'pull-quote: Without attribution': 'hidden on purpose: it repeats a sentence of the article',
  'search-input: Search projects': 'an empty field is said when it has the focus',
  'search-input: Small with hidden label': 'an empty field is said when it has the focus',
  'skeleton: The other shapes and layouts': 'a placeholder without a label is decoration',
};

const REGION = 'Orca leaves out the name of a region or a navigation that comes right after a link or a button';
const FRAME = 'Orca reads what is in a frame and leaves out its title; the title is said when the focus comes into the frame';
const FORM = 'Orca leaves out the name of a form of which the first field has a hint';
const CLOSE = 'Orca leaves out a button with only an icon at the end of a message; the button is said when it has the focus';
const NUMBER = 'the number is drawn by the style, and Orca reads the steps in order without it';

/** The parts that are not said, each as the start of `element: sample: role "name"`. */
export const PASSED_OVER: Readonly<Record<string, string>> = {
  'alert-banner: Information with a link: button "Dismiss"': CLOSE,
  'app-footer: Default footer with three columns: region "Site identifier"': REGION,
  'app-footer: Footer without the brand band and with custom meta links: region "Site identifier"': REGION,
  'app-footer: Light footer with two columns: region "Site identifier"': REGION,
  'app-shell: Header, navigation, and footer: region "Site identifier"': REGION,
  'app-shell: Internal tool, light and compact, no navigation: region "Site identifier"': REGION,
  'app-shell: With a supporting pane: region "Site identifier"': REGION,
  'aspect-ratio: A frame of another page, 21 by 9: Iframe "Opening hours"': FRAME,
  'code-block: File with a name: region "Code of settings.json"': REGION,
  'comparison-slide: Three options: region "Comparison of the options"': REGION,
  'comparison-slide: Two options, no recommendation line: region "Comparison of the options"': REGION,
  'comparison-slide: Two options: region "Comparison of the options"': REGION,
  'link: Link past the menu, hidden until the Tab key reaches it: navigation "Reports"': REGION,
  'list-and-detail: No request selected: StaticText "Select a request to see its details."':
    'Orca leaves out an article of which the only text is also its name',
  'page-footer-block: Four link groups with a legal line: region "Site identifier"': REGION,
  'page-footer-block: Two link groups: region "Site identifier"': REGION,
  'period-selection: Custom range: form "Reporting period"': FORM,
  'period-selection: Last 30 days with data: form "Reporting period"': FORM,
  'period-selection: This fiscal year: form "Cloud spend period"': FORM,
  'popover: Open': 'Orca leaves out an open dialog that is not modal; the dialog and its controls are said when they have the focus',
  'ring-progress: Servers patched, large: StaticText "87.9%"': 'Orca says a whole number: 87 percent',
  'table-of-contents: Contents of a printed report, with the page of each section: region "Report, page 2 of 3"': REGION,
  'toast: Error message: button "Close"': CLOSE,
  'toast: Success with an action: button "Close"': CLOSE,
  'toast: Toasts in a region: button "Close"': CLOSE,
  'two-column-slide: Text and text: StaticText "1"': NUMBER,
};
