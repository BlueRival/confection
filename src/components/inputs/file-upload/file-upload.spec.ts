import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './file-upload.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { restoreForm } from '../../../../spec-support/restore-form.ts';
import { allInside, click, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './file-upload.samples.ts';

interface UploadHost extends HTMLElement {
  formResetCallback(): void;
  files: File[];
  addFiles(files: File[]): Promise<void>;
}

// Adds files as the method does, and waits for the render.
async function add(host: UploadHost, files: File[]): Promise<void> {
  await host.addFiles(files);
  await rendered();
  await rendered();
}

const file = (name: string, type: string, size = 10): File => new File(['x'.repeat(size)], name, { type });
const report = file('report.pdf', 'application/pdf');
const photo = file('photo.png', 'image/png');
const notes = file('notes.txt', 'text/plain');

const upload = (settings: Record<string, SettingValue> = {}): Promise<UploadHost> =>
  mountElement<UploadHost>('cf-file-upload', { label: 'Files', name: 'docs', ...settings });
const said = (host: HTMLElement): string => textsOf(host, '[role="status"]')[0] ?? '';
const names = (host: UploadHost): string[] => host.files.map((one) => one.name);

// A drag or drop event that carries the files, as a browser sends it.
const drag = (name: string, files: File[], relatedTarget: EventTarget | null = null): DragEvent => {
  const event = new DragEvent(name, { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'dataTransfer', { value: { types: ['Files'], files, dropEffect: 'none' } });
  Object.defineProperty(event, 'relatedTarget', { value: relatedTarget });
  return event;
};

describe('file-upload', () => {
  it('renders cf-file-upload with its defaults', async () => {
    const host = await mount('<cf-file-upload></cf-file-upload>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('keeps only the first file of a single-file control, tells the page once, and submits the file under the name', async () => {
    const host = await upload();
    const changes = heard(host, 'change');
    await add(host, [report, photo]);
    expect(names(host)).toEqual(['report.pdf']);
    expect(changes).toHaveLength(1);
    expect(said(host)).toBe('Only one file can be added. The first file was kept. report.pdf added.');
    expect(internalsOf(host).value).toBeInstanceOf(FormData);
    expect((internalsOf(host).value as FormData).getAll('docs').map((one) => (one as File).name)).toEqual(['report.pdf']);
    await add(host, [notes]);
    expect(names(host)).toEqual(['notes.txt']);
    await add(host, []);
    expect(changes).toHaveLength(2);
  });

  it('adds files one after the other when multiple, skips the same file twice, and removes one with its button', async () => {
    const host = await upload({ multiple: true });
    const changes = heard(host, 'change');
    await add(host, [report]);
    await add(host, [photo, report]);
    expect(names(host)).toEqual(['report.pdf', 'photo.png']);
    expect(textsOf(host, '.cf-file-upload__file-name')).toEqual(['report.pdf', 'photo.png']);
    expect(said(host)).toBe('photo.png added.');
    await click(present(allInside(host, '[part="remove"]')[0]));
    expect(names(host)).toEqual(['photo.png']);
    expect(said(host)).toBe('report.pdf removed');
    expect(changes).toHaveLength(3);
    expect(host.shadowRoot?.activeElement).toBe(inside(host, '#control'));
    expect(textsOf(host, '[part="remove"]')).toEqual(['Remove photo.png']);
  });

  it('lists a file of a wrong type or size with an error, does not submit it, and is invalid until it is removed', async () => {
    const host = await upload({ multiple: true, accept: '.pdf,image/png', maxSize: 0.002 });
    await add(host, [notes, file('big.pdf', 'application/pdf', 3000), report]);
    expect(names(host)).toEqual(['report.pdf']);
    expect(textsOf(host, '.cf-file-upload__file-error')).toEqual([
      'Error: This file type is not accepted. Choose a PDF or PNG file.',
      'Error: This file is 3 KB. The limit is 0.002 MB.',
    ]);
    expect(said(host)).toContain('notes.txt added with an error.');
    expect(internalsOf(host).validationMessage).toBe('Remove the files that have errors');
    expect(allInside(host, '[part="file"]')).toHaveLength(3);
    await click(present(allInside(host, '[part="remove"]')[0]));
    await click(present(allInside(host, '[part="remove"]')[0]));
    expect(internalsOf(host).validationMessage).toBe('');
  });

  it('states the accepted types and the size limit, and has no line when it accepts anything', async () => {
    const host = await upload({ accept: '.pdf, image/*, .docx', maxSize: 5 });
    expect(textsOf(host, '[part="limits"]')).toEqual(['PDF, image, or DOCX. Up to 5 MB.']);
    await add(host, [file('a.exe', 'application/x-msdownload')]);
    expect(textsOf(host, '.cf-file-upload__file-error')).toEqual(['Error: This file type is not accepted. Choose a PDF, image, or DOCX file.']);
    const sheet = await upload({ accept: '.xlsx' });
    await add(sheet, [notes]);
    expect(textsOf(sheet, '.cf-file-upload__file-error')).toEqual(['Error: This file type is not accepted. Choose an XLSX file.']);
    const multi = await upload({ multiple: true, maxSize: 2 });
    expect(textsOf(multi, '[part="limits"]')).toEqual(['Up to 2 MB each.']);
    const open = await upload();
    expect(allInside(open, '[part="limits"]')).toHaveLength(0);
  });

  it('is not valid without a file when it is required, and is valid with one', async () => {
    const host = await upload({ required: true });
    expect([internalsOf(host).validationMessage, internalsOf(host).validity['valueMissing']]).toEqual(['Choose a file', true]);
    const many = await upload({ required: true, multiple: true });
    expect(internalsOf(many).validationMessage).toBe('Choose at least one file');
    await add(host, [report]);
    expect(internalsOf(host).validationMessage).toBe('');
    await add(host, []);
    host.setAttribute('error', 'Too big');
    await rendered();
    await rendered();
    expect(internalsOf(host).validationMessage).toBe('Too big');
    expect(inside(host, '#control').getAttribute('aria-invalid')).toBe('true');
  });

  it('takes files that are dropped on the zone, shows the drop state while a file is over it, and ignores a drop when disabled', async () => {
    const host = await upload();
    const zone = inside(host, '[part="zone"]');
    const prompt = (): string => textsOf(host, '.cf-file-upload__prompt')[0] ?? '';
    expect(prompt()).toBe('Drag and drop a file here, or');
    expect((await send(zone, drag('dragenter', [report]))).defaultPrevented).toBe(true);
    expect(prompt()).toBe('Drop to add the files');
    expect(zone.classList.contains('cf-file-upload__zone--dragging')).toBe(true);
    await send(zone, drag('dragleave', [], inside(host, '.cf-file-upload__prompt')));
    expect(prompt()).toBe('Drop to add the files');
    await send(zone, drag('dragleave', []));
    expect(prompt()).toBe('Drag and drop a file here, or');
    await send(zone, drag('dragenter', [report]));
    const over = await send(zone, drag('dragover', [report]));
    expect(over.defaultPrevented).toBe(true);
    await send(zone, drag('drop', [report]));
    expect([names(host), prompt()]).toEqual([['report.pdf'], 'Drag and drop a file here, or']);
    const off = await upload({ disabled: true });
    const offZone = inside(off, '[part="zone"]');
    expect((await send(offZone, drag('dragenter', [report]))).defaultPrevented).toBe(false);
    expect((await send(offZone, drag('dragover', [report]))).defaultPrevented).toBe(false);
    await send(offZone, drag('drop', [report]));
    await add(off, [photo]);
    expect(names(off)).toEqual([]);
  });

  it('takes the file that the picker gives, and empties the picker so the same file can be chosen again', async () => {
    const host = await upload();
    const input = inside<HTMLInputElement>(host, '#control');
    let path = 'C:\\fakepath\\report.pdf';
    Object.defineProperty(input, 'files', { configurable: true, value: [report] });
    Object.defineProperty(input, 'value', {
      configurable: true,
      get: () => path,
      set: (next: string) => {
        path = next;
      },
    });
    await send(input, new Event('change', { bubbles: true }));
    expect(names(host)).toEqual(['report.pdf']);
    expect(path).toBe('');
  });

  it('empties the list, the message, and the form value when the form is reset', async () => {
    const host = await upload({ multiple: true });
    await add(host, [report, photo]);
    host.formResetCallback();
    await rendered();
    await rendered();
    expect([names(host), said(host), allInside(host, '[part="file"]').length]).toEqual([[], '', 0]);
  });

  it('takes back its files when the browser restores the form, and keeps them when the state holds no files', async () => {
    const saved = await upload({ multiple: true });
    await add(saved, [report, notes]);
    const host = await upload({ multiple: true });
    await add(host, [photo]);
    await restoreForm(host, saved);
    const sent = (internalsOf(host).value as FormData).getAll('docs').map((one) => (one as File).name);
    expect([names(host), sent, allInside(host, '[part="file"]').length]).toEqual([['report.pdf', 'notes.txt'], ['report.pdf', 'notes.txt'], 2]);
    await restoreForm(host, 'photo.png');
    expect(names(host)).toEqual(['report.pdf', 'notes.txt']);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['file', 'list', 'remove'],
  settings: ['name', 'required', 'value'],
  classes: [
    'cf-file-upload__file',
    'cf-file-upload__file--error',
    'cf-file-upload__file-error',
    'cf-file-upload__file-icon',
    'cf-file-upload__file-name',
    'cf-file-upload__file-size',
    'cf-file-upload__file-text',
    'cf-file-upload__list',
    'cf-file-upload__remove',
    'cf-file-upload__zone--dragging',
  ],
});
