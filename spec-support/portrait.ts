// A drawn portrait as the address of a photo, so the samples need no files.
export const portrait = (ground: string, coat: string): string =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect width="96" height="96" fill="${ground}"/><path d="M10 96 Q12 64 48 64 T86 96Z" fill="${coat}"/><circle cx="48" cy="40" r="19" fill="#d9a47c"/><path d="M28 38 Q28 16 48 16 T68 38 Q60 28 48 28 T28 38Z" fill="#3b2a22"/></svg>`)}`;
