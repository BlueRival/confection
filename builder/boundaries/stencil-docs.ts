// The list of components that the Stencil build writes (its docs-json output), as far as the description of the library reads it.
import { z } from 'zod';

const referencesSchema = z.record(z.string(), z.object({ id: z.string().optional() })).readonly();
const complexTypeSchema = z.object({ references: referencesSchema });
const namedSchema = z.object({ name: z.string(), docs: z.string() });

const propSchema = z.object({
  name: z.string(),
  type: z.string(),
  attr: z.string().optional(),
  docs: z.string(),
  default: z.string().optional(),
  values: z.array(z.object({ type: z.string(), value: z.string().optional() })),
  complexType: complexTypeSchema.extend({ original: z.string() }),
});
export type DocsProp = z.infer<typeof propSchema>;

const componentSchema = z.object({
  filePath: z.string(),
  tag: z.string(),
  docs: z.string(),
  props: z.array(propSchema),
  events: z.array(
    z.object({
      event: z.string(),
      detail: z.string(),
      bubbles: z.boolean(),
      cancelable: z.boolean(),
      composed: z.boolean(),
      docs: z.string(),
      complexType: complexTypeSchema,
    }),
  ),
  methods: z.array(z.object({ name: z.string(), signature: z.string(), docs: z.string(), complexType: complexTypeSchema })),
  slots: z.array(namedSchema),
  parts: z.array(namedSchema),
  dependencies: z.array(z.string()),
  docsTags: z.array(z.object({ name: z.string() })).default([]),
});
export type DocsComponent = z.infer<typeof componentSchema>;

/** The declaration of each type that a component names, by the id that its references give. */
const typeLibrarySchema = z.record(z.string(), z.object({ declaration: z.string() })).readonly();
export type TypeLibrary = z.infer<typeof typeLibrarySchema>;

export const stencilDocsSchema = z.object({ components: z.array(componentSchema).min(1), typeLibrary: typeLibrarySchema });
export type StencilDocs = z.infer<typeof stencilDocsSchema>;
