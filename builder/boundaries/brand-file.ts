// The brand file of a work project (brand/brand.json): written once by the build from the config (lib/brand.ts), read by the build steps. This is its one definition: the writer's test proves what it writes parses here, and every reader reads it through readBrandFile.
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { BuilderError, messageOf } from '../pipeline/builder-error.ts';
import { parsedJson } from '../pipeline/schemas.ts';
import { builderDeliveriesSchema } from '../pipeline/states.ts';

/** The path of the brand file in a work project. */
export const BRAND_FILE = 'brand/brand.json';

// The engines give a family, a category, and a fallback list to every role. A build that skips the engines has only what the config states, and a family
// that has no font files has no folder.
const fontRoleSchema = z
  .strictObject({
    family: z.string().optional(),
    category: z.string().optional(),
    fallback: z.array(z.string()).readonly().optional(),
    folder: z.string().optional(),
  })
  .readonly();

const productSchema = z
  .strictObject({
    id: z.string(),
    name: z.string(),
    slug: z.string(),
    relation: z.string(),
    relationLine: z.string(),
    site: z.string(),
    tagline: z.string(),
    logo: z.strictObject({ has: z.boolean(), file: z.string() }).readonly(),
    voice: z.string(),
    industry: z.string(),
  })
  .readonly();

export const brandFileSchema = z
  .strictObject({
    id: z.string(),
    /** The version of the build: its id, and when it was built. A build with no version has none. */
    version: z.strictObject({ id: z.string(), built: z.string() }).readonly().optional(),
    /** The short name of the brand. */
    name: z.string().min(1),
    /** The organization that the config names, the holder of the copyright. A config that names none has none. */
    organization: z.string().optional(),
    /** The name of the system, as it is written in running text. */
    system: z.string().min(1),
    /** The name of the artifact, which names its files. */
    artifact: z.string().min(1),
    /** The prefix of the system, which every custom property, layer, and token extension starts with. */
    prefix: z.string().min(1),
    site: z.string(),
    tagline: z.string(),
    /** The address the files of the CDN folder are served from, with a "/" at the end. A system with no address has none. */
    cdnUrl: z.string().optional(),
    theme: z.strictObject({ default: z.enum(['light', 'dark']) }).readonly(),
    fonts: z.strictObject({ display: fontRoleSchema, text: fontRoleSchema, mono: fontRoleSchema }).readonly(),
    /** The name of the icon set, as a reader sees it, such as Soft. A system built without the engines has none. */
    iconSet: z.string().optional(),
    /** The words of the logo only: the logo files are in brand/images.json. */
    logo: z.strictObject({ noun: z.string().optional(), alt: z.string() }).readonly(),
    /** The band of the brand: the engines give its name, style, and stops, and a build that skips the engines has what the config states. */
    band: z
      .strictObject({
        name: z.string().optional(),
        style: z.enum(['gradient', 'stripes', 'none']).optional(),
        stops: z.array(z.string()).readonly().optional(),
      })
      .readonly(),
    locale: z.strictObject({ language: z.string(), paper: z.string(), currency: z.string() }).readonly(),
    /** The files that each builder that is on delivers, in the order in which the builders run. */
    deliveries: z.array(builderDeliveriesSchema).readonly(),
    products: z.array(productSchema).readonly(),
    family: z.strictObject({ has: z.boolean(), legalEntity: z.string() }).readonly(),
  })
  .readonly();
export type BrandFile = z.infer<typeof brandFileSchema>;

/** The brand file as a typed value, from its text. Text that is not JSON, or data that does not parse, is a builder error that names the file and the problem. */
export const parseBrandFile = (text: string): BrandFile => parsedJson(brandFileSchema, text, BRAND_FILE);

function textOf(workDir: string): string {
  try {
    return fs.readFileSync(path.join(workDir, BRAND_FILE), 'utf8');
  } catch (error) {
    throw new BuilderError(`${BRAND_FILE}: ${messageOf(error)}`);
  }
}

/** The brand file of the work directory. A file that is missing, is not JSON, or does not parse is a builder error that names the file. */
export const readBrandFile = (workDir: string): BrandFile => parseBrandFile(textOf(workDir));
