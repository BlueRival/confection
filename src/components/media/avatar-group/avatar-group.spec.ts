import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountSample } from '../../../../spec-support/mount-sample.ts';
import './avatar-group.tsx';
import '../avatar/avatar.tsx';
import { samples } from './avatar-group.samples.ts';

const people = ['Maria Santos', 'James Whitaker', 'Aiko Tanaka'].map((name) => ({ name }));
const shown = async (max: number) => {
  const host = await mountSample({ name: '', tag: 'cf-avatar-group', settings: { people, max }, html: '' });
  const root = host.shadowRoot;
  return {
    names: [...(root?.querySelectorAll('cf-avatar') ?? [])].map((one) => Reflect.get(one, 'name')),
    more: root?.querySelector('[part="more"]')?.textContent,
  };
};

describe('avatar-group', () => {
  it('shows the first people, and counts the rest for the eye and for a screen reader', async () => {
    expect(await shown(2)).toEqual({ names: ['Maria Santos', 'James Whitaker'], more: '+1and 1 more' });
  });

  it('has no count when everyone is shown, and always shows one person', async () => {
    expect((await shown(3)).more).toBeUndefined();
    expect((await shown(0)).names).toEqual(['Maria Santos']);
  });
});

checkContract(import.meta.dirname, samples);
