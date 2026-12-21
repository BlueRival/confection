// What the use of an application leaves behind when it fails. The applications themselves are in trial-apps.test.ts.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { expect, it } from 'vitest';
import { removeWhole } from '../builder/pipeline/remove-tree.ts';
import { launch } from '../library-tests/engines.ts';
import { useApp } from './use-app.ts';

it('keeps a trace beside the pictures of a use that failed', async () => {
  const folder = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'trial-failed-')));
  const browser = await launch('chromium');
  try {
    fs.writeFileSync(path.join(folder, 'index.html'), '<!doctype html><title>No form</title><p>Nothing to use.</p>');
    const pictures = path.join(folder, 'html-chromium');
    await expect(useApp(browser, folder, pictures)).rejects.toThrow(/Save alert/u);
    expect(fs.existsSync(`${pictures}-trace.zip`)).toBe(true);
  } finally {
    await browser.close();
    removeWhole(folder);
  }
}, 30_000);
