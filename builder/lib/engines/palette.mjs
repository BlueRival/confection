// The primitive colors as one lookup, so aliases can be resolved while the semantic tokens are chosen.
import { flatten, aliasTarget, resolveColor } from './tokens.mjs';

export function makePalette(cfg, { rampsObj, brandObj, chartObj }) {
  const primitives = new Map([...flatten(rampsObj), ...flatten(brandObj), ...flatten(chartObj)]);
  const hexOfAlias = (alias) => resolveColor(aliasTarget(alias), primitives).hex;
  const neutral = (grade) => hexOfAlias(`{color.${cfg.neutral.name}.${grade}}`);
  const inkHex = cfg.ink ? cfg.ink.hex : neutral(95);
  const shadowHex = cfg.shape.shadowColor === 'ink' ? inkHex : neutral(90);
  return { primitives, hexOfAlias, inkHex, shadowHex };
}
