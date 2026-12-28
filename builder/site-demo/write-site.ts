// Everything of the folder site that a build writes: the small app of each brand in pages/overview/public/demo/<brand>/, and the demo library of each
// brand in pages/demo-library/public/library/<brand>/, and the library of the brand builder in pages/brand-builder/public/library/.
import path from 'node:path';
import { writeBrandBuilder } from './write-brand-builder.ts';
import { commandBrowser, writeDemoLibraries } from './write-demo-libraries.ts';
import { commandBuild, writeDemos } from './write-demos.ts';

/** Writes the demos of the repository in a folder, with the command and the Storybook of that repository, and returns one line for each demo. */
export async function writeSite(root: string): Promise<string[]> {
  const pages = path.join(root, 'site', 'pages');
  const shown = path.join(pages, 'overview', 'public');
  const build = commandBuild(path.join(root, 'builder', 'compiled', 'confection.js'));
  const browse = commandBrowser(path.join(root, 'node_modules', 'storybook', 'dist', 'bin', 'dispatcher.js'));
  const libraries = path.join(pages, 'demo-library', 'public', 'library');
  const folders = { root, brands: path.join(shown, 'brands'), libraries, work: path.join(root, '.build', 'demo-libraries') };
  const builder = {
    page: path.join(pages, 'brand-builder', 'public'),
    scripts: path.join(root, 'builder', 'site-demo', 'brand-builder', 'page'),
    stock: path.join(root, 'builder', 'stock'),
    codeBlockSheet: path.join(root, 'src', 'components', 'content', 'code-block', 'code-block.css'),
  };
  return [...(await writeDemos(shown, build)), ...(await writeDemoLibraries(folders, build, browse)), await writeBrandBuilder(builder, build)];
}
