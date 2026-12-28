// The key colors of a logo that a visitor chose. The picture is read in the browser and goes nowhere.
import type { ReadLogo } from '../../lib/engines/derive.ts';
import { logoColors, pixelSamples, svgSamples } from '../../lib/engines/logo-colors.ts';
import type { LogoColor, Pixels } from '../../lib/engines/logo-colors.ts';

const LOGO = 'config.color.seeds.logo';

/** A picture is read at no more than this width and height. */
const MAX_SIDE = 1024;

/** The pixels of a PNG file, from the browser's own reader of pictures. */
export async function pixelsOf(file: File): Promise<Pixels> {
  const picture = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(picture.width, picture.height));
  const [w, h] = [Math.max(1, Math.round(picture.width * scale)), Math.max(1, Math.round(picture.height * scale))];
  const context = Object.assign(document.createElement('canvas'), { width: w, height: h }).getContext('2d');
  if (context === null) {
    throw new Error('This browser cannot read the colors of a PNG. Choose an SVG.');
  }
  context.drawImage(picture, 0, 0, w, h);
  picture.close();
  return { w, h, bpp: 4, data: context.getImageData(0, 0, w, h).data };
}

/** Reads the key colors of a logo file, an SVG or a PNG. */
export async function colorsOfFile(file: File, read = pixelsOf): Promise<readonly LogoColor[]> {
  return logoColors(/\.svg$/iu.test(file.name) ? svgSamples(await file.text()) : pixelSamples(await read(file)));
}

/** What the theme asks for the colors of the logo. Without a picture it says, at the setting of the logo, what to do. */
export function readerOf(colors: readonly LogoColor[]): ReadLogo {
  return () => {
    if (colors.length === 0) {
      throw new Error(`${LOGO}: Choose the picture of your logo.`);
    }
    return [...colors];
  };
}
