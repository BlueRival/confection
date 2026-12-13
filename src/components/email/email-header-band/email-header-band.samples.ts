import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Account name only",
    html: "<div class=\"bx-card bx-card--subtle\"><div class=\"bx-card__content\"><table role=\"presentation\" width=\"600\" align=\"center\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td><div class=\"bx-card\"><table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td><div class=\"bx-brand-band\"></div></td></tr><tr><td class=\"bx-email-header-band\"><table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td class=\"bx-email-header-band__account\">Example service</td></tr></table></td></tr></table></div></td></tr></table></div></div>",
  },
  {
    name: "Account name with a logo",
    html: "<div class=\"bx-card bx-card--subtle\"><div class=\"bx-card__content\"><table role=\"presentation\" width=\"600\" align=\"center\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td><div class=\"bx-card\"><table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td><div class=\"bx-brand-band\"></div></td></tr><tr><td class=\"bx-email-header-band\"><table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td class=\"bx-email-header-band__logo\" width=\"180\"><svg class=\"bx-email-header-band__logo-image\" width=\"180\" height=\"62\" viewBox=\"0 0 180 62\" role=\"img\" aria-label=\"Example service logo\"><rect x=\"2\" y=\"11\" width=\"40\" height=\"40\" rx=\"8\" style=\"fill: var(--bx-color-text-on-brand)\"></rect><path d=\"M12 31 L20 39 L33 23\" fill=\"none\" stroke=\"var(--bx-color-background-brand)\" stroke-width=\"5\"></path><text x=\"52\" y=\"38\" style=\"fill: var(--bx-color-text-on-brand)\" font-family=\"sans-serif\" font-size=\"18\" font-weight=\"700\">Example</text></svg></td><td class=\"bx-email-header-band__account bx-email-header-band__account--end\">Example service</td></tr></table></td></tr></table></div></td></tr></table></div></div>",
  },
  {
    name: "Long account name",
    html: "<div class=\"bx-card bx-card--subtle\"><div class=\"bx-card__content\"><table role=\"presentation\" width=\"600\" align=\"center\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td><div class=\"bx-card\"><table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td><div class=\"bx-brand-band\"></div></td></tr><tr><td class=\"bx-email-header-band\"><table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td class=\"bx-email-header-band__account\">Example service for records, billing, and operations in the cloud platform organization</td></tr></table></td></tr></table></div></td></tr></table></div></div>",
  },
];
