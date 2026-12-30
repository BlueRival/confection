// The identifier row at the foot of a page, which the app footer and the page footer block draw: the name of the account, the standard
// links and the statement. Its styles are in site-identifier.css. What a footer puts inside the part comes before the name, such as a logo.
import { h } from '@stencil/core';
import type { FunctionalComponent } from '@stencil/core';
import { identifierLinks, officialStatement } from './identifier-links';
import type { IdentifierLink } from './identifier-links';
import { textOf } from './language/language';

interface SiteIdentifierProps {
  /** The element of the footer, for the language of the page. */
  host: HTMLElement;
  account: string;
  /** The links of the row. Without them, the four standard links. */
  links?: IdentifierLink[];
}

export const SiteIdentifier: FunctionalComponent<SiteIdentifierProps> = ({ host, account, links }, children) => (
  <section class="cf-site-identifier" aria-label={textOf(host, 'siteIdentifier')}>
    <div class="cf-container">
      <div class="cf-site-identifier__inner">
        <div class="cf-site-identifier__identity">
          {children}
          <p class="cf-site-identifier__account">{account}</p>
        </div>
        <ul class="cf-site-identifier__links">
          {(links ?? identifierLinks(host)).map((link) => (
            <li>
              <a class="cf-site-identifier__link" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        {officialStatement(host) ? <p class="cf-site-identifier__statement">{officialStatement(host)}</p> : null}
      </div>
    </div>
  </section>
);
