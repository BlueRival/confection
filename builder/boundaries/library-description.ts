// The description of the built library: what the package holds, as data, so that a program can make pages about it without its source. The step after
// the Stencil build writes it as dist/library.json, and every reader of the file parses it with the schema here. All names in it are the names of the
// config. It holds nothing of how the library was made: no time, no version of a tool, and no path.
import { z } from 'zod';
import { exampleSchema, itemSamplesSchema } from '../../spec-support/sample.ts';
import { customPropertyFields, tokenUseSchema } from './token-description.ts';

/** The name of the file in the folder of the built library. */
export const DESCRIPTION_FILE = 'library.json';

const textSchema = z.string().min(1);

/** A slot or a part of a component. The slot with no name has an empty name. */
const namedSchema = z.object({ name: z.string(), description: textSchema }).strict().readonly();

/** A setting of a component. */
const propertySchema = z
  .object({
    name: textSchema,
    /** The attribute that sets it in HTML. A setting that is a list, an object or a function has none. */
    attribute: textSchema.optional(),
    /** Its type, as TypeScript writes it. */
    type: textSchema,
    /** The values it can have, when they are a fixed list, in the order in which the library writes them. */
    values: z.array(z.string()).min(1).readonly().optional(),
    /** Its value when a page does not set it. Absent when there is none, and when the library works it out. */
    default: z.json().optional(),
    description: textSchema,
  })
  .strict()
  .readonly();
export type Property = z.infer<typeof propertySchema>;

const eventSchema = z
  .object({ name: textSchema, detail: textSchema, bubbles: z.boolean(), cancelable: z.boolean(), composed: z.boolean(), description: textSchema })
  .strict()
  .readonly();
const methodSchema = z.object({ name: textSchema, signature: textSchema, description: textSchema }).strict().readonly();
/** A type that the settings, the events or the methods name, with its declaration in TypeScript. */
const typeSchema = z.object({ name: textSchema, declaration: textSchema }).strict().readonly();

/** One component: a custom element with its tag. */
export const componentSchema = z
  .object({
    tag: textSchema,
    description: textSchema,
    properties: z.array(propertySchema).readonly(),
    events: z.array(eventSchema).readonly(),
    methods: z.array(methodSchema).readonly(),
    slots: z.array(namedSchema).readonly(),
    parts: z.array(namedSchema).readonly(),
    types: z.array(typeSchema).readonly(),
    /** The tags of the other components that it renders. */
    uses: z.array(textSchema).readonly(),
    /** Whether the events of the components inside it end at it. Absent when they go on. */
    stopsEvents: z.literal(true).optional(),
  })
  .strict()
  .readonly();
export type Component = z.infer<typeof componentSchema>;

/** The classes of an item: those of a whole element, those of an element inside it (`__`), and those that change its look (`--`). */
const classesSchema = z
  .object({ blocks: z.array(textSchema).readonly(), elements: z.array(textSchema).readonly(), variants: z.array(textSchema).readonly() })
  .strict()
  .readonly();
export type Classes = z.infer<typeof classesSchema>;

/** When and how to use an item, as its authors say it. Each section is Markdown. */
export const guidanceSchema = z
  .object({ whenToUse: textSchema, whenNotToUse: textSchema, contentRules: textSchema, accessibility: textSchema, relatedItems: textSchema })
  .strict()
  .readonly();
export type Guidance = z.infer<typeof guidanceSchema>;

/** What both steps know of an item. The tokens are those that its own stylesheets read, the most used first. An item whose guidance is not written has none. */
const itemFields = {
  id: textSchema,
  title: textSchema,
  category: textSchema,
  classes: classesSchema,
  tokens: z.array(tokenUseSchema).readonly(),
  samples: itemSamplesSchema,
  guidance: guidanceSchema.optional(),
};

/** One item of the library. An item with no component is classes of the stylesheet of the elements. */
export const itemSchema = z
  .object({ ...itemFields, description: textSchema, components: z.array(componentSchema).readonly() })
  .strict()
  .readonly();
export type Item = z.infer<typeof itemSchema>;

/** What is true of the whole library. The name is that of the brand, when the config has one. The base classes are those of the base styles, which belong to no item. The icons are the names that a setting of the type IconName takes. An example is a layout made of items. */
const libraryFields = {
  prefix: textSchema,
  name: textSchema.optional(),
  baseClasses: classesSchema,
  icons: z.array(textSchema).min(1).readonly(),
  examples: z.array(exampleSchema).readonly(),
  ...customPropertyFields,
};

export const libraryDescriptionSchema = z
  .object({ ...libraryFields, items: z.array(itemSchema).min(1).readonly() })
  .strict()
  .readonly();
export type LibraryDescription = z.infer<typeof libraryDescriptionSchema>;

/** What the step before the Stencil build knows of an item: all but its components. An item with components is described by them. */
export const sourceItemSchema = z
  .object({ ...itemFields, description: textSchema.optional() })
  .strict()
  .readonly();
export type SourceItem = z.infer<typeof sourceItemSchema>;

/** The file with which the step before the Stencil build hands the items to the step after it. */
export const SOURCE_ITEMS_FILE = 'items.json';
export const sourceItemsSchema = z
  .object({ ...libraryFields, items: z.array(sourceItemSchema).min(1).readonly() })
  .strict()
  .readonly();
export type SourceItems = z.infer<typeof sourceItemsSchema>;
