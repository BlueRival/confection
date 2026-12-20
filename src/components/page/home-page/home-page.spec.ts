import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './home-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { inside, send, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './home-page.samples.ts';

describe('home-page', () => {
  it('renders cf-home-page with its defaults', async () => {
    const host = await mount('<cf-home-page></cf-home-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('home page behavior', () => {
  it('marks a figure between the tags as a list item, and keeps a role the author gave', async () => {
    const host = await mountElement(
      'cf-home-page',
      { heading: 'Home', asideHeading: 'Status' },
      '<p slot="figures">One</p><p slot="figures" role="note">Two</p>',
    );
    await send(inside(host, 'slot[name="figures"]'), new Event('slotchange'));
    expect(Array.from(host.querySelectorAll('[slot="figures"]'), (figure) => figure.getAttribute('role'))).toEqual(['listitem', 'note']);
  });

  it('draws the sections that have content, and the heading levels follow the page heading', async () => {
    const bare = await mountElement('cf-home-page', { heading: 'Home' });
    expect(['top-tasks', 'updates', 'help', 'status'].map((part) => bare.shadowRoot?.querySelector(`[part="${part}"]`))).toEqual([
      null,
      null,
      null,
      null,
    ]);
    const full = await mountElement(
      'cf-home-page',
      {
        heading: 'Home',
        headingLevel: 2,
        asideHeading: 'Status',
        asideLinkLabel: 'More',
        tasks: [{ icon: 'search', href: '#a', heading: 'Find', text: 'Find it' }],
        news: [{ date: '1 May', href: '#n', heading: 'News one', text: 'Text' }],
      },
      '<p slot="help">Call us</p>',
    );
    expect(
      ['hero-title', 'status-title', 'top-tasks-title', 'updates-title', 'help-title'].map((part) => inside(full, `[part="${part}"]`).localName),
    ).toEqual(['h2', 'h3', 'h3', 'h3', 'h3']);
    expect([inside(full, '[part="task-link"]').parentElement?.localName, inside(full, '[part="update"] a').parentElement?.localName]).toEqual([
      'h4',
      'h4',
    ]);
    expect([textsOf(full, '[part="task-link"]'), textsOf(full, '[part="status-link"]'), textsOf(full, '[part="update"] time')]).toEqual([
      ['Find'],
      ['More'],
      ['1 May'],
    ]);
  });
});

checkContract(import.meta.dirname, samples);
