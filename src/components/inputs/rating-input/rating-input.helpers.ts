// The numbers of a rating: how many stars there are, the rating as a number, and how much of each star is filled.
const FEWEST = 2;
const MOST = 10;
const USUAL = 5;

/** The number of stars: 5 unless the page asks for another number from 2 to 10. */
export function starsOf(max: number): number {
  return Math.min(MOST, Math.max(FEWEST, Math.round(max) || USUAL));
}

/** The rating as a number from 0 to the number of stars, to one decimal place. A value that is no number is no rating. */
export function ratingOf(value: string, stars: number): number | null {
  const rating = Number.parseFloat(value);
  return Number.isFinite(rating) ? Math.round(Math.min(stars, Math.max(0, rating)) * 10) / 10 : null;
}

/** How much of one star is filled, as a percentage. Star 5 of a rating of 4.3 is filled for 30 percent. */
export function fillOf(star: number, rating: number): number {
  return Math.round(Math.min(1, Math.max(0, rating - star + 1)) * 100);
}
