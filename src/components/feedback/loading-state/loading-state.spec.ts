import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './loading-state.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './loading-state.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import { defineLanguage } from '../../../shared/language/define-language.ts';

describe('loading-state', () => {
  it('renders cf-loading-state with its defaults', async () => {
    const host = await mount('<cf-loading-state></cf-loading-state>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('how a loading state shows loading', () => {
  it('hides the content and the shapes from a screen reader while it loads, and names what loads', async () => {
    const host = await mountElement('cf-loading-state', { loading: true, shape: 'table', label: 'Loading orders' }, '<p>Orders</p>');
    expect([
      inside(host, '[part="base"]').getAttribute('aria-busy'),
      inside(host, '[part="skeleton"]').getAttribute('aria-hidden'),
      textsOf(host, '[part="status"]'),
    ]).toEqual(['true', 'true', ['Loading orders']]);
    expect(allInside(host, '.cf-loading-state__row')).toHaveLength(5);
    Reflect.set(host, 'loading', false);
    await rendered();
    expect([
      inside(host, '[part="base"]').getAttribute('aria-busy'),
      host.shadowRoot?.querySelector('[part="skeleton"]'),
      textsOf(host, '[part="status"]'),
    ]).toEqual(['false', null, ['']]);
  });

  it('names what loads in the language of the page, without its label', async () => {
    defineLanguage('ja', { loadingContent: '\u8aad\u307f\u8fbc\u307f\u4e2d' });
    const page = await mount('<div lang="ja"><cf-loading-state loading></cf-loading-state></div>');
    expect(textsOf(page.children[0] as HTMLElement, '[part="status"]')).toEqual(['\u8aad\u307f\u8fbc\u307f\u4e2d']);
  });

  it('draws the detail layout, and cards for a shape it does not know', async () => {
    const host = await mountElement('cf-loading-state', { loading: true, shape: 'detail' });
    expect(allInside(host, '.cf-skeleton-shape--panel')).toHaveLength(1);
    Reflect.set(host, 'shape', 'nothing');
    await rendered();
    expect(allInside(host, '.cf-loading-state__item')).toHaveLength(3);
  });
});

checkContract(import.meta.dirname, samples);
