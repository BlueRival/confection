// The paths of the work project of a build that more than one file of the factory names, from the work directory, each in this one place. A path that
// one boundary owns is named in that boundary (the brand file, the switches file, the token values, the image index). Plain data: nothing here touches a file.
// factory/test/work-project-paths.test.ts fails when a path of the work project is written in more than one file.

/** The pages of the foundations that more than one builder reads. */
export const FOUNDATION = {
  overview: 'foundations/README.md',
  color: 'foundations/color.md',
  typography: 'foundations/typography.md',
  space: 'foundations/space-and-layout.md',
  shape: 'foundations/shape-and-elevation.md',
  motion: 'foundations/motion.md',
  iconography: 'foundations/iconography.md',
  dataVisualization: 'foundations/data-visualization.md',
  diagrams: 'foundations/diagrams.md',
  imagery: 'foundations/imagery.md',
  brand: 'foundations/brand.md',
  brandBand: 'foundations/brand-band.md',
  logo: 'foundations/logo.md',
  voice: 'foundations/voice-and-tone.md',
} as const;

/** The folder of the token files. */
export const TOKENS_FOLDER = 'foundations/tokens';
/** The folder of the principles. */
export const PRINCIPLES_FOLDER = 'governance/principles';

/** The modules of the system that builders load: the rules of the logo, which pages are shown, and the document kinds. */
export const LOGO_ROLES_MODULE = 'tools/lib/logo-roles.mjs';
export const SHOWN_MODULE = 'tools/lib/shown.mjs';
export const DOCUMENTS_MODULE = 'documents/load.mjs';
/** The modules of the explorer that builders load: the model of the images, and the logo. */
export const IMAGES_MODEL_MODULE = 'explorer/.storybook/images-model.js';
export const EXPLORER_LOGO_MODULE = 'explorer/.storybook/logo.js';

/** The folder of the pages of the explorer. */
export const EXPLORER_PAGES_FOLDER = 'explorer/pages';
/** The source folders of the two implementations of the library. */
export const CSS_ELEMENTS_SOURCE = 'implementations/css-elements/src';
export const CUSTOM_ELEMENTS_SOURCE = 'implementations/custom-elements/src';

/** What a build makes: the website, the single HTML file, the files that are delivered, the email files, and the Office files. */
export const SITE_FOLDER = 'dist/explorer';
export const SINGLE_FILE_FOLDER = 'dist/single-file';
export const CDN_FOLDER = 'dist/cdn';
export const EMAIL_FOLDER = 'dist/email';
export const OFFICE_FOLDER = 'dist/office';
// The email signatures, in a folder of their own beside the email templates of dist/email, whatever the system has of Office files.
export const SIGNATURES_FOLDER = `${EMAIL_FOLDER}/signatures`;
/** The folder of the files of a document type, from dist (and from the cdn folder): the signatures are the Email type and are not Office files. */
export const deliveredFolder = (typeId: string): string => (typeId === 'email' ? SIGNATURES_FOLDER : `${OFFICE_FOLDER}/${typeId}`).slice('dist/'.length);
/** The stylesheet of the fonts, below the folder of the fonts' parent (the delivered files, or dist). */
export const FONTS_STYLESHEET = 'fonts/fonts.css';
