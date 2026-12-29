// The steps "Fonts", "Shape" and "Download".
import { textAt } from '../brand-file.ts';
import { fileNameOf } from '../brand-file.ts';
import { FONT_USES, fontGroups } from '../fonts.ts';
import type { FontUse } from '../fonts.ts';
import { choicesFor, SHAPES, shapeOf } from '../shapes.ts';
import type { Shape } from '../shapes.ts';
import { heldBy, make, setAll } from './dom.ts';
import { makeTiles } from './tiles.ts';
import type { Part } from './view.ts';

const FONT_WORDS: Readonly<Record<FontUse, readonly [label: string, hint: string, sample: string]>> = {
  headings: ['Heading font', 'Page and section titles use this font.', 'Fresh bread every morning'],
  body: ['Text font', 'Paragraphs, buttons, menus and forms use this font.', 'Order before noon and pick up your bread the same day.'],
  plain: ['Code font', 'Use this font for code, file names and numbers that need to line up.', 'order-1042.json'],
};

function fontOf(use: FontUse, pick: (use: FontUse, family: string) => void): Part {
  const [label, hint, text] = FONT_WORDS[use];
  const select = make('cf-select', { label, hint });
  const sample = make('p', { className: 'builder__font-sample', ariaHidden: 'true' }, text);
  select.addEventListener('change', () => {
    const { value } = heldBy(select);
    if (value !== '') {
      pick(use, value);
    }
  });
  return {
    element: make('div', { className: 'builder__font' }, select, sample),
    show: ({ fonts, preview }) => {
      const family = preview?.fonts[use] ?? '';
      setAll(select, { options: fontGroups(fonts, use), value: family });
      sample.style.fontFamily = fonts.find((font) => font.family === family)?.css ?? '';
    },
  };
}

/** The step with the three fonts. Each list holds only fonts that work for its use. */
export function makeFontsStep(pick: (use: FontUse, family: string) => void): Part {
  const parts = FONT_USES.map((use) => fontOf(use, pick));
  const hint = make('p', { className: 'builder__hint' }, 'Each font name shows what that font looks like.');
  return {
    element: make('div', { className: 'builder__step-body' }, hint, ...parts.map(({ element }) => element)),
    show: (view) => {
      for (const part of parts) {
        part.show(view);
      }
    },
  };
}

/** The picture of one choice of a shape: a box with those corners, that line, or that shadow. */
function pictureOf({ path }: Shape, value: string): HTMLElement {
  const picture = make('span', { className: 'builder__pic', ariaHidden: 'true' });
  picture.dataset['shape'] = path.replace('shape.', '');
  picture.dataset['value'] = value;
  if (path === 'shape.corners') {
    picture.style.borderRadius = `${Number(value)}px`;
  }
  return picture;
}

/** The step with corners, lines and shadows. */
export function makeShapeStep(pick: (shape: Shape, value: string) => void): Part {
  const groups = SHAPES.map((shape) => ({
    shape,
    tiles: makeTiles({ label: shape.label, name: shape.path, picture: (value) => pictureOf(shape, value), pick: (value) => pick(shape, value) }),
  }));
  return {
    element: make('div', { className: 'builder__step-body' }, ...groups.map(({ tiles }) => tiles.element)),
    show: ({ brand }) => {
      for (const { shape, tiles } of groups) {
        tiles.show(choicesFor(brand, shape), shapeOf(brand, shape));
      }
    },
  };
}

export interface DownloadActions {
  readonly name: (name: string) => void;
  readonly download: () => void;
}

/** The step with the name of the brand, the file, and what to do with it. */
export function makeDownloadStep(actions: DownloadActions): Part {
  const name = make('cf-text-input', {
    label: 'Brand name',
    hint: 'Enter a name like Oak Street Bakery for the file name and the guide to your buttons, menus and other parts.',
    autocomplete: 'off',
  });
  const button = make('cf-button', { iconStart: 'download' }, 'Download brand file');
  const command = make('cf-code-block', { language: 'Shell', syntax: 'shell' });
  const guide = make('a', { href: '/oss/confection/how-to-use', target: '_blank', rel: 'noopener' }, 'Set up the components in your project');
  name.addEventListener('input', () => actions.name(heldBy(name).value));
  button.addEventListener('click', actions.download);
  const steps = make(
    'ol',
    { className: 'builder__next' },
    make('li', {}, 'Put the brand file in your project folder.'),
    make('li', {}, 'Run this command in your project folder to build buttons, menus and other parts in the design-system folder.', command),
    make('li', {}, guide, '.'),
  );
  return {
    element: make(
      'div',
      { className: 'builder__step-body' },
      name,
      button,
      make('h3', { className: 'builder__subtitle' }, 'Build your component library'),
      steps,
    ),
    show: ({ brand }) => {
      setAll(name, { value: textAt(brand, 'name') });
      setAll(command, { textContent: `npx confection build ${fileNameOf(brand)}` });
    },
  };
}
