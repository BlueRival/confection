// The logos of the made-up companies in the samples of diagrams. Each is the address of a picture, so the samples need no files.
const logo = (art: string): string =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24">${art}</svg>`)}`;

/** An online shop. */
export const BRIGHTCART = logo('<rect width="24" height="24" rx="6" fill="#c2410c"/><path d="M6 8h12l-1.5 8h-9z" fill="white"/>');
/** A payment company. */
export const COINWELL = logo('<circle cx="9" cy="12" r="7" fill="#6d28d9"/><circle cx="16" cy="12" r="6" fill="#0e9488" fill-opacity="0.85"/>');
/** A carrier. */
export const NORTHHAUL = logo('<path d="M12 1l11 21H1z" fill="#1d4ed8"/><path d="M12 9l5 10H7z" fill="white"/>');
/** A message service. */
export const PINGPOST = logo('<circle cx="12" cy="12" r="11" fill="#15803d"/><path d="M5 9l7 5 7-5v7H5z" fill="white"/>');
/** A supplier of wood. */
export const MAPLEWORKS = logo(
  '<g fill="#a16207"><rect x="1" y="1" width="10" height="10"/><rect x="13" y="1" width="10" height="10" rx="5"/><rect x="1" y="13" width="10" height="10" rx="5"/><rect x="13" y="13" width="10" height="10"/></g>',
);
/** A supplier of cloth. */
export const FIBRA = logo(
  '<path d="M2 6c5-5 15 5 20 0M2 12c5-5 15 5 20 0M2 18c5-5 15 5 20 0" fill="none" stroke="#be185d" stroke-width="3" stroke-linecap="round"/>',
);
