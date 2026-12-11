import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Account name only",
    html: "<div class=\"bx-card bx-card--subtle\"><div class=\"bx-card__content\"><table role=\"presentation\" width=\"600\" align=\"center\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td><div class=\"bx-card\"><table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td><div class=\"bx-brand-band\"></div></td></tr><tr><td class=\"bx-email-header-band\"><table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td class=\"bx-email-header-band__account\">Example service</td></tr></table></td></tr></table></div></td></tr></table></div></div>",
  },
  {
    name: "Account name with a logo",
    html: "<div class=\"bx-card bx-card--subtle\"><div class=\"bx-card__content\"><table role=\"presentation\" width=\"600\" align=\"center\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td><div class=\"bx-card\"><table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td><div class=\"bx-brand-band\"></div></td></tr><tr><td class=\"bx-email-header-band\"><table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td class=\"bx-email-header-band__logo\"><svg width=\"62\" height=\"62\" viewBox=\"0 0 62 62\" role=\"img\" aria-label=\"Example service logo\"><circle cx=\"31\" cy=\"31\" r=\"26\" fill=\"#ffffff\"></circle></svg></td><td class=\"bx-email-header-band__account bx-email-header-band__account--end\">Example service</td></tr></table></td></tr></table></div></td></tr></table></div></div>",
  },
  {
    name: "Long account name",
    html: "<div class=\"bx-card bx-card--subtle\"><div class=\"bx-card__content\"><table role=\"presentation\" width=\"600\" align=\"center\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td><div class=\"bx-card\"><table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td><div class=\"bx-brand-band\"></div></td></tr><tr><td class=\"bx-email-header-band\"><table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td class=\"bx-email-header-band__account\">Example service for records, billing, and operations in the cloud platform organization</td></tr></table></td></tr></table></div></td></tr></table></div></div>",
  },
];
