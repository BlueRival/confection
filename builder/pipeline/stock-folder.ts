// Where the stock is. The stock is the data the token engines read: the font table and the font files, the base token files, the role table, the elevation, the
// hue zones, the icon sets, the token roles, and the token descriptions. This is the one module that names the folder.
import path from 'node:path';

/** The absolute path of the stock folder, beside the builder's code. */
export const STOCK_FOLDER = path.join(import.meta.dirname, '..', 'stock');

/** The name of a file of the stock as a message says it: `stock/<relative>`. */
export const stockFileName = (relative: string): string => `stock/${relative}`;
