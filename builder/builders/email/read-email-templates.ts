// The edge of the email step: it reads the template files of the email layouts.
import fs from 'node:fs';
import path from 'node:path';
import { templateFilesSchema } from './email-templates.ts';
import type { TemplateFiles } from './email-templates.ts';

/** The email template files of the folder `folder`, by name without `.html`. */
export function readEmailTemplates(folder: string): TemplateFiles {
  const names = fs
    .readdirSync(folder)
    .filter((file) => file.endsWith('.html'))
    .toSorted();
  return templateFilesSchema.parse(
    Object.fromEntries(names.map((file) => [path.basename(file, '.html'), fs.readFileSync(path.join(folder, file), 'utf8')])),
  );
}
