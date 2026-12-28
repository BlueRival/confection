// How a message names a file of the stock.

/** The name of a file of the stock as a message says it: `stock/<relative>`. */
export const stockFileName = (relative: string): string => `stock/${relative}`;
