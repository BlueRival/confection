import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'List with a request selected',
    tag: 'cf-list-and-detail',
    settings: {
      heading: 'Access requests',
      summary: '6 requests, 3 waiting',
      selected: 'r1',
      detailEyebrow: 'Access request',
      backLabel: 'Back to access requests',
    },
    html: '<span slot="status"><span class="cf-status-pill cf-status-pill--warning">Waiting for approval</span></span><cf-list-and-detail-item value="r1" heading="storefront-refund-status-dev" meta="Editor for Marcus Webb, October 29, 2026"><span class="cf-status-pill cf-status-pill--warning">Waiting for approval</span></cf-list-and-detail-item><cf-list-and-detail-item value="r2" heading="booking-portal-test" meta="Viewer for Priya Raman, October 29, 2026"><span class="cf-status-pill cf-status-pill--warning">Waiting for approval</span></cf-list-and-detail-item><cf-list-and-detail-item value="r3" heading="records-lake-prod" meta="Data viewer for Jordan Ellis, October 28, 2026"><span class="cf-status-pill cf-status-pill--warning">Waiting for approval</span></cf-list-and-detail-item><cf-list-and-detail-item value="r4" heading="orders-api-dev" meta="Developer for Lena Park, October 27, 2026"><span class="cf-status-pill cf-status-pill--success">Approved</span></cf-list-and-detail-item><cf-list-and-detail-item value="r5" heading="log-pipeline-prod" meta="Logs viewer for Sam Okafor, October 26, 2026"><span class="cf-status-pill cf-status-pill--info">Returned for changes</span></cf-list-and-detail-item><cf-list-and-detail-item value="r6" heading="phone-line-dev" meta="Editor for Tomas Reyes, October 23, 2026"><span class="cf-status-pill cf-status-pill--error">Declined</span></cf-list-and-detail-item><cf-key-value-list variant="bordered"><cf-key-value-list-row label="Requester">Marcus Webb</cf-key-value-list-row><cf-key-value-list-row label="Team">Records team</cf-key-value-list-row><cf-key-value-list-row label="Role requested">Editor</cf-key-value-list-row><cf-key-value-list-row label="Submitted">October 29, 2026</cf-key-value-list-row></cf-key-value-list><section class="cf-stack cf-stack--tight"><h3 class="cf-subheading">Reason for the request</h3><p class="cf-body-text">I am adding the refund status lookup to the dev environment and need to deploy and edit the service configuration.</p></section><cf-button slot="actions" icon-start="check">Approve request</cf-button><cf-button slot="actions" variant="secondary">Return for changes</cf-button><cf-button slot="actions" variant="tertiary">Decline</cf-button>',
  },
  {
    name: 'No request selected',
    tag: 'cf-list-and-detail',
    settings: { heading: 'Access requests', summary: '6 requests, 3 waiting', emptyText: 'Select a request to see its details.' },
    html: '<cf-list-and-detail-item value="r1" heading="storefront-refund-status-dev" meta="Editor for Marcus Webb, October 29, 2026"><span class="cf-status-pill cf-status-pill--warning">Waiting for approval</span></cf-list-and-detail-item><cf-list-and-detail-item value="r2" heading="booking-portal-test" meta="Viewer for Priya Raman, October 29, 2026"><span class="cf-status-pill cf-status-pill--warning">Waiting for approval</span></cf-list-and-detail-item><cf-list-and-detail-item value="r3" heading="records-lake-prod" meta="Data viewer for Jordan Ellis, October 28, 2026"><span class="cf-status-pill cf-status-pill--warning">Waiting for approval</span></cf-list-and-detail-item><cf-list-and-detail-item value="r4" heading="orders-api-dev" meta="Developer for Lena Park, October 27, 2026"><span class="cf-status-pill cf-status-pill--success">Approved</span></cf-list-and-detail-item><cf-list-and-detail-item value="r5" heading="log-pipeline-prod" meta="Logs viewer for Sam Okafor, October 26, 2026"><span class="cf-status-pill cf-status-pill--info">Returned for changes</span></cf-list-and-detail-item><cf-list-and-detail-item value="r6" heading="phone-line-dev" meta="Editor for Tomas Reyes, October 23, 2026"><span class="cf-status-pill cf-status-pill--error">Declined</span></cf-list-and-detail-item>',
  },
  {
    name: 'Detail view, a declined request',
    tag: 'cf-list-and-detail',
    settings: {
      heading: 'Access requests',
      headingLevel: 3,
      summary: '6 requests, 3 waiting',
      selected: 'r6',
      view: 'detail',
      detailEyebrow: 'Access request',
      backLabel: 'Back to access requests',
    },
    html: '<span slot="status"><span class="cf-status-pill cf-status-pill--error">Declined</span></span><cf-list-and-detail-item value="r1" heading="storefront-refund-status-dev" meta="Editor for Marcus Webb, October 29, 2026"><span class="cf-status-pill cf-status-pill--warning">Waiting for approval</span></cf-list-and-detail-item><cf-list-and-detail-item value="r2" heading="booking-portal-test" meta="Viewer for Priya Raman, October 29, 2026"><span class="cf-status-pill cf-status-pill--warning">Waiting for approval</span></cf-list-and-detail-item><cf-list-and-detail-item value="r3" heading="records-lake-prod" meta="Data viewer for Jordan Ellis, October 28, 2026"><span class="cf-status-pill cf-status-pill--warning">Waiting for approval</span></cf-list-and-detail-item><cf-list-and-detail-item value="r4" heading="orders-api-dev" meta="Developer for Lena Park, October 27, 2026"><span class="cf-status-pill cf-status-pill--success">Approved</span></cf-list-and-detail-item><cf-list-and-detail-item value="r5" heading="log-pipeline-prod" meta="Logs viewer for Sam Okafor, October 26, 2026"><span class="cf-status-pill cf-status-pill--info">Returned for changes</span></cf-list-and-detail-item><cf-list-and-detail-item value="r6" heading="phone-line-dev" meta="Editor for Tomas Reyes, October 23, 2026"><span class="cf-status-pill cf-status-pill--error">Declined</span></cf-list-and-detail-item><cf-key-value-list variant="bordered"><cf-key-value-list-row label="Requester">Tomas Reyes</cf-key-value-list-row><cf-key-value-list-row label="Role requested">Editor</cf-key-value-list-row><cf-key-value-list-row label="Submitted">October 23, 2026</cf-key-value-list-row></cf-key-value-list><p class="cf-body-text">Declined: use the sandbox project instead.</p>',
  },
];
