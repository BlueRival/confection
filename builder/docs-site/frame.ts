// What every page of the documentation has around its content: the styles, the header with the search and the theme, the menu and the footer. The
// script of the site fills the menu and the search.
import { escaped, outsideLink } from './text.ts';

/** The folder of the site that holds the built library. */
export const LIBRARY = 'library';
const SHEETS = ['fonts/fonts.css', 'components/tokens.css', 'components/elements.css', 'components/icons.css'].map((sheet) => `${LIBRARY}/${sheet}`);
const REPOSITORY = 'https://github.com/BlueRival/confection';
const HOME_PAGE = 'https://bluerival.com/oss/confection';

export interface Page {
  /** The name of the file, which is also its address: every page is in the one folder of the site. */
  readonly file: string;
  readonly title: string;
  readonly description: string;
  readonly content: string;
}

/** An entry of the menu and of the search. */
export interface MenuEntry {
  readonly title: string;
  readonly file: string;
  readonly category: string;
  /** The id of the category on the page of all components. */
  readonly anchor: string;
}

// The theme that a reader chose is set before the page is first drawn, so the page does not change color while it loads.
const THEME = `try { const theme = localStorage.getItem('cf-theme'); if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme; } catch {}`;

/** A whole page. */
export const framed = ({ title, description, content, file }: Page): string => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escaped(title)}${title === 'Confection' ? '' : ' - Confection'}</title>
<meta name="description" content="${escaped(description)}">
<link rel="icon" href="data:,">
${[...SHEETS, 'docs.css'].map((sheet) => `<link rel="stylesheet" href="${sheet}">`).join('\n')}
<script>${THEME}</script>
<script type="module" src="docs.js"></script>
</head>
<body data-page="${file}">
<cf-app-shell>
<cf-app-header slot="header" service-name="Confection" account-name="Documentation" href="index.html">
<cf-global-search slot="search" id="search" label="Search the documentation" placeholder="Button, table, chart"></cf-global-search>
<cf-theme-toggle slot="actions" compact></cf-theme-toggle>
</cf-app-header>
<cf-side-navigation slot="nav" id="menu" label="Documentation" toggle-label="Menu"></cf-side-navigation>
<div class="docs-page">
<noscript><p><a href="components.html">All components</a></p></noscript>
${content}
</div>
<footer slot="footer" class="docs-footer">
<p>Confection is open source, under the MIT license. ${outsideLink(REPOSITORY, 'Source code')} ${outsideLink(HOME_PAGE, 'Home page')}</p>
</footer>
</cf-app-shell>
</body>
</html>
`;
