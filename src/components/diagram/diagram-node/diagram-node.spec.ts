import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import './diagram-node.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import type { Sample } from '../../../../spec-support/sample.ts';
import { COINWELL } from '../../../shared/sample-logos.ts';

const node = (settings: string): Promise<HTMLElement> => mount(`<cf-diagram-node label="Orders" ${settings}></cf-diagram-node>`);
const colorOf = async (settings: string): Promise<string> => inside(await node(settings), '[part="base"]').style.getPropertyValue('--_color');

describe('diagram-node', () => {
  it('reads as its name, its detail, its status and its badge', async () => {
    const host = await node('detail="Service" status="warning" status-text="Slow" badge="New"');
    expect(textsOf(host, '[part="label"], [part="detail"], [part="status"], [part="badge"]')).toEqual(['Orders', 'Service', 'Slow', 'New']);
  });

  it('shows no status without a text, and no icon for a neutral one', async () => {
    expect(allInside(await node('status="error"'), '[part="status"]')).toEqual([]);
    expect(allInside(await node('status-text="Planned"'), '[part="status"] svg')).toEqual([]);
    expect(allInside(await node('status="error" status-text="Down"'), '[part="status"] svg')).toHaveLength(1);
  });

  it('says that it is retired, or what its badge says', async () => {
    expect(textsOf(await node('retired'), '[part="badge"]')).toEqual(['Retired']);
    expect(textsOf(await node('retired badge="Retired June 2026"'), '[part="badge"]')).toEqual(['Retired June 2026']);
  });

  it('has a color of the brand only for 1 to 8', async () => {
    expect(await colorOf('color="8"')).toBe('var(--cf-color-dataviz-categorical-8)');
    expect(await colorOf('color="9"')).toBe('');
    expect(await colorOf('color="1.5"')).toBe('');
  });

  it('shows a logo in place of the icon', async () => {
    expect(allInside(await node(''), '[part="icon"]')).toEqual([]);
    const icons = allInside(await node('icon="server" src="logo.png"'), '[part="icon"]');
    expect(icons.map((one) => [one.localName, one.getAttribute('src'), one.getAttribute('alt')])).toEqual([['img', 'logo.png', '']]);
  });
});

// The samples are drawings of several nodes. The contract reads one node at a time, so it gets one of each kind.
const one = (settings: Sample['settings']): Sample => ({
  name: 'One node',
  tag: 'cf-diagram-node',
  settings: { label: 'Orders', ...settings },
  html: '',
});
checkContract(import.meta.dirname, [
  one({ detail: 'Service', icon: 'server', color: 1, status: 'success', statusText: 'Healthy', badge: 'New' }),
  one({ src: COINWELL }),
  one({ icon: 'server', retired: true }),
  one({ shape: 'pill', emphasis: 'strong', status: 'warning', statusText: 'Slow' }),
  one({ shape: 'diamond', emphasis: 'quiet', status: 'error', statusText: 'Down' }),
  one({ shape: 'cylinder', status: 'info', statusText: 'Copying' }),
  one({ shape: 'tube' }),
  one({ shape: 'document' }),
  one({ shape: 'stack' }),
  one({ shape: 'note' }),
]);
