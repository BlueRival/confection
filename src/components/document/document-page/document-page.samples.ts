import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Letter page with header and footer",
    html: `<div class="bx-document-page__canvas"><section class="bx-document-page" aria-label="Page 5 of 26">
  <div class="bx-document-page__header"><div class="bx-running-header-and-footer__header"><p class="bx-running-header-and-footer__start">Quarterly platform report</p><p class="bx-running-header-and-footer__end">Network settings</p></div></div>
  <div class="bx-document-page__body"><h2 class="bx-heading bx-heading--headline-sm">Network settings</h2><p class="bx-paragraph">Every department workload connects to the shared networking project through peering. The platform team reviews each peering request and confirms that the address range does not overlap an existing range.</p><p class="bx-paragraph">On-premises connectivity runs over the VPN in the networking project. Firewall rules default to deny, and each department owns the rules inside its own project.</p></div>
  <div class="bx-document-page__footer"><div class="bx-running-header-and-footer__footer"><p class="bx-running-header-and-footer__start">Internal</p><p class="bx-running-header-and-footer__end"><span class="bx-page-number bx-page-number--tabular"><span class="bx-page-number__label">Page </span><span class="bx-page-number__current">5</span><span class="bx-page-number__separator"> of </span><span class="bx-page-number__total">26</span></span></p></div></div>
</section></div>`,
  },
  {
    name: "Narrow margins page",
    html: `<div class="bx-document-page__canvas"><section class="bx-document-page bx-document-page--narrow-margins" aria-label="Page 6 of 26">
  <div class="bx-document-page__header"><div class="bx-running-header-and-footer__header"><p class="bx-running-header-and-footer__start">Quarterly platform report</p><p class="bx-running-header-and-footer__end">Network settings</p></div></div>
  <div class="bx-document-page__body"><h2 class="bx-heading bx-heading--headline-sm">Network settings</h2><p class="bx-paragraph">Every department workload connects to the shared networking project through peering. The platform team reviews each peering request and confirms that the address range does not overlap an existing range.</p><p class="bx-paragraph">On-premises connectivity runs over the VPN in the networking project. Firewall rules default to deny, and each department owns the rules inside its own project.</p></div>
  <div class="bx-document-page__footer"><div class="bx-running-header-and-footer__footer"><p class="bx-running-header-and-footer__start">Internal</p><p class="bx-running-header-and-footer__end"><span class="bx-page-number bx-page-number--tabular"><span class="bx-page-number__label">Page </span><span class="bx-page-number__current">6</span><span class="bx-page-number__separator"> of </span><span class="bx-page-number__total">26</span></span></p></div></div>
</section></div>`,
  },
  {
    name: "Tabloid page with a table",
    html: `<div class="bx-document-page__canvas"><section class="bx-document-page bx-document-page--tabloid" aria-label="Network architecture, tabloid sheet">
  <div class="bx-document-page__header"><div class="bx-running-header-and-footer__header"><p class="bx-running-header-and-footer__start">Network architecture</p><p class="bx-running-header-and-footer__end">Networking hub</p></div></div>
  <div class="bx-document-page__body"><h1 class="bx-heading bx-heading--headline-md">Networking hub</h1><div class="bx-table__wrapper">
  <table class="bx-table bx-table--compact">
    <caption class="bx-table__caption">Peered networks in the networking project, October 2026</caption>
    <thead class="bx-table__head"><tr class="bx-table__row"><th scope="col" class="bx-table__header-cell">Network</th><th scope="col" class="bx-table__header-cell">Department</th><th scope="col" class="bx-table__header-cell">Address range</th><th scope="col" class="bx-table__header-cell">Peering state</th></tr></thead>
    <tbody class="bx-table__body">
      <tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">parks-portal-vpc</th><td class="bx-table__cell">Parks department</td><td class="bx-table__cell">10.40.0.0/20</td><td class="bx-table__cell">Active</td></tr>
      <tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">transit-trip-planner-vpc</th><td class="bx-table__cell">Transit agency</td><td class="bx-table__cell">10.41.0.0/20</td><td class="bx-table__cell">Active</td></tr>
      <tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">library-catalog-vpc</th><td class="bx-table__cell">Library district</td><td class="bx-table__cell">10.42.0.0/20</td><td class="bx-table__cell">Active</td></tr>
      <tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">water-billing-vpc</th><td class="bx-table__cell">Water utility</td><td class="bx-table__cell">10.43.0.0/20</td><td class="bx-table__cell">Active</td></tr>
    </tbody>
    
  </table>
</div></div>
  <div class="bx-document-page__footer"><div class="bx-running-header-and-footer__footer"><p class="bx-running-header-and-footer__start">Internal</p><p class="bx-running-header-and-footer__end"><span class="bx-page-number bx-page-number--tabular"><span class="bx-page-number__label">Page </span><span class="bx-page-number__current">1</span><span class="bx-page-number__separator"> of </span><span class="bx-page-number__total">1</span></span></p></div></div>
</section></div>`,
  },
];
