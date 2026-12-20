import { beforeAll, describe, expect, it } from 'vitest';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import './timeline-event.tsx';
import './timeline.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './timeline.samples.ts';

const classesOf = (host: HTMLElement): string[] => allInside(host, '[part=marker]').map((marker) => marker.className.split('--')[1] ?? '');

describe('timeline', () => {
  let host: HTMLElement;

  beforeAll(async () => {
    host = await mountElement(
      'cf-timeline',
      {},
      `
      <cf-timeline-event heading="Approved" time="May 3" datetime="2026-05-03" status="success">By <b>Dana</b></cf-timeline-event>
      <cf-timeline-event heading="Sent" time="May 1"></cf-timeline-event>`,
    );
  });

  it('draws each event in the order given', () => {
    expect(textsOf(host, 'h3')).toEqual(['Approved', 'Sent']);
  });

  it('gives each time to a machine only when its datetime is given', () => {
    expect(allInside(host, 'time').map((time) => time.getAttribute('datetime'))).toEqual(['2026-05-03', null]);
  });

  it('puts the time before the heading, so it is read first', () => {
    const children = [...inside(host, 'li').children].map(({ localName }) => localName);
    expect(children).toEqual(['span', 'time', 'div']);
  });

  it('draws the detail of the events that have one', () => {
    expect(allInside(host, '[part=detail]')).toHaveLength(1);
  });

  it('draws a detail that is only a picture', async () => {
    const pictured = await mountElement(
      'cf-timeline',
      {},
      '<cf-timeline-event heading="Opened"><img src="/a.jpg" alt="The new office"></cf-timeline-event>',
    );
    expect(allInside(pictured, '[part=detail]')).toHaveLength(1);
  });

  it('hides the marks from screen readers', () => {
    expect(allInside(host, '[aria-hidden=true] > [part=marker]')).toHaveLength(2);
  });

  it('draws an event again when a page sets one of its properties', async () => {
    const changed = await mountElement('cf-timeline', {}, '<cf-timeline-event heading="Sent"></cf-timeline-event>');
    Object.assign(changed.querySelector('cf-timeline-event') ?? {}, { heading: 'Received' });
    await rendered();
    await rendered();
    expect(textsOf(changed, 'h3')).toEqual(['Received']);
  });

  it('gives each kind of event its own mark, and a kind it does not know the plain one', async () => {
    const kinds = ['neutral', 'info', 'success', 'warning', 'error', 'upcoming', 'other'];
    const all = await mountElement('cf-timeline', { events: kinds.map((status) => ({ heading: status, status })) });
    expect(classesOf(all)).toEqual(['neutral', 'info', 'success', 'warning', 'error', 'upcoming', 'neutral']);
    expect(allInside(all, '[part~=icon]')).toHaveLength(4);
  });

  it('draws the events of the list before the events between the tags', async () => {
    const both = await mountElement(
      'cf-timeline',
      { events: [{ heading: 'First' }], headingLevel: 2 },
      '<cf-timeline-event heading="Second"></cf-timeline-event>',
    );
    expect(textsOf(both, 'h2')).toEqual(['First', 'Second']);
  });

  it('keeps no column for the time when no event has one', async () => {
    const untimed = await mountElement('cf-timeline', { events: [{ heading: 'Draft' }] });
    expect(inside(untimed, 'ol').className).not.toContain('timed');
    expect(inside(host, 'ol').className).toContain('timed');
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
});
