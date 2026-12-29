// Puts the example of the project page (site/pages/overview/public) into a trial application, taken from the files of the page as they stand, so that
// an example that no longer builds or runs fails the trial. Each application builds it as a second page, example.html, beside its own.
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import type { Application } from './install-app.ts';

const PAGE = path.resolve(import.meta.dirname, '..', 'site/pages/overview/public');
const FILES: Readonly<Record<Exclude<Application, 'html' | 'astro' | 'solid1'>, readonly string[]>> = {
  react: ['react/main.jsx'],
  vue: ['vue/main.js', 'vue/App.vue'],
  angular: ['angular/main.ts'],
  ember: ['ember/main.gjs'],
  solid: ['solid/main.jsx'],
};

const stylesSchema = z.object({ styles: z.array(z.string().min(1)).min(1) }).strict();
const workspaceSchema = z
  .object({
    projects: z
      .object({
        trial: z
          .object({
            architect: z.object({ build: z.object({ configurations: z.object({ example: z.object({}).loose() }).loose() }).loose() }).loose(),
          })
          .loose(),
      })
      .loose(),
  })
  .loose();

/** The styles that the angular.json part of the project page lists. */
export function exampleStyles(part: string): string[] {
  return stylesSchema.parse(JSON.parse(`{${part}}`)).styles;
}

const read = (file: string): string => fs.readFileSync(path.join(PAGE, file), 'utf8');

/** Puts the example into the folder of an application, before the application is built. */
export function placeExample(name: Application, folder: string): void {
  if (name === 'html') {
    fs.copyFileSync(path.join(PAGE, 'html/index.html'), path.join(folder, 'example.html'));
    return;
  }
  // The application on SolidJS 1 holds its example itself: the page shows the one for the SolidJS of today.
  if (name === 'solid1') {
    return;
  }
  if (name === 'astro') {
    fs.copyFileSync(path.join(PAGE, 'astro/index.astro'), path.join(folder, 'src/pages/example.astro'));
    return;
  }
  fs.mkdirSync(path.join(folder, 'example'), { recursive: true });
  for (const file of FILES[name]) {
    fs.copyFileSync(path.join(PAGE, file), path.join(folder, 'example', path.basename(file)));
  }
  if (name === 'angular') {
    const file = path.join(folder, 'angular.json');
    const workspace = workspaceSchema.parse(JSON.parse(fs.readFileSync(file, 'utf8')));
    const build = workspace.projects.trial.architect.build;
    const example = { ...build.configurations.example, styles: exampleStyles(read('angular/angular.json')) };
    const configurations = { ...build.configurations, example };
    const trial = { ...workspace.projects.trial, architect: { ...workspace.projects.trial.architect, build: { ...build, configurations } } };
    fs.writeFileSync(file, `${JSON.stringify({ ...workspace, projects: { ...workspace.projects, trial } }, null, 2)}\n`);
  }
}
