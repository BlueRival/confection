// The derived color form: key colors (seeds) in, the explicit color section out. The rest of the pipeline runs on
// the explicit section unchanged. Everything derived is listed in the report.
import { converter } from 'culori';
import { contrast } from './color.ts';
import { describeColor, HARMONY_STEP, harmonyColor, hexFromOklch, MID_LIGHTNESS, MIN_ACHROMATIC, norm } from './harmony.ts';
import type { Described, Harmony, HarmonySide } from './harmony.ts';
import { Zones } from './hue-zones.ts';
import type { Zone } from './hue-zones.ts';
import { colorRamp, neutralRamp, GRADES } from './ramps.ts';
import type { RampStyle } from './ramps.ts';
import { RESERVED, ROLE_BY_POSITION } from './config.ts';
import { known } from '../../pipeline/known.ts';
import { messageOf } from '../../pipeline/builder-error.ts';
import type { LogoColor } from './logo-colors.ts';
import { filled } from '../../boundaries/filled.ts';
import { descriptions } from './descriptions.ts';
import type { Descriptions } from './descriptions.ts';
import type { Config } from '../../config/schema.ts';
import type { Registry } from './registry.ts';

type ColorSection = Config['color'];
/** A key color: its hex and name, its number from 1, how it is described in OKLCH, its hue zone, whether it only serves the brand, and the role it was given. */
type Seed = Described & {
  readonly hex: string;
  readonly name?: string | undefined;
  readonly i: number;
  readonly zone: Zone;
  readonly brandOnly: boolean;
  role: string | null;
};
/** A family of the explicit form that is made here: its name, its hex, the key color it follows (or that it is a functional color), and its line of the report. */
type Family = {
  name: string;
  hex: string;
  seed?: Seed;
  functional?: true;
  zone?: Zone;
  note: string;
  collision?: string;
  brandName?: string;
};
type Anchor = { readonly label: string; readonly seed: Seed };
type Namer = (...candidates: (string | undefined)[]) => string;
type Tint = 'none' | 'low' | 'medium';
/** Gives the key colors of the logo that a config names, strongest first. */
export type ReadLogo = (reference: string) => readonly LogoColor[];
type NeutralHue = 'primary' | 'warm' | 'cool' | 'none';
type Fit = 'keep' | 'snap' | 'strict';
/** The harmony of the second color, with its side when the config names one. */
type Turn = { readonly harmony: Harmony; readonly side: HarmonySide | undefined };
type Context = { readonly colorsOfLogo?: ReadLogo | undefined };
/** What the config says of the neutral. A hue from a hex or a family comes before one by name. */
type NeutralChoice = { readonly tint: Tint; readonly hue: NeutralHue; readonly hueHex?: string | undefined; readonly hueFrom?: string | undefined };
type Neutral = { readonly tint: Tint; readonly hueFrom: string; readonly hueHex: string; readonly hue: number; readonly explicitHue?: true };
type Snapped = { readonly grade: number; readonly hex: string; readonly distance: number };
type Ramp = ReturnType<typeof neutralRamp>;
/** What a key color is fitted against: the neutral ramp, and the style of the ramp it can snap to. */
type Fitting = { readonly neutrals: Ramp; readonly style: RampStyle };
type Passed = Pick<ColorSection, 'roles' | 'ink' | 'ramp' | 'blend' | 'palette'>;
type Problem = { readonly seed: Seed; readonly text: string; readonly job: 'primary' | 'text' };

const toOklab = converter('oklab');

const DERIVED_KEYS = ['seeds', 'fit', 'harmony', 'harmonySide', 'neutral', 'roles', 'ink', 'ramp', 'blend', 'palette'];

// The families of the explicit form, in template order. The error, warning, success, info, and visited roles
// each lie in a hue zone.
const ROLE_ZONE: Readonly<Record<string, string>> = { error: 'red', warning: 'yellow', success: 'green', info: 'cyan', visited: 'purple' };
const MIN_COLLISION_DISTANCE = 18;
const FUNCTIONAL_CHROMA = { min: 0.1, max: 0.19, fallback: 0.15 };
const WARNING_LIGHTNESS = 0.82;
const MIN_TEXT = 4.5;
const COOL_HUE = 250;
const WARM_HUE = 70;

const cap = (s: string): string => (s[0] ?? '').toUpperCase() + s.slice(1);
// A line of the report about a family starts with its role. Alone, "Error: red" reads as a failure of the build.
const reportLine = (line: string): string => cap(line.replace(/^(\w+): /, 'color of $1: '));
const hueDistance = (a: number, b: number): number => Math.abs(((a - b + 540) % 360) - 180);

function fail(path: string, message: string): never {
  throw new Error(`config.color.${path}: ${message}`);
}

function oklabDistance(hexA: string, hexB: string): number {
  const a = toOklab(hexA);
  const b = toOklab(hexB);
  return Math.hypot(a.l - b.l, a.a - b.a, a.b - b.b);
}

function normalizeHexInput(value: string | undefined, path: string): string {
  if (typeof value !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(value)) {
    fail(path, `expected a 6-digit hex color, got ${JSON.stringify(value)}`);
  }
  return value.toUpperCase();
}

function checkInput(color: ColorSection): { fit: Fit; turn: Turn; tint: Tint; hue: NeutralHue } {
  if (color.brand !== undefined || color.families !== undefined) {
    fail('seeds', 'the config has both the derived form (seeds) and the explicit form (brand, families). Use one');
  }
  for (const key of Object.keys(color)) {
    if (!DERIVED_KEYS.includes(key) && key !== 'official') {
      fail(key, 'this key is not part of the derived form');
    }
  }
  const fit = color.fit ?? 'keep';
  const harmony = color.harmony ?? 'analogous';
  const tint = color.neutral?.tint ?? 'low';
  const hue = color.neutral?.hue ?? 'primary';
  return { fit, turn: { harmony, side: color.harmonySide }, tint, hue };
}

function readSeeds(spec: ColorSection['seeds'], context: Context, report: string[]): { hex: string; name?: string | undefined }[] {
  if (spec === null || typeof spec !== 'object') {
    return fail('seeds', 'expected a mapping with from and keys');
  }
  if (spec.from === 'logo') {
    return seedsFromLogoFile(spec, context, report);
  }
  if (!Array.isArray(spec.keys) || spec.keys.length < 1 || spec.keys.length > 8) {
    fail('seeds.keys', 'expected 1 to 8 key colors');
  }
  return spec.keys.map((k, i) => ({ hex: normalizeHexInput(k?.hex, `seeds.keys[${i}].hex`), name: k?.name }));
}

function readLogo(reference: string, read: ReadLogo): readonly LogoColor[] {
  try {
    return read(reference);
  } catch (error) {
    return fail('seeds.logo', `${reference}: ${messageOf(error)}`);
  }
}

function seedsFromLogoFile(spec: NonNullable<ColorSection['seeds']>, context: Context, report: string[]): { hex: string }[] {
  const reference = spec.logo;
  if (reference === undefined) {
    return fail('seeds.logo', 'name the file of the logo, an SVG or a PNG');
  }
  if (context.colorsOfLogo === undefined) {
    return fail('seeds.logo', 'the logo cannot be read because no reader was given');
  }
  const clusters = readLogo(reference, context.colorsOfLogo);
  const list = clusters.map((c, i) => `${i + 1}. ${c.hex} (${(c.share * 100).toFixed(1)} percent)`).join(', ');
  report.push(`Key colors read from the logo ${reference}, strongest first: ${list}.`);
  return clusters.map((c) => ({ hex: c.hex }));
}

// A family or brand color name: lower case letters and digits, not reserved, not used yet.
const clean = (name: string | undefined): string =>
  String(name ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

function makeNamer(): Namer {
  const used = new Set([...RESERVED, 'spectrum', 'official']);
  return (...candidates: (string | undefined)[]): string => {
    const valid = candidates.map(clean).filter((c) => /^[a-z][a-z0-9]*$/.test(c));
    const free = valid.find((c) => !used.has(c));
    if (free) {
      used.add(free);
      return free;
    }
    let n = 2;
    while (used.has(`${valid[0]}${n}`)) {
      n++;
    }
    used.add(`${valid[0]}${n}`);
    return `${valid[0]}${n}`;
  };
}

function median(values: readonly number[]): number {
  const sorted = [...values].toSorted((a, b) => a - b);
  const mid = sorted.length >> 1;
  return sorted.length % 2 ? (sorted[mid] ?? 0) : ((sorted[mid - 1] ?? 0) + (sorted[mid] ?? 0)) / 2;
}

function functionalChroma(seeds: readonly Described[]): number {
  const held = seeds.map((s) => s.c).filter((c) => c >= FUNCTIONAL_CHROMA.min && c <= FUNCTIONAL_CHROMA.max);
  return held.length > 0 ? median(held) : FUNCTIONAL_CHROMA.fallback;
}

// A functional color at a hue. The warning color is light. The others are mid, and darkened until white text
// reaches 4.5:1 on them.
function functionalHex(role: string, hue: number, chroma: number): string {
  if (role === 'warning') {
    return hexFromOklch(WARNING_LIGHTNESS, chroma, hue);
  }
  let l = MID_LIGHTNESS;
  let hex = hexFromOklch(l, chroma, hue);
  while (contrast(hex, '#FFFFFF') < MIN_TEXT && l > 0.3) {
    l -= 0.02;
    hex = hexFromOklch(l, chroma, hue);
  }
  return hex;
}

// A hue at least 18 degrees from every anchor hue, as close to the zone center as that allows. The candidates are
// the center and the points 18 degrees either side of each anchor.
function placeAway(zones: Zones, zone: Zone, anchorHues: readonly number[]): number {
  const center = zones.center(zone);
  const clear = (h: number): boolean => anchorHues.every((a) => hueDistance(h, a) >= MIN_COLLISION_DISTANCE - 1e-9);
  const candidates = [center, ...anchorHues.flatMap((a) => [norm(a + MIN_COLLISION_DISTANCE), norm(a - MIN_COLLISION_DISTANCE)])];
  const free = candidates.filter(clear).toSorted((a, b) => hueDistance(a, center) - hueDistance(b, center));
  return free[0] ?? center;
}

// The roles a key color can be named for in color.roles. The primary is always key color 1.
const CHOSEN_ROLES = ['accent', 'info', 'success', 'warning', 'error', 'visited'] as const;

// color.roles.<role> naming a key color, by name or as seed:<number> counting from 1. Any other value is a family
// name of the explicit form and stays in the passed-through roles.
function readChosen(color: ColorSection, seeds: readonly Seed[]): Map<string, Seed> {
  const roles = color.roles;
  const chosen = new Map<string, Seed>();
  for (const role of CHOSEN_ROLES) {
    const value = roles?.[role];
    if (typeof value !== 'string') {
      continue;
    }
    const seed = value.startsWith('seed:') ? seedByNumber(value, seeds, role) : seeds.find((s) => s.name !== undefined && String(s.name) === value);
    if (!seed) {
      continue;
    }
    const at = `roles.${role}`;
    if (seed.i === 1) {
      fail(at, `${value} is the primary key color, which cannot also be the ${role}`);
    }
    if (seed.brandOnly) {
      fail(at, `${value} has no hue to anchor a family (chroma below ${MIN_ACHROMATIC}, or named ink)`);
    }
    const twin = [...chosen].find(([, other]) => other === seed);
    if (twin) {
      fail(at, `${value} is already the ${twin[0]} color`);
    }
    chosen.set(role, seed);
  }
  return chosen;
}

function seedByNumber(value: string, seeds: readonly Seed[], role: string): Seed | undefined {
  const n = Number(value.slice(5));
  const seed = Number.isInteger(n) ? seeds.find((s) => s.i === n) : undefined;
  if (!seed) {
    return fail(`roles.${role}`, `${value} is not a key color: expected seed:1 to seed:${seeds.length}`);
  }
  return seed;
}

function withoutChosen(passed: Passed, chosen: ReadonlyMap<string, Seed>): Passed {
  if (!passed.roles || chosen.size === 0) {
    return passed;
  }
  const roles = Object.fromEntries(Object.entries(passed.roles).filter(([role]) => !chosen.has(role)));
  return { ...passed, roles };
}

function describeSeed({ s, seed, role }: { s: string; seed: number; role: string }, words: Descriptions['derived']): string {
  return role === 'brandOnly' ? filled(words.brandOnly, { name: cap(s), seed }) : filled(words.anchor, { name: cap(s), seed, role });
}

/** The name of a main color that the brand file gives none: its hue zone, or how light it is when it has no hue. */
function nameOfPrimary({ l, c, zone }: Seed): string {
  if (c >= MIN_ACHROMATIC) {
    return zone.name;
  }
  if (l < 0.4) {
    return 'charcoal';
  }
  return l > 0.9 ? 'pearl' : 'silver';
}

// The roles whose key color is found by its hue alone, among the key colors from the third on. The second key color is the accent, whatever its hue.
const MEANING_ROLES = ['error', 'warning', 'success', 'info'] as const;

// A key color that no role has yet, and that has a hue to make the shades of a role from.
const isFree = (s: Seed): boolean => s.i > 1 && !s.role && !s.brandOnly;

// The zones that a neighbor of the main color keeps out of: those of the key colors with a role, of the meanings, and of the links that were opened.
function takenBy(families: ReadonlyMap<string, Family>, visitedZone: Zone, zoneOf: (role: string) => Zone): Set<string> {
  const ofKeys = [...families.values()].flatMap(({ seed }) => seed?.zone.name ?? []);
  return new Set([...ofKeys, ...MEANING_ROLES.map((role) => zoneOf(role).name), visitedZone.name]);
}

type RoleSearch = {
  readonly seeds: readonly Seed[];
  readonly zones: Zones;
  readonly name: Namer;
  readonly chroma: number;
  readonly claim: (seed: Seed, role: string) => Seed;
};
type RolePlace = { readonly role: string; readonly zone: Zone; readonly anchors: readonly Anchor[] };

/**
 * The family of a role with a meaning: the first free key color in the hue zone of the role, or a color that is made there, away from the key
 * colors that already have a role in that zone.
 */
function roleFamily({ role, zone, anchors }: RolePlace, { seeds, zones, name, chroma, claim }: RoleSearch): Family {
  const isClear = (s: Seed): boolean => anchors.every((a) => hueDistance(s.h, a.seed.h) >= MIN_COLLISION_DISTANCE);
  const seed = seeds.find((s) => isFree(s) && s.zone.name === zone.name && isClear(s));
  if (seed) {
    const note = `${role}: seed ${seed.i} (${seed.hex}), in the ${zone.name} zone.`;
    return { name: name(seed.name, zone.name, zone.alt), hex: seed.hex, seed: claim(seed, role), note };
  }
  const collides = anchors.length > 0;
  const hue = collides
    ? placeAway(
        zones,
        zone,
        anchors.map((a) => a.seed.h),
      )
    : zones.center(zone);
  const hex = functionalHex(role, hue, chroma);
  const label = name(...(collides ? [zone.alt, zone.name] : [zone.name, zone.alt]));
  const how = `functional color ${hex} at hue ${Math.round(hue)}, chroma ${chroma.toFixed(3)}, because no other key color lies in the ${zone.name} zone`;
  const made: Family = { name: label, hex, functional: true, zone, note: `${role}: ${label}, ${how}.` };
  return collides ? { ...made, collision: collisionLine(role, label, hue, zone, anchors) } : made;
}

/**
 * Assigns the 7 colored families: the primary, the roles that a config names, the accent, the 4 meanings in their hue zones, and the links that
 * were opened. The order of the key colors is their priority: the second one is the accent, whatever its hue, and a meaning in its zone gets a
 * color of its own away from it. A second key color without a hue leaves the accent to the first key color with a hue that the meanings leave.
 */
function assignFamilies(seeds: readonly Seed[], turn: Turn, zones: Zones, name: Namer, chosen: ReadonlyMap<string, Seed>): Map<string, Family> {
  const primary = known(seeds[0], 'There is no key color');
  const families = new Map<string, Family>();
  const claim = (seed: Seed, role: string): Seed => {
    seed.role = role;
    return seed;
  };
  families.set('primary', {
    name: name(primary.name, nameOfPrimary(primary)),
    hex: primary.hex,
    seed: claim(primary, 'primary'),
    note: `primary: seed 1 (${primary.hex}), ${primary.c < MIN_ACHROMATIC ? 'without a hue' : `in the ${primary.zone.name} zone`}.`,
  });
  // A named key color anchors its role before the zone search, so the zone search cannot take it for another role.
  for (const [role, seed] of chosen) {
    const note = `${role}: seed ${seed.i} (${seed.hex}), in the ${seed.zone.name} zone, named by roles.${role}.`;
    families.set(role, { name: name(seed.name, seed.zone.name, seed.zone.alt), hex: seed.hex, seed: claim(seed, role), note });
  }
  const search: RoleSearch = { seeds, zones, name, chroma: functionalChroma(seeds), claim };
  const zoneOf = (role: string): Zone => zones.named(ROLE_ZONE[role] ?? role);
  // The key colors that have a role in a zone: a color that is made for a role in that zone keeps away from them.
  const anchorsIn = (zone: Zone): Anchor[] => [...families].flatMap(([label, { seed }]) => (seed?.zone.name === zone.name ? [{ label, seed }] : []));
  const visitedZone = zones.named(['purple', 'indigo'].includes(primary.zone.name) ? 'pink' : 'purple');
  const visited = (): void => {
    if (!chosen.has('visited')) {
      families.set('visited', roleFamily({ role: 'visited', zone: visitedZone, anchors: anchorsIn(visitedZone) }, search));
    }
  };
  const accent = (): void => {
    if (!chosen.has('accent')) {
      families.set('accent', pickAccent({ seeds, primary, taken: takenBy(families, visitedZone, zoneOf), turn, zones, name, claim }));
    }
  };
  const second = seeds[1];
  const isSecond = second !== undefined && isFree(second);
  if (isSecond) {
    accent();
  }
  for (const role of MEANING_ROLES.filter((one) => !chosen.has(one))) {
    families.set(role, roleFamily({ role, zone: zoneOf(role), anchors: anchorsIn(zoneOf(role)) }, search));
  }
  // The links that were opened come before an accent that is found late, as they did, so the names of the families stay. They wait for an accent
  // that lies in their own zone.
  const first = chosen.has('accent') ? undefined : seeds.find(isFree);
  const late = first?.zone.name === visitedZone.name ? [accent, visited] : [visited, accent];
  for (const step of isSecond ? [visited] : late) {
    step();
  }
  return families;
}

function collisionLine(role: string, label: string, hue: number, zone: Zone, anchors: readonly Anchor[]): string {
  const primaryOnly = anchors.length === 1 && anchors[0]?.label === 'primary';
  const apart = (a: Anchor): string => `${Math.round(hueDistance(hue, a.seed.h))} degrees from the ${a.label}`;
  const [only] = anchors;
  if (primaryOnly && only !== undefined) {
    return `Collision to review: the primary (${only.seed.hex}) lies in the ${zone.name} zone, which the ${role} family uses. The ${role} family is ${label}, a functional color at hue ${Math.round(hue)}, ${apart(only)}.`;
  }
  const who = anchors.map((a) => `the ${a.label} (${a.seed.hex})`).join(' and ');
  const where = anchors.map(apart).join(' and ');
  return `Collision to review: ${who} ${anchors.length === 1 ? 'lies' : 'lie'} in the ${zone.name} zone, so the ${role} family was moved to ${label}, a functional color at hue ${Math.round(hue)}, ${where}.`;
}

// A neighbor of the main color turns the other way when the first way leads to the hue of an error, a warning or another meaning.
function freeSide(primary: Seed, { harmony, taken, zones }: { harmony: Harmony; taken: ReadonlySet<string>; zones: Zones }): HarmonySide {
  const step = HARMONY_STEP[harmony];
  const isTaken = (hue: number): boolean => taken.has(zones.of(norm(hue)).name);
  return harmony === 'analogous' && isTaken(primary.h + step) && !isTaken(primary.h - step) ? 'counterclockwise' : 'clockwise';
}

function pickAccent({
  seeds,
  primary,
  taken,
  turn,
  zones,
  name,
  claim,
}: {
  seeds: readonly Seed[];
  primary: Seed;
  taken: ReadonlySet<string>;
  turn: Turn;
  zones: Zones;
  name: Namer;
  claim: (seed: Seed, role: string) => Seed;
}): Family {
  const seed = seeds.find(isFree);
  if (seed) {
    return {
      name: name(seed.name, seed.zone.name, seed.zone.alt),
      hex: seed.hex,
      seed: claim(seed, 'accent'),
      note: `accent: seed ${seed.i} (${seed.hex}), in the ${seed.zone.name} zone.`,
    };
  }
  const { harmony } = turn;
  const hex = harmonyColor(primary.hex, harmony, turn.side ?? freeSide(primary, { harmony, taken, zones }));
  const { h: hue } = describeColor(hex);
  const zone = zones.of(hue);
  const label = name(zone.name, zone.alt);
  return {
    name: label,
    hex,
    functional: true,
    zone,
    note: `accent: ${label}, a color derived from the primary by the ${harmony} harmony, at hue ${Math.round(hue)}, ${hex}.`,
  };
}

// The color that the config gives the neutral its hue from: a hex, or the color of a family.
function chosenHueHex({ hueHex, hueFrom }: NeutralChoice, families: readonly Family[]): string | undefined {
  if (hueHex !== undefined || hueFrom === undefined) {
    return hueHex;
  }
  const family = families.find((one) => one.name === hueFrom);
  return family?.hex ?? fail('neutral.hueFrom', `expected one of the families: ${families.map((one) => one.name).join(', ')}`);
}

function neutralSpec(choice: NeutralChoice, families: readonly Family[], primary: { readonly family: Family; readonly seed: Seed }): Neutral {
  const { tint, hue } = choice;
  const { family: primaryFamily, seed: primarySeed } = primary;
  const chosen = chosenHueHex(choice, families);
  if (chosen !== undefined && tint !== 'none') {
    return { tint, hueFrom: primaryFamily.name, hueHex: chosen, hue: describeColor(chosen).h, explicitHue: true };
  }
  if (tint === 'none' || hue === 'none') {
    return { tint: 'none', hueFrom: primaryFamily.name, hueHex: primarySeed.hex, hue: primarySeed.h };
  }
  if (hue === 'primary') {
    return { tint, hueFrom: primaryFamily.name, hueHex: primarySeed.hex, hue: primarySeed.h };
  }
  const h = hue === 'cool' ? COOL_HUE : WARM_HUE;
  return { tint, hueFrom: primaryFamily.name, hueHex: hexFromOklch(0.5, 0.05, h), hue: h, explicitHue: true };
}

function neutralName(spec: Neutral, name: Namer, given: string | undefined): string {
  if (spec.tint === 'none') {
    return name(given, 'gray', 'slate', 'stone');
  }
  const warm = spec.hue < 110 || spec.hue >= 330;
  return warm ? name(given, 'stone', 'slate', 'gray') : name(given, 'slate', 'stone', 'gray');
}

// The brand colors must be able to do their job. The primary is text on the light surfaces. Every other brand
// color carries text, in white or in the dark neutral.
function fitProblems(seeds: readonly Seed[], ramp: Ramp): Problem[] {
  const problems: Problem[] = [];
  const white = '#FFFFFF';
  for (const s of seeds) {
    if (s.i === 1) {
      const onWhite = contrast(s.hex, white);
      const onSurface = contrast(s.hex, ramp[5]);
      if (Math.min(onWhite, onSurface) < MIN_TEXT) {
        problems.push({
          seed: s,
          text: `${onWhite.toFixed(2)}:1 on white and ${onSurface.toFixed(2)}:1 on the lightest neutral, needs ${MIN_TEXT}:1 on both`,
          job: 'primary',
        });
      }
    } else {
      const best = Math.max(contrast(s.hex, white), contrast(s.hex, ramp[90]));
      if (best < MIN_TEXT) {
        problems.push({ seed: s, text: `${best.toFixed(2)}:1 with white or the dark neutral, needs ${MIN_TEXT}:1`, job: 'text' });
      }
    }
  }
  return problems;
}

function jobDone(hex: string, primary: boolean, ramp: Ramp): boolean {
  if (primary) {
    return Math.min(contrast(hex, '#FFFFFF'), contrast(hex, ramp[5])) >= MIN_TEXT;
  }
  return Math.max(contrast(hex, '#FFFFFF'), contrast(hex, ramp[90])) >= MIN_TEXT;
}

// The grades of a ramp are solved to fixed luminances, so the darkest grade carries white text and the lightest carries dark text: some grade
// of every ramp does the job.
function snapSeed(seed: Seed, { neutrals, style }: Fitting): Snapped {
  const own = colorRamp(seed.hex, style);
  const candidates = GRADES.filter((g) => jobDone(own[g], seed.i === 1, neutrals));
  const first = known(candidates[0], `No grade of the ramp of key color ${seed.i} (${seed.hex}) can do its job`);
  const grade = candidates.reduce((best, g) => (oklabDistance(own[g], seed.hex) < oklabDistance(own[best], seed.hex) ? g : best), first);
  return { grade, hex: own[grade], distance: oklabDistance(own[grade], seed.hex) };
}

function applyFit(fit: Fit, seeds: readonly Seed[], fitting: Fitting, report: string[]): Map<number, Snapped> {
  const problems = fitProblems(seeds, fitting.neutrals);
  const moved = new Map<number, Snapped>();
  if (fit === 'strict' && problems.length > 0) {
    const lines = problems.map((p) => `seed ${p.seed.i} (${p.seed.hex}) as ${p.job === 'primary' ? 'the primary' : 'a text carrier'}: ${p.text}`);
    fail('fit', `strict: ${problems.length} key color${problems.length === 1 ? '' : 's'} cannot do the job: ${lines.join('; ')}`);
  }
  for (const p of problems) {
    if (fit === 'keep') {
      report.push(
        `Key color ${p.seed.i} (${p.seed.hex}) cannot do its job: ${p.text}. It is kept. The token pipeline substitutes a ramp grade where the color is used as text.`,
      );
      continue;
    }
    const snapped = snapSeed(p.seed, fitting);
    moved.set(p.seed.i, snapped);
    report.push(
      `Key color ${p.seed.i} (${p.seed.hex}) cannot do its job: ${p.text}. It snapped to ramp grade ${snapped.grade}, ${snapped.hex}, an OKLab distance of ${snapped.distance.toFixed(3)}. The source value is kept under color.brand.official.`,
    );
  }
  return moved;
}

function passThrough(color: ColorSection): Passed {
  return {
    ...(color.roles !== undefined ? { roles: color.roles } : {}),
    ...(color.ink !== undefined ? { ink: color.ink } : {}),
    ...(color.palette !== undefined ? { palette: color.palette } : {}),
    ramp: color.ramp,
    blend: color.blend,
  };
}

/**
 * What the pages use a key color for: the role whose shades are made from it, `no-hue` for a gray, a black, a white or an ink, which has no hue to
 * make shades from, and `unused` for a color with a hue that no role is left for.
 */
export const KEY_USES = ['primary', 'accent', 'error', 'warning', 'success', 'info', 'visited', 'no-hue', 'unused'] as const;
export type KeyUse = (typeof KEY_USES)[number];

function useOf({ role, brandOnly }: Seed): KeyUse {
  const use = KEY_USES.find((one) => one === role);
  return use ?? (brandOnly ? 'no-hue' : 'unused');
}

/** The explicit form that the derived form gives, and what the build says about the key colors. */
export interface Derived {
  readonly color: ColorSection;
  readonly report: string[];
  /** The name of each key color, in their order. */
  readonly stated: readonly string[];
  readonly asked: readonly string[];
  /** What the pages use each key color for, in their order. */
  readonly keyUses: readonly KeyUse[];
}

/**
 * The explicit form of the color section that is made from key colors (seeds), with what was derived in the report, the names of the key colors (`stated`), and the
 * name of a second color that the config asked for with a harmony (`asked`). The key colors of a logo come from `colorsOfLogo`, which gets the reference that the section names.
 */
export function deriveExplicit(colorSection: ColorSection, context: Context, registry: Registry): Derived {
  const { fit, turn, tint, hue } = checkInput(colorSection);
  const { harmony } = turn;
  const report: string[] = [];
  const zones = new Zones(registry);
  const seeds = readSeeds(colorSection.seeds, context, report).map((s, k): Seed => {
    const d = describeColor(s.hex);
    return { ...s, i: k + 1, ...d, zone: zones.of(d.h), brandOnly: d.c < MIN_ACHROMATIC || String(s.name).toLowerCase() === 'ink', role: null };
  });
  const name = makeNamer();
  const chosen = readChosen(colorSection, seeds);
  const families = assignFamilies(seeds, turn, zones, name, chosen);
  const primaryFamily = known(families.get('primary'), 'There is no primary family');
  const firstSeed = known(seeds[0], 'There is no key color');
  const choice = { ...colorSection.neutral, tint, hue };
  const spec = neutralSpec(choice, [...families.values()], { family: primaryFamily, seed: firstSeed });
  const neutral = neutralName(spec, name, choice.name);
  const neutrals = neutralRamp(spec.hueHex, spec.tint);
  for (const f of families.values()) {
    f.brandName = f.name;
  }
  const moved = applyFit(fit, seeds, { neutrals, style: colorSection.ramp }, report);
  const brand: { name: string; hex: string; description: string }[] = [];
  const brandNameOf = new Map<number, string>();
  const official: { name: string; hex: string; description: string }[] = [];
  const familyOf = (role: string): Family => known(families.get(role), `There is no family for ${role}`);
  const words = descriptions(registry).derived;
  for (const s of seeds) {
    const fam = [...families.entries()].find(([, f]) => f.seed === s);
    const brandName = fam ? fam[1].name : name(s.name, s.brandOnly ? 'neutral' : s.zone.name, s.zone.alt);
    brandNameOf.set(s.i, brandName);
    const snap = moved.get(s.i);
    const description = describeSeed({ s: brandName, seed: s.i, role: fam ? fam[0] : 'brandOnly' }, words);
    brand.push({
      name: brandName,
      hex: snap ? snap.hex : s.hex,
      description: snap ? filled(words.moved, { description, grade: snap.grade }) : description,
    });
    if (snap) {
      official.push({ name: brandName, hex: s.hex, description: filled(words.source, { name: brandName, grade: snap.grade }) });
    }
  }
  const order = ['primary', 'error', 'visited', 'success', 'warning', 'accent', 'info'];
  for (const role of order) {
    const f = familyOf(role);
    if (f.seed) {
      continue;
    }
    brand.push({
      name: f.name,
      hex: f.hex,
      description:
        role === 'accent' ? filled(words.functionalAccent, { name: f.name, role, harmony }) : filled(words.functional, { name: f.name, role }),
    });
  }
  for (const role of order) {
    report.push(...[familyOf(role).note, familyOf(role).collision].filter(Boolean).map((l) => reportLine(String(l))));
  }
  const famList = order.map((role) => {
    const f = familyOf(role);
    return { name: f.name, anchor: f.seed ? f.seed.hex : f.hex };
  });
  report.push(
    `Neutral: ${neutral}, tint ${spec.tint}${spec.tint === 'none' ? '' : `, hue from ${choice.hueHex ?? choice.hueFrom ?? (hue === 'primary' ? 'the primary' : hue)}`}.`,
  );
  const firstFamily = known(famList[0], 'There is no family');
  const color = {
    brand,
    ...(official.length > 0 || colorSection.official ? { official: [...official, ...(colorSection.official ?? [])] } : {}),
    families: [...famList, { name: neutral }],
    neutral: {
      name: neutral,
      tint: spec.tint,
      ...(spec.explicitHue ? { hueHex: spec.hueHex, hueFrom: firstFamily.name } : { hueFrom: firstFamily.name }),
    },
    ...withoutChosen(passThrough(colorSection), chosen),
  };
  // A config that names a harmony asks for a second color. Without one, the color is there for the pages of a person, and no component uses it.
  const accent = familyOf('accent');
  const asked = colorSection.harmony !== undefined && accent.seed === undefined ? [accent.name] : [];
  const stated = seeds.map((seed) => known(brandNameOf.get(seed.i), `Key color ${seed.i} has no name`));
  return { color, report, asked, stated, keyUses: seeds.map(useOf) };
}

// The harmony of an accent that the explicit form makes: the default of the derived form.
const FILL_HARMONY = 'analogous';
const HEX = /^#[0-9a-fA-F]{6}$/;

// What the config gives for each of the first seven families: its role, its name, and its color (its anchor, or the brand color of its name; null
// where it gives none).
type Explicit = { readonly brand: NonNullable<ColorSection['brand']>; readonly families: NonNullable<ColorSection['families']> };
type Given = {
  readonly role: (typeof ROLE_BY_POSITION)[number];
  readonly i: number;
  readonly name: string | undefined;
  readonly color: (Described & { readonly hex: string }) | null;
};

function givenFamilies(color: Explicit): Given[] {
  return ROLE_BY_POSITION.map((role, i) => {
    const family = color.families[i];
    const hex = family?.anchor ?? color.brand.find((entry) => entry.name === family?.name)?.hex;
    return { role, i, name: family?.name, color: typeof hex === 'string' && HEX.test(hex) ? { hex, ...describeColor(hex) } : null };
  });
}

// The color that is made for a role that the config gives no color for, as the derived form makes one: the accent from the primary by the harmony,
// any other in the part of the hue circle of its role, away from the colors that the config gives there.
function madeColor(role: string, colors: readonly (Described & { readonly hex: string })[], zones: Zones): { hex: string; how: string } {
  const primary = known(colors[0], 'There is no first family color');
  if (role === 'accent') {
    const hex = harmonyColor(primary.hex, FILL_HARMONY);
    return { hex, how: `made from the first family by the ${FILL_HARMONY} harmony, at hue ${Math.round(describeColor(hex).h)}` };
  }
  const visitedZone = ['purple', 'indigo'].includes(zones.of(primary.h).name) ? 'pink' : 'purple';
  const zone = zones.named(role === 'visited' ? visitedZone : (ROLE_ZONE[role] ?? role));
  const near = colors.filter((each) => zones.of(each.h).name === zone.name).map((each) => each.h);
  const hue = near.length > 0 ? placeAway(zones, zone, near) : zones.center(zone);
  return { hex: functionalHex(role, hue, functionalChroma(colors)), how: `a functional color at hue ${Math.round(hue)}, in the ${zone.name} zone` };
}

// What a family with no color gets: a made color, as its anchor and as a brand color of its name, with the line of the report that says so.
function additionFor(
  { role, i, name }: Given & { readonly name: string },
  colors: readonly (Described & { readonly hex: string })[],
  { zones, words }: { zones: Zones; words: Descriptions['derived'] },
) {
  const { hex, how } = madeColor(role, colors, zones);
  const description = filled(role === 'accent' ? words.filledAccent : words.filled, { name, role, harmony: FILL_HARMONY });
  return {
    i,
    anchor: hex,
    brand: { name, hex, description },
    line: `${role}: ${name}, ${how}, ${hex}, because the config gives no brand color and no anchor for it.`,
  };
}

type Fillable = Pick<ColorSection, 'brand' | 'families'> | undefined;

const isExplicitForm = (color: Fillable): color is Explicit => Array.isArray(color?.brand) && Array.isArray(color?.families);

/**
 * The explicit color section with a color for every family. A family that has no anchor and no brand color of its name gets an anchor, and a brand
 * color of its name, made the way the derived form makes a color for a role that no key color serves. The report has a line for each. A family that
 * has an anchor and no brand color stays as it is: the engines have a stand-in for its brand color. A section that needs nothing is given back as it
 * is, and so is one whose first family has no color or that is not of the form: the check of the config says so.
 */
export function fillFamilies<Section extends Fillable>(
  colorSection: Section,
  registry: Registry,
): { readonly color: Section; readonly report: string[] };
export function fillFamilies(color: Fillable, registry: Registry): { readonly color: Fillable; readonly report: string[] } {
  if (!isExplicitForm(color)) {
    return { color, report: [] };
  }
  const given = givenFamilies(color).filter((family): family is Given & { readonly name: string } => typeof family.name === 'string');
  if (given[0]?.color === undefined || given[0].color === null) {
    return { color, report: [] };
  }
  const colors = given.flatMap((family) => (family.color === null ? [] : [family.color]));
  const made = { zones: new Zones(registry), words: descriptions(registry).derived };
  const additions = given.filter((family) => family.color === null).map((family) => additionFor(family, colors, made));
  if (additions.length === 0) {
    return { color, report: [] };
  }
  const families = color.families.map((family, i) => {
    const anchor = additions.find((each) => each.i === i)?.anchor;
    return anchor === undefined ? family : { ...family, anchor };
  });
  return {
    color: { ...color, brand: [...color.brand, ...additions.map((each) => each.brand)], families },
    report: additions.map((each) => reportLine(each.line)),
  };
}
