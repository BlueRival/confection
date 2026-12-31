// The marks of the companies whose accounts people sign in with, drawn simply for the samples of the sign-in page. A real page uses the files and follows the rules
// that each company gives out for its button.
const mark = (art: string): string =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">${art}</svg>`)}`;

const MARKS = {
  Google: mark(
    '<g fill="none" stroke-width="4"><path d="M4.75 8.62A8 8 0 0 1 17.95 6.65" stroke="#ea4335"/><path d="M4.75 15.38A8 8 0 0 1 4.75 8.62" stroke="#fbbc05"/><path d="M17.14 18.13A8 8 0 0 1 4.75 15.38" stroke="#34a853"/><path d="M12.4 12H20A8 8 0 0 1 17.14 18.13" stroke="#4285f4"/></g>',
  ),
  Microsoft: mark(
    '<path d="M2 2h9.5v9.5H2z" fill="#f25022"/><path d="M12.5 2H22v9.5h-9.5z" fill="#7fba00"/><path d="M2 12.5h9.5V22H2z" fill="#00a4ef"/><path d="M12.5 12.5H22V22h-9.5z" fill="#ffb900"/>',
  ),
  Outlook: mark(
    '<path d="M8 4h14v16H8z" fill="#28a8ea"/><path d="M8 8l7 5 7-5v12H8z" fill="#0364b8"/><rect x="1" y="6" width="13" height="13" rx="1.5" fill="#0f6cbd"/><circle cx="7.5" cy="12.5" r="3.2" fill="none" stroke="#fff" stroke-width="2"/>',
  ),
  iCloud: mark('<path d="M7 19a5 5 0 0 1-.6-9.96A6.5 6.5 0 0 1 18.7 10.6 4.3 4.3 0 0 1 18 19z" fill="#3a9bf4"/>'),
  LinkedIn: mark(
    '<rect x="1" y="1" width="22" height="22" rx="3" fill="#0a66c2"/><circle cx="6.9" cy="6.9" r="1.7" fill="#fff"/><path d="M5.5 10h2.8v8.5H5.5zM10.2 10h2.7v1.3c.5-.9 1.5-1.5 2.8-1.5 2.4 0 3.1 1.5 3.1 3.9v4.8H16v-4.3c0-1.2-.3-2-1.4-2s-1.6.8-1.6 2v4.3h-2.8z" fill="#fff"/>',
  ),
} as const;

/** A button for each of the accounts, one below the other. */
export const accounts = (...names: readonly (keyof typeof MARKS)[]): string =>
  `<div class="cf-stack cf-stack--tight">${names
    .map(
      (name) => `<cf-button full-width variant="secondary"><img src="${MARKS[name]}" width="20" height="20" alt="">Continue with ${name}</cf-button>`,
    )
    .join('')}</div>`;
