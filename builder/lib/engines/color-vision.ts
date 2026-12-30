// How far apart two colors look, to a person with full color vision and to one who sees red and green alike.
import { converter } from 'culori';
import { hexToRgb } from './color.ts';

type Triple = readonly [number, number, number];
type Matrix = readonly [Triple, Triple, Triple];

// The two common kinds of color blindness, as Machado, Oliveira and Fernandes (2009) model them, on linear RGB.
const PROTANOPIA: Matrix = [
  [0.152286, 1.052583, -0.204868],
  [0.114503, 0.786281, 0.099216],
  [-0.003882, -0.048116, 1.051998],
];
const DEUTERANOPIA: Matrix = [
  [0.367322, 0.860646, -0.227968],
  [0.280085, 0.672501, 0.047413],
  [-0.01182, 0.04294, 0.968881],
];

const toOklab = converter('oklab');
const linear = (v: number): number => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const encoded = (v: number): number => {
  const x = Math.min(1, Math.max(0, v));
  return x <= 0.0031308 ? x * 12.92 : 1.055 * x ** (1 / 2.4) - 0.055;
};
const times = (matrix: Matrix, [r, g, b]: Triple): Triple => {
  const row = ([x, y, z]: Triple): number => encoded(x * r + y * g + z * b);
  return [row(matrix[0]), row(matrix[1]), row(matrix[2])];
};

function seen(hex: string, matrix: Matrix | null): Triple {
  const [r, g, b] = hexToRgb(hex);
  const rgb: Triple = [r / 255, g / 255, b / 255];
  const [sr, sg, sb] = matrix === null ? rgb : times(matrix, [linear(rgb[0]), linear(rgb[1]), linear(rgb[2])]);
  const { l, a, b: yellow } = toOklab({ mode: 'rgb', r: sr, g: sg, b: sb });
  return [l, a, yellow];
}

function distance(one: string, other: string, matrix: Matrix | null): number {
  const [x, y] = [seen(one, matrix), seen(other, matrix)];
  return 100 * Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
}

/** How far apart two colors look with full color vision: the distance in OKLab, times 100. Two colors side by side need 15. */
export const seenDistance = (one: string, other: string): number => distance(one, other, null);

/** The same for a person who sees red and green alike, whichever of the two kinds sees less of the difference. Two colors side by side need 8. */
export const colorBlindDistance = (one: string, other: string): number =>
  Math.min(distance(one, other, PROTANOPIA), distance(one, other, DEUTERANOPIA));
