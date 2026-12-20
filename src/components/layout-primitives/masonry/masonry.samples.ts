import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'News cards',
    tag: 'cf-masonry',
    html: '<article class="cf-card cf-card--subtle"><div class="cf-card__content"><h3 class="cf-card__title"><a class="cf-link" href="#intake">Intake moved to one form</a></h3><p>Residents now send one form where they sent four. The old forms still work until the end of June.</p></div></article><article class="cf-card cf-card--subtle"><div class="cf-card__content"><h3 class="cf-card__title"><a class="cf-link" href="#office">Office closed on Monday</a></h3><p>The Denver office is closed on Monday.</p></div></article><article class="cf-card cf-card--subtle"><div class="cf-card__content"><h3 class="cf-card__title"><a class="cf-link" href="#how">How we count open cases</a></h3><p>A case is open from the day it arrives until the day a decision is sent. Cases on hold count as open. Cases sent to another office do not, because that office counts them from the day it receives them.</p></div></article><article class="cf-card cf-card--subtle"><div class="cf-card__content"><h3 class="cf-card__title"><a class="cf-link" href="#new">New report</a></h3><p>The March report is ready.</p></div></article><article class="cf-card cf-card--subtle"><div class="cf-card__content"><h3 class="cf-card__title"><a class="cf-link" href="#training">Training in May</a></h3><p>Two sessions, on May 6 and May 20. Each one takes an hour and covers the new search and the saved views.</p></div></article><article class="cf-card cf-card--subtle"><div class="cf-card__content"><h3 class="cf-card__title"><a class="cf-link" href="#phone">Phone line restored</a></h3><p>Calls to the help line work again.</p></div></article>',
  },
  {
    name: 'Quotes in narrow columns, tight gap',
    tag: 'cf-masonry',
    settings: { columnWidth: 'sm', gap: 'tight' },
    html: '<blockquote class="cf-card"><div class="cf-card__content">It took me 5 minutes.</div></blockquote><blockquote class="cf-card"><div class="cf-card__content">I sent the form from my phone on the bus, and the answer came the next morning. Before, I took half a day off for this.</div></blockquote><blockquote class="cf-card"><div class="cf-card__content">Clear questions, and no words I had to look up.</div></blockquote><blockquote class="cf-card"><div class="cf-card__content">The page told me what was missing before I sent it.</div></blockquote><blockquote class="cf-card"><div class="cf-card__content">I called first, and the person on the phone saw the same page as I did.</div></blockquote>',
  },
  {
    name: 'Wide columns, loose gap',
    tag: 'cf-masonry',
    settings: { columnWidth: 'lg', gap: 'loose' },
    html: '<article class="cf-card cf-card--subtle"><div class="cf-card__content"><h3 class="cf-card__title"><a class="cf-link" href="#office">Office closed on Monday</a></h3><p>The Denver office is closed on Monday.</p></div></article><article class="cf-card cf-card--subtle"><div class="cf-card__content"><h3 class="cf-card__title"><a class="cf-link" href="#how">How we count open cases</a></h3><p>A case is open from the day it arrives until the day a decision is sent. Cases on hold count as open. Cases sent to another office do not, because that office counts them from the day it receives them.</p></div></article><article class="cf-card cf-card--subtle"><div class="cf-card__content"><h3 class="cf-card__title"><a class="cf-link" href="#new">New report</a></h3><p>The March report is ready.</p></div></article>',
  },
];
