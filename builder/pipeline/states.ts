// Which builders are on. One function decides, so the run, the data of the template, and brand.json always agree.
import { z } from 'zod';
import { orderOf } from './order-of.ts';
import { availabilitySchema, deliverySchema, off, outputBuilderSchema, parseBuilders } from './output-builder.ts';
import type { Availability, BuilderConfig, Environment, Facts, OutputBuilder } from './output-builder.ts';

const builderStateSchema = z.object({ builder: outputBuilderSchema, availability: availabilitySchema }).readonly();
export type BuilderState = z.infer<typeof builderStateSchema>;

const skippedNeed = (builder: OutputBuilder, skipped: ReadonlyMap<string, string>): string | undefined => builder.needs.find((need) => skipped.has(need));

// The need comes before the builder's own answer: a builder whose need is skipped cannot run, whatever else it says.
function availabilityOf(builder: OutputBuilder, skipped: ReadonlyMap<string, string>, config: BuilderConfig, environment: Environment): Availability {
  const need = skippedNeed(builder, skipped);
  if (need === undefined) return builder.enabled(config, environment);
  return off(builder.whenNeedSkipped ?? `needs ${need}, which was skipped (${skipped.get(need)})`);
}

/**
 * Each builder with whether it is on, in the order in which the builders run. This is where the builders enter the pipeline, so each one is checked
 * to be a builder (parseBuilders): a wrong one is refused with an error that names it, and the states hold the checked builders.
 */
export function statesOf(builders: readonly OutputBuilder[], config: BuilderConfig, environment: Environment): readonly BuilderState[] {
  const skipped = new Map<string, string>();
  const states: BuilderState[] = [];
  for (const builder of orderOf(parseBuilders(builders))) {
    const availability = availabilityOf(builder, skipped, config, environment);
    if (!availability.on) skipped.set(builder.name, availability.reason);
    states.push({ builder, availability });
  }
  return states;
}

/** The name of every builder, with whether it is on. */
export function onByName(builders: readonly OutputBuilder[], config: BuilderConfig, environment: Environment): Readonly<Record<string, boolean>> {
  return Object.fromEntries(statesOf(builders, config, environment).map(({ builder, availability }) => [builder.name, availability.on]));
}

/** What one builder delivers, as brand.json lists it: the name of the builder and its files. */
export const builderDeliveriesSchema = z.object({ name: z.string(), files: z.array(deliverySchema).readonly() }).readonly();
export type BuilderDeliveries = z.infer<typeof builderDeliveriesSchema>;

/**
 * The files that each builder that is on will deliver, in the order in which the builders run. A builder that delivers no file is
 * left out: brand.json is bundled into what is delivered, and the name of a builder that makes no file of its own says how the
 * system was made and not what it holds.
 */
export function deliveriesOf(builders: readonly OutputBuilder[], config: BuilderConfig, environment: Environment, facts: Facts): readonly BuilderDeliveries[] {
  return statesOf(builders, config, environment)
    .filter(({ availability }) => availability.on)
    .map(({ builder }) => ({ name: builder.name, files: builder.delivers(facts) }))
    .filter(({ files }) => files.length > 0);
}
