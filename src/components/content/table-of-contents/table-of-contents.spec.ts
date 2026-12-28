import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mount, ready, rendered } from '../../../../spec-support/mount.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import './table-of-contents.tsx';
import '../../content/section/section.tsx';
import { samples } from './table-of-contents.samples.ts';

const SECTIONS = `<cf-section heading="One"><cf-section heading="Two"><cf-section heading="Three"></cf-section></cf-section></cf-section>
  <div id="rest"><cf-section heading="Four" numbering="letters" number-label="Appendix"></cf-section></div>`;

async function contents(settings = '', sections = SECTIONS): Promise<{ page: HTMLElement; table: HTMLElement }> {
  const page = await mount(`<div><cf-table-of-contents ${settings}></cf-table-of-contents>${sections}</div>`);
  await Promise.all([...page.querySelectorAll<HTMLElement>('cf-section, cf-table-of-contents')].map(ready));
  await rendered();
  return { page, table: page.firstElementChild as HTMLElement };
}
const sheet = (content: string): string => `<div class="cf-document-page">${content}</div>`;
const titles = (table: HTMLElement): (string | null)[] => textsOf(table, '.cf-table-of-contents__title');

describe('table-of-contents', () => {
  it('lists the sections with their numbers and links to them', async () => {
    const { table } = await contents();
    expect(titles(table)).toEqual(['1 One', '1.1 Two', 'Appendix A Four']);
    expect(allInside(table, 'a').map((link) => link.getAttribute('href'))).toEqual(['#one', '#two', '#four']);
    expect(textsOf(table, 'h2')).toEqual(['Contents']);
  });

  it('lists as many levels as it is given', async () => {
    expect(titles((await contents('depth="1"')).table)).toEqual(['1 One', 'Appendix A Four']);
    const { table } = await contents('depth="3"');
    expect(inside(table, '.cf-table-of-contents__entry--level-3').textContent).toBe('1.1.1 Three');
  });

  it('lists only the sections of the element it is for', async () => {
    expect(titles((await contents('for="rest"')).table)).toEqual(['Appendix A Four']);
  });

  it('follows a section that is added, renamed or removed', async () => {
    const { page, table } = await contents();
    page.querySelector('#one')?.remove();
    page.querySelector('#four')?.setAttribute('heading', 'Costs');
    page.insertAdjacentHTML('beforeend', '<cf-section heading="Last"></cf-section>');
    await rendered();
    expect(titles(table)).toEqual(['Appendix A Costs', '1 Last']);
  });

  it('shows the sheet on which a section starts, and nothing for one that lies on no sheet', async () => {
    const { table } = await contents(
      'pages',
      `${sheet('')}${sheet('<cf-section heading="One"></cf-section>')}<cf-section heading="Two"></cf-section>`,
    );
    expect(textsOf(table, '.cf-table-of-contents__page')).toEqual(['2', '']);
  });
});

// It shows its classes only in a page with sections, which the tests above have.
checkContract(import.meta.dirname, samples, {
  classes: [
    'cf-table-of-contents',
    'cf-table-of-contents__entry',
    'cf-table-of-contents__entry--level-1',
    'cf-table-of-contents__entry--level-2',
    'cf-table-of-contents__entry--level-3',
    'cf-table-of-contents__heading',
    'cf-table-of-contents__leader',
    'cf-table-of-contents__link',
    'cf-table-of-contents__list',
    'cf-table-of-contents__page',
    'cf-table-of-contents__title',
  ],
});
