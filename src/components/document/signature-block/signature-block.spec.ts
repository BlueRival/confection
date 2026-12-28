import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import './signature-block.tsx';
import './signature-block-signer.tsx';
import { samples } from './signature-block.samples.ts';

const PERSON = 'name="Maria Torres" job-title="Director" organization="Records office"';
const block = (settings: string, ...signers: string[]): Promise<HTMLElement> =>
  mount(
    `<cf-signature-block ${settings}>${signers.map((one) => `<cf-signature-block-signer ${one}></cf-signature-block-signer>`).join('')}</cf-signature-block>`,
  );
const said = (host: HTMLElement): string[] => textsOf(host, 'li');

describe('signature-block', () => {
  it('leaves room to sign by hand, with the closing above and the person below', async () => {
    const host = await block('closing="Sincerely,"', PERSON);
    expect(textsOf(host, '[part="closing"]')).toEqual(['Sincerely,']);
    expect(said(host)).toEqual(['Maria TorresDirectorRecords office']);
    expect(inside(host, '[part="space"] slot').getAttribute('name')).toBe('signer-0');
  });

  it('has a line for the date on paper, with the date when there is one', async () => {
    const host = await block('lines', PERSON, `${PERSON} date="2026-10-30"`);
    expect(textsOf(host, '.cf-signature-block__date')).toEqual(['Date', 'October 30, 2026Date']);
  });

  it('writes the name as the signature once it is signed, and says that it is not signed before', async () => {
    const host = await block('signing="typed"', `name="Maria Torres" date="2026-10-30"`, 'name="Priya Raman"');
    expect(said(host)).toEqual(['Maria TorresMaria TorresSigned October 30, 2026', 'Not signed yetPriya Raman']);
    expect(inside(host, '.cf-signature-block__typed').getAttribute('aria-hidden')).toBe('true');
  });

  it('says who approved online and when, and who has not yet', async () => {
    const host = await block('signing="online" lines', `name="Maria Torres" date="2026-10-30T14:05"`, 'name="Priya Raman"');
    expect(said(host)).toEqual(['Approved onlineMaria TorresOctober 30, 2026, 2:05 p.m.', 'Waiting for approvalPriya Raman']);
    expect(allInside(host, '.cf-signature-block__state--done')).toHaveLength(1);
  });

  it('draws again when a person signs', async () => {
    const host = await block('signing="online"', 'name="Priya Raman"');
    host.firstElementChild?.setAttribute('date', '2026-11-02');
    await rendered();
    expect(said(host)).toEqual(['Approved onlinePriya RamanNovember 2, 2026']);
  });
});

checkContract(import.meta.dirname, samples);
