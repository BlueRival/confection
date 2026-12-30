// Written by `npm run emails:write` from src/email/templates and spec-support/email-messages.ts; do not edit.
import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Emails',
  group: 'Emails',
  description:
    'Whole emails as plain HTML, each made from one message by `renderEmail(layout, message)` of `confection/email`. Mail programs run no scripts and know no custom properties, so an email holds no components: `renderEmail` writes the colors and sizes of your brand as values, adds the line that an inbox shows beside the subject, and gives a text part too. The layouts are `alert-email`, `announcement-email`, `digest-email` and `single-column-email`.',
  samples: [
    {
      name: 'Alert, with what happened and what to do',
      html: `<div
  role="article"
  aria-roledescription="email"
  aria-label="Records search was unavailable from 14:05 to 14:40 UTC"
  lang="en"
  style="background-color: var(--cf-color-background-surface-subtle)"
>
  <table
    role="presentation"
    width="100%"
    cellpadding="0"
    cellspacing="0"
    border="0"
    style="width: 100%; background-color: var(--cf-color-background-surface-subtle)"
  >
    <tr>
      <td align="center" style="padding: var(--cf-space-300) var(--cf-space-200)">
        <table
          role="presentation"
          width="600"
          align="center"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="width: 100%; max-width: 600px; margin: 0 auto"
        >
          <tr>
            <td style="background-color: var(--cf-color-background-brand); padding: var(--cf-space-300)">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td
                    width="180"
                    height="56"
                    style="
                      width: 180px;
                      height: 56px;
                      vertical-align: middle;
                      background-color: var(--cf-color-background-brand);
                    "
                  ></td>
                  <td
                    align="right"
                    style="
                      vertical-align: middle;
                      text-align: right;
                      color: var(--cf-color-text-on-brand);
                      font-family: var(--cf-type-label-md-font-family);
                      font-size: var(--cf-type-label-md-font-size);
                      font-weight: var(--cf-type-label-md-font-weight);
                      line-height: var(--cf-type-label-md-line-height);
                    "
                  >
                    Example service
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td
              style="
                background-color: var(--cf-color-background-surface);
                padding: var(--cf-space-400) var(--cf-space-400) var(--cf-space-200);
              "
            >
              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="width: 100%; margin: 0 0 var(--cf-space-300)"
              >
                <tr>
                  <td
                    style="
                      background-color: var(--cf-color-status-success-background);
                      border-left: var(--cf-border-width-heavy) solid var(--cf-color-status-success-icon);
                      padding: var(--cf-space-150) var(--cf-space-200);
                      color: var(--cf-color-status-success-text);
                      font-family: var(--cf-type-title-md-font-family);
                      font-size: var(--cf-type-title-md-font-size);
                      font-weight: var(--cf-type-title-md-font-weight);
                      line-height: var(--cf-type-title-md-line-height);
                    "
                  >
                    Resolved, November 9, 2026, 14:40 UTC
                  </td>
                </tr>
              </table>
              <h1
                style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-headline-sm-font-family);
                  font-size: var(--cf-type-headline-sm-font-size);
                  font-weight: var(--cf-type-headline-sm-font-weight);
                  line-height: var(--cf-type-headline-sm-line-height);
                  letter-spacing: var(--cf-type-headline-sm-letter-spacing);
                "
              >
                Records search was unavailable for 35 minutes
              </h1>
              <p
                style="
                  margin: 0 0 var(--cf-space-300);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-lg-font-family);
                  font-size: var(--cf-type-body-lg-font-size);
                  font-weight: var(--cf-type-body-lg-font-weight);
                  line-height: var(--cf-type-body-lg-line-height);
                "
              >
                Between 14:05 and 14:40 UTC nobody could sign in to the search. No data was lost.
              </p>
              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  width: 100%;
                  margin: 0 0 var(--cf-space-200);
                  background-color: var(--cf-color-background-surface-subtle);
                  border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                "
              >
                <tr>
                  <th
                    scope="row"
                    align="left"
                    valign="top"
                    width="160"
                    style="
                      width: 160px;
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                      text-align: left;
                      vertical-align: top;
                      color: var(--cf-color-text-secondary);
                      font-family: var(--cf-type-label-md-font-family);
                      font-size: var(--cf-type-label-md-font-size);
                      font-weight: var(--cf-type-label-md-font-weight);
                      line-height: var(--cf-type-label-md-line-height);
                    "
                  >
                    Start
                  </th>
                  <td
                    valign="top"
                    style="
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                      vertical-align: top;
                      color: var(--cf-color-text-primary);
                      font-family: var(--cf-type-body-md-font-family);
                      font-size: var(--cf-type-body-md-font-size);
                      font-weight: var(--cf-type-body-md-font-weight);
                      line-height: var(--cf-type-body-md-line-height);
                    "
                  >
                    14:05 UTC
                  </td>
                </tr>

                <tr>
                  <th
                    scope="row"
                    align="left"
                    valign="top"
                    width="160"
                    style="
                      width: 160px;
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                      text-align: left;
                      vertical-align: top;
                      color: var(--cf-color-text-secondary);
                      font-family: var(--cf-type-label-md-font-family);
                      font-size: var(--cf-type-label-md-font-size);
                      font-weight: var(--cf-type-label-md-font-weight);
                      line-height: var(--cf-type-label-md-line-height);
                    "
                  >
                    End
                  </th>
                  <td
                    valign="top"
                    style="
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                      vertical-align: top;
                      color: var(--cf-color-text-primary);
                      font-family: var(--cf-type-body-md-font-family);
                      font-size: var(--cf-type-body-md-font-size);
                      font-weight: var(--cf-type-body-md-font-weight);
                      line-height: var(--cf-type-body-md-line-height);
                    "
                  >
                    14:40 UTC
                  </td>
                </tr>
              </table>

              <h2
                style="
                  margin: var(--cf-space-300) 0 var(--cf-space-100);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-title-sm-font-family);
                  font-size: var(--cf-type-title-sm-font-size);
                  font-weight: var(--cf-type-title-sm-font-weight);
                  line-height: var(--cf-type-title-sm-line-height);
                "
              >
                What we are doing
              </h2>
              <p
                style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-md-font-family);
                  font-size: var(--cf-type-body-md-font-size);
                  font-weight: var(--cf-type-body-md-font-weight);
                  line-height: var(--cf-type-body-md-line-height);
                "
              >
                We took back the change that blocked the sign-in. A test now covers it.
              </p>
              <h2
                style="
                  margin: var(--cf-space-300) 0 var(--cf-space-100);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-title-sm-font-family);
                  font-size: var(--cf-type-title-sm-font-size);
                  font-weight: var(--cf-type-title-sm-font-weight);
                  line-height: var(--cf-type-title-sm-line-height);
                "
              >
                What you need to do
              </h2>

              <ol
                style="
                  margin: 0 0 var(--cf-space-200);
                  padding: 0 0 0 var(--cf-space-300);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-md-font-family);
                  font-size: var(--cf-type-body-md-font-size);
                  line-height: var(--cf-type-body-md-line-height);
                "
              >
                <li style="margin: 0 0 var(--cf-space-050); padding: 0">Sign in again.</li>

                <li style="margin: 0 0 var(--cf-space-050); padding: 0">Repeat a search that failed.</li>
              </ol>

              <p
                style="
                  margin: var(--cf-space-100) 0 0;
                  color: var(--cf-color-text-secondary);
                  font-family: var(--cf-type-body-sm-font-family);
                  font-size: var(--cf-type-body-sm-font-size);
                  line-height: var(--cf-type-body-sm-line-height);
                "
              >
                Questions: write to
                <a
                  href="mailto:platform@example.com"
                  style="color: var(--cf-color-text-link); text-decoration: underline"
                  >platform@example.com</a
                >. For an urgent question, call 303-555-0142.
              </p>
            </td>
          </tr>
          <tr>
            <td
              height="32"
              style="height: 32px; font-size: 0; line-height: 0; background-color: var(--cf-color-background-surface)"
            >
              &nbsp;
            </td>
          </tr>
          <tr>
            <td
              style="
                background-color: var(--cf-color-background-surface-subtle);
                padding: var(--cf-space-300) var(--cf-space-400);
                color: var(--cf-color-text-secondary);
                font-family: var(--cf-type-caption-font-family);
                font-size: var(--cf-type-caption-font-size);
                font-weight: var(--cf-type-caption-font-weight);
                line-height: var(--cf-type-caption-line-height);
              "
            >
              <p
                style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-sm-font-family);
                  font-size: var(--cf-type-body-sm-font-size);
                  line-height: var(--cf-type-body-sm-line-height);
                "
              >
                You received this alert because you are a contact of the search service.
              </p>
              <p
                data-tight
                style="margin: 0; color: var(--cf-color-text-primary); font-weight: var(--cf-font-weight-semibold)"
              >
                Example service
              </p>
              <p style="margin: 0 0 var(--cf-space-200)">100 Example Street, Exampleville, EX 00000</p>
              <p style="margin: 0 0 var(--cf-space-200)">
                <a
                  href="https://example.com/message"
                  style="color: var(--cf-color-text-link); text-decoration: underline"
                  >View in browser</a
                ><span style="padding: 0 var(--cf-space-100); color: var(--cf-color-border-strong)">|</span
                ><a
                  href="https://example.com/privacy"
                  style="color: var(--cf-color-text-link); text-decoration: underline"
                  >Privacy policy</a
                >
              </p>

              <p
                style="
                  margin: 0;
                  padding-top: var(--cf-space-200);
                  border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                "
              >
                This message is for the person it is addressed to. If you received it by mistake, tell the sender and
                delete it.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</div>`,
    },
    {
      name: 'Announcement, with a button and a way to unsubscribe',
      html: `<div
  role="article"
  aria-roledescription="email"
  aria-label="The project portal opens on November 16"
  lang="en"
  style="background-color: var(--cf-color-background-surface-subtle)"
>
  <table
    role="presentation"
    width="100%"
    cellpadding="0"
    cellspacing="0"
    border="0"
    style="width: 100%; background-color: var(--cf-color-background-surface-subtle)"
  >
    <tr>
      <td align="center" style="padding: var(--cf-space-300) var(--cf-space-200)">
        <table
          role="presentation"
          width="600"
          align="center"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="width: 100%; max-width: 600px; margin: 0 auto"
        >
          <tr>
            <td style="background-color: var(--cf-color-background-brand); padding: var(--cf-space-300)">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td
                    width="180"
                    height="56"
                    style="
                      width: 180px;
                      height: 56px;
                      vertical-align: middle;
                      background-color: var(--cf-color-background-brand);
                    "
                  ></td>
                  <td
                    align="right"
                    style="
                      vertical-align: middle;
                      text-align: right;
                      color: var(--cf-color-text-on-brand);
                      font-family: var(--cf-type-label-md-font-family);
                      font-size: var(--cf-type-label-md-font-size);
                      font-weight: var(--cf-type-label-md-font-weight);
                      line-height: var(--cf-type-label-md-line-height);
                    "
                  >
                    Example service
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td
              style="
                background-color: var(--cf-color-background-surface);
                padding: var(--cf-space-400) var(--cf-space-400) var(--cf-space-200);
              "
            >
              <p
                style="
                  margin: 0 0 var(--cf-space-100);
                  color: var(--cf-color-text-brand);
                  font-family: var(--cf-type-eyebrow-font-family);
                  font-size: var(--cf-type-eyebrow-font-size);
                  font-weight: var(--cf-type-eyebrow-font-weight);
                  line-height: var(--cf-type-eyebrow-line-height);
                  letter-spacing: var(--cf-type-eyebrow-letter-spacing);
                  text-transform: var(--cf-type-eyebrow-text-transform);
                "
              >
                New service
              </p>
              <h1
                style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-headline-sm-font-family);
                  font-size: var(--cf-type-headline-sm-font-size);
                  font-weight: var(--cf-type-headline-sm-font-weight);
                  line-height: var(--cf-type-headline-sm-line-height);
                  letter-spacing: var(--cf-type-headline-sm-letter-spacing);
                "
              >
                The project portal opens on November 16
              </h1>
              <p
                style="
                  margin: 0 0 var(--cf-space-300);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-lg-font-family);
                  font-size: var(--cf-type-body-lg-font-size);
                  font-weight: var(--cf-type-body-lg-font-weight);
                  line-height: var(--cf-type-body-lg-line-height);
                "
              >
                Request projects, follow approvals and see the cost of each month in one place.
              </p>
              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  width: 100%;
                  margin: 0 0 var(--cf-space-200);
                  background-color: var(--cf-color-background-surface-subtle);
                  border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                "
              >
                <tr>
                  <th
                    scope="row"
                    align="left"
                    valign="top"
                    width="160"
                    style="
                      width: 160px;
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                      text-align: left;
                      vertical-align: top;
                      color: var(--cf-color-text-secondary);
                      font-family: var(--cf-type-label-md-font-family);
                      font-size: var(--cf-type-label-md-font-size);
                      font-weight: var(--cf-type-label-md-font-weight);
                      line-height: var(--cf-type-label-md-line-height);
                    "
                  >
                    Opens
                  </th>
                  <td
                    valign="top"
                    style="
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                      vertical-align: top;
                      color: var(--cf-color-text-primary);
                      font-family: var(--cf-type-body-md-font-family);
                      font-size: var(--cf-type-body-md-font-size);
                      font-weight: var(--cf-type-body-md-font-weight);
                      line-height: var(--cf-type-body-md-line-height);
                    "
                  >
                    November 16, 2026
                  </td>
                </tr>

                <tr>
                  <th
                    scope="row"
                    align="left"
                    valign="top"
                    width="160"
                    style="
                      width: 160px;
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                      text-align: left;
                      vertical-align: top;
                      color: var(--cf-color-text-secondary);
                      font-family: var(--cf-type-label-md-font-family);
                      font-size: var(--cf-type-label-md-font-size);
                      font-weight: var(--cf-type-label-md-font-weight);
                      line-height: var(--cf-type-label-md-line-height);
                    "
                  >
                    For
                  </th>
                  <td
                    valign="top"
                    style="
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                      vertical-align: top;
                      color: var(--cf-color-text-primary);
                      font-family: var(--cf-type-body-md-font-family);
                      font-size: var(--cf-type-body-md-font-size);
                      font-weight: var(--cf-type-body-md-font-weight);
                      line-height: var(--cf-type-body-md-line-height);
                    "
                  >
                    All departments
                  </td>
                </tr>
              </table>

              <p
                style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-md-font-family);
                  font-size: var(--cf-type-body-md-font-size);
                  font-weight: var(--cf-type-body-md-font-weight);
                  line-height: var(--cf-type-body-md-line-height);
                "
              >
                The portal takes the place of requests by email.
              </p>

              <p
                style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-md-font-family);
                  font-size: var(--cf-type-body-md-font-size);
                  font-weight: var(--cf-type-body-md-font-weight);
                  line-height: var(--cf-type-body-md-line-height);
                "
              >
                Each department names 2 administrators, who add the owners of its projects.
              </p>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="padding: var(--cf-space-100) 0 var(--cf-space-300)">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin: 0">
                      <tr>
                        <td
                          style="
                            background-color: var(--cf-color-action-primary-background);
                            border-radius: var(--cf-radius-action);
                            mso-padding-alt: var(--cf-space-150) var(--cf-space-300);
                          "
                        >
                          <a
                            data-button
                            href="https://example.com/portal"
                            style="
                              display: inline-block;
                              padding: var(--cf-space-150) var(--cf-space-300);
                              min-height: 44px;
                              box-sizing: border-box;
                              color: var(--cf-color-action-primary-text);
                              background-color: var(--cf-color-action-primary-background);
                              border-radius: var(--cf-radius-action);
                              font-family: var(--cf-type-label-lg-font-family);
                              font-size: var(--cf-type-label-lg-font-size);
                              font-weight: var(--cf-type-label-lg-font-weight);
                              line-height: var(--cf-type-label-lg-line-height);
                              text-decoration: none;
                            "
                            >Name your administrators</a
                          >
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <p
                style="
                  margin: var(--cf-space-100) 0 0;
                  color: var(--cf-color-text-secondary);
                  font-family: var(--cf-type-body-sm-font-family);
                  font-size: var(--cf-type-body-sm-font-size);
                  line-height: var(--cf-type-body-sm-line-height);
                "
              >
                Questions: write to
                <a
                  href="mailto:platform@example.com"
                  style="color: var(--cf-color-text-link); text-decoration: underline"
                  >platform@example.com</a
                >, weekdays from 8:00 to 17:00.
              </p>
            </td>
          </tr>
          <tr>
            <td
              height="32"
              style="height: 32px; font-size: 0; line-height: 0; background-color: var(--cf-color-background-surface)"
            >
              &nbsp;
            </td>
          </tr>
          <tr>
            <td
              style="
                background-color: var(--cf-color-background-surface-subtle);
                padding: var(--cf-space-300) var(--cf-space-400);
                color: var(--cf-color-text-secondary);
                font-family: var(--cf-type-caption-font-family);
                font-size: var(--cf-type-caption-font-size);
                font-weight: var(--cf-type-caption-font-weight);
                line-height: var(--cf-type-caption-line-height);
              "
            >
              <p
                style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-sm-font-family);
                  font-size: var(--cf-type-body-sm-font-size);
                  line-height: var(--cf-type-body-sm-line-height);
                "
              >
                You received this email because you own a project.
              </p>
              <p
                data-tight
                style="margin: 0; color: var(--cf-color-text-primary); font-weight: var(--cf-font-weight-semibold)"
              >
                Example service
              </p>
              <p style="margin: 0 0 var(--cf-space-200)">100 Example Street, Exampleville, EX 00000</p>
              <p style="margin: 0 0 var(--cf-space-200)">
                <a
                  href="https://example.com/message"
                  style="color: var(--cf-color-text-link); text-decoration: underline"
                  >View in browser</a
                ><span style="padding: 0 var(--cf-space-100); color: var(--cf-color-border-strong)">|</span
                ><a
                  href="https://example.com/privacy"
                  style="color: var(--cf-color-text-link); text-decoration: underline"
                  >Privacy policy</a
                >
              </p>

              <p
                style="
                  margin: 0;
                  padding-top: var(--cf-space-200);
                  border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                "
              >
                This message is for the person it is addressed to. If you received it by mistake, tell the sender and
                delete it.
              </p>
            </td>
          </tr>

          <tr>
            <td
              style="
                background-color: var(--cf-color-background-surface-subtle);
                border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                padding: var(--cf-space-200) var(--cf-space-400);
                color: var(--cf-color-text-secondary);
                font-family: var(--cf-type-caption-font-family);
                font-size: var(--cf-type-caption-font-size);
                font-weight: var(--cf-type-caption-font-weight);
                line-height: var(--cf-type-caption-line-height);
              "
            >
              <p style="margin: 0">
                You are on the list for platform updates.
                <a
                  href="https://example.com/unsubscribe"
                  style="
                    color: var(--cf-color-text-link);
                    font-weight: var(--cf-font-weight-semibold);
                    text-decoration: underline;
                  "
                  >Unsubscribe</a
                ><span style="padding: 0 var(--cf-space-100); color: var(--cf-color-border-strong)">|</span
                ><a
                  href="https://example.com/preferences"
                  style="
                    color: var(--cf-color-text-link);
                    font-weight: var(--cf-font-weight-semibold);
                    text-decoration: underline;
                  "
                  >Manage preferences</a
                >
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</div>`,
    },
    {
      name: 'Digest of a week',
      html: `<div
  role="article"
  aria-roledescription="email"
  aria-label="Platform weekly, November 9, 2026"
  lang="en"
  style="background-color: var(--cf-color-background-surface-subtle)"
>
  <table
    role="presentation"
    width="100%"
    cellpadding="0"
    cellspacing="0"
    border="0"
    style="width: 100%; background-color: var(--cf-color-background-surface-subtle)"
  >
    <tr>
      <td align="center" style="padding: var(--cf-space-300) var(--cf-space-200)">
        <table
          role="presentation"
          width="600"
          align="center"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="width: 100%; max-width: 600px; margin: 0 auto"
        >
          <tr>
            <td style="background-color: var(--cf-color-background-brand); padding: var(--cf-space-300)">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td
                    width="180"
                    height="56"
                    style="
                      width: 180px;
                      height: 56px;
                      vertical-align: middle;
                      background-color: var(--cf-color-background-brand);
                    "
                  ></td>
                  <td
                    align="right"
                    style="
                      vertical-align: middle;
                      text-align: right;
                      color: var(--cf-color-text-on-brand);
                      font-family: var(--cf-type-label-md-font-family);
                      font-size: var(--cf-type-label-md-font-size);
                      font-weight: var(--cf-type-label-md-font-weight);
                      line-height: var(--cf-type-label-md-line-height);
                    "
                  >
                    Example service
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td
              style="
                background-color: var(--cf-color-background-surface);
                padding: var(--cf-space-400) var(--cf-space-400) var(--cf-space-200);
              "
            >
              <h1
                style="
                  margin: 0 0 var(--cf-space-050);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-headline-sm-font-family);
                  font-size: var(--cf-type-headline-sm-font-size);
                  font-weight: var(--cf-type-headline-sm-font-weight);
                  line-height: var(--cf-type-headline-sm-line-height);
                  letter-spacing: var(--cf-type-headline-sm-letter-spacing);
                "
              >
                Platform weekly
              </h1>
              <p
                style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-brand);
                  font-family: var(--cf-type-eyebrow-font-family);
                  font-size: var(--cf-type-eyebrow-font-size);
                  font-weight: var(--cf-type-eyebrow-font-weight);
                  line-height: var(--cf-type-eyebrow-line-height);
                  letter-spacing: var(--cf-type-eyebrow-letter-spacing);
                  text-transform: var(--cf-type-eyebrow-text-transform);
                "
              >
                November 9, 2026
              </p>
              <p
                style="
                  margin: 0 0 var(--cf-space-300);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-lg-font-family);
                  font-size: var(--cf-type-body-lg-font-size);
                  font-weight: var(--cf-type-body-lg-font-weight);
                  line-height: var(--cf-type-body-lg-line-height);
                "
              >
                Two changes this week, and one decision.
              </p>

              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="width: 100%; margin: 0 0 var(--cf-space-200)"
              >
                <tr>
                  <td
                    style="
                      background-color: var(--cf-color-status-warning-background);
                      border-left: var(--cf-border-width-heavy) solid var(--cf-color-status-warning-icon);
                      padding: var(--cf-space-200);
                      color: var(--cf-color-status-warning-text);
                      font-family: var(--cf-type-body-md-font-family);
                      font-size: var(--cf-type-body-md-font-size);
                      line-height: var(--cf-type-body-md-line-height);
                    "
                  >
                    <p
                      style="
                        margin: 0 0 var(--cf-space-050);
                        color: var(--cf-color-status-warning-text);
                        font-family: var(--cf-type-title-sm-font-family);
                        font-size: var(--cf-type-title-sm-font-size);
                        font-weight: var(--cf-type-title-sm-font-weight);
                        line-height: var(--cf-type-title-sm-line-height);
                      "
                    >
                      Decision by November 20
                    </p>
                    <p style="margin: 0; color: var(--cf-color-status-warning-text)">
                      Approve or decline the discount for virtual machines.
                    </p>
                  </td>
                </tr>
              </table>

              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="width: 100%; margin: 0 0 var(--cf-space-200)"
              >
                <tr>
                  <td
                    width="33%"
                    valign="top"
                    style="
                      width: 33%;
                      background-color: var(--cf-color-background-surface-subtle);
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-left: var(--cf-border-width-thick) solid var(--cf-color-background-surface);
                    "
                  >
                    <p
                      style="
                        margin: 0;
                        color: var(--cf-color-text-secondary);
                        font-family: var(--cf-type-label-md-font-family);
                        font-size: var(--cf-type-label-md-font-size);
                        font-weight: var(--cf-type-label-md-font-weight);
                        line-height: var(--cf-type-label-md-line-height);
                      "
                    >
                      Projects
                    </p>
                    <p
                      style="
                        margin: var(--cf-space-050) 0 0;
                        color: var(--cf-color-text-primary);
                        font-family: var(--cf-type-headline-sm-font-family);
                        font-size: var(--cf-type-metric-md-font-size);
                        font-weight: var(--cf-type-metric-md-font-weight);
                        line-height: var(--cf-type-metric-md-line-height);
                        letter-spacing: var(--cf-type-metric-md-letter-spacing);
                      "
                    >
                      212
                    </p>
                  </td>

                  <td
                    width="33%"
                    valign="top"
                    style="
                      width: 33%;
                      background-color: var(--cf-color-background-surface-subtle);
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-left: var(--cf-border-width-thick) solid var(--cf-color-background-surface);
                    "
                  >
                    <p
                      style="
                        margin: 0;
                        color: var(--cf-color-text-secondary);
                        font-family: var(--cf-type-label-md-font-family);
                        font-size: var(--cf-type-label-md-font-size);
                        font-weight: var(--cf-type-label-md-font-weight);
                        line-height: var(--cf-type-label-md-line-height);
                      "
                    >
                      Critical findings
                    </p>
                    <p
                      style="
                        margin: var(--cf-space-050) 0 0;
                        color: var(--cf-color-text-primary);
                        font-family: var(--cf-type-headline-sm-font-family);
                        font-size: var(--cf-type-metric-md-font-size);
                        font-weight: var(--cf-type-metric-md-font-weight);
                        line-height: var(--cf-type-metric-md-line-height);
                        letter-spacing: var(--cf-type-metric-md-letter-spacing);
                      "
                    >
                      3
                    </p>
                  </td>
                </tr>
              </table>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%">
                <tr>
                  <td
                    style="
                      padding: var(--cf-space-300) 0;
                      border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                    "
                  >
                    <p
                      style="
                        margin: 0 0 var(--cf-space-050);
                        color: var(--cf-color-text-brand);
                        font-family: var(--cf-type-eyebrow-font-family);
                        font-size: var(--cf-type-eyebrow-font-size);
                        font-weight: var(--cf-type-eyebrow-font-weight);
                        line-height: var(--cf-type-eyebrow-line-height);
                        letter-spacing: var(--cf-type-eyebrow-letter-spacing);
                        text-transform: var(--cf-type-eyebrow-text-transform);
                      "
                    >
                      Security
                    </p>
                    <p
                      style="
                        margin: 0 0 var(--cf-space-100);
                        font-family: var(--cf-type-title-md-font-family);
                        font-size: var(--cf-type-title-md-font-size);
                        font-weight: var(--cf-type-title-md-font-weight);
                        line-height: var(--cf-type-title-md-line-height);
                      "
                    >
                      <a
                        href="https://example.com/findings"
                        style="color: var(--cf-color-text-link); text-decoration: underline"
                        >Critical findings fell from 5 to 3</a
                      >
                    </p>
                    <p
                      style="
                        margin: 0 0 var(--cf-space-100);
                        color: var(--cf-color-text-primary);
                        font-family: var(--cf-type-body-md-font-family);
                        font-size: var(--cf-type-body-md-font-size);
                        font-weight: var(--cf-type-body-md-font-weight);
                        line-height: var(--cf-type-body-md-line-height);
                      "
                    >
                      One of them is past its target of 7 days.
                    </p>
                    <p
                      style="
                        margin: 0;
                        color: var(--cf-color-text-secondary);
                        font-family: var(--cf-type-caption-font-family);
                        font-size: var(--cf-type-caption-font-size);
                        font-weight: var(--cf-type-caption-font-weight);
                        line-height: var(--cf-type-caption-line-height);
                      "
                    >
                      November 6
                    </p>
                  </td>
                </tr>
              </table>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%">
                <tr>
                  <td
                    style="
                      padding: var(--cf-space-300) 0;
                      border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                    "
                  >
                    <p
                      style="
                        margin: 0 0 var(--cf-space-050);
                        color: var(--cf-color-text-brand);
                        font-family: var(--cf-type-eyebrow-font-family);
                        font-size: var(--cf-type-eyebrow-font-size);
                        font-weight: var(--cf-type-eyebrow-font-weight);
                        line-height: var(--cf-type-eyebrow-line-height);
                        letter-spacing: var(--cf-type-eyebrow-letter-spacing);
                        text-transform: var(--cf-type-eyebrow-text-transform);
                      "
                    >
                      Cost
                    </p>
                    <p
                      style="
                        margin: 0 0 var(--cf-space-100);
                        font-family: var(--cf-type-title-md-font-family);
                        font-size: var(--cf-type-title-md-font-size);
                        font-weight: var(--cf-type-title-md-font-weight);
                        line-height: var(--cf-type-title-md-line-height);
                      "
                    >
                      <a
                        href="https://example.com/cost"
                        style="color: var(--cf-color-text-link); text-decoration: underline"
                        >Spend rose 8.0 percent in the third quarter</a
                      >
                    </p>
                    <p
                      style="
                        margin: 0 0 var(--cf-space-100);
                        color: var(--cf-color-text-primary);
                        font-family: var(--cf-type-body-md-font-family);
                        font-size: var(--cf-type-body-md-font-size);
                        font-weight: var(--cf-type-body-md-font-weight);
                        line-height: var(--cf-type-body-md-line-height);
                      "
                    >
                      It is $34,600 under the approved budget.
                    </p>
                    <p
                      style="
                        margin: 0;
                        color: var(--cf-color-text-secondary);
                        font-family: var(--cf-type-caption-font-family);
                        font-size: var(--cf-type-caption-font-size);
                        font-weight: var(--cf-type-caption-font-weight);
                        line-height: var(--cf-type-caption-line-height);
                      "
                    >
                      November 4
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td
              style="
                background-color: var(--cf-color-background-surface-subtle);
                padding: var(--cf-space-300) var(--cf-space-400);
                color: var(--cf-color-text-secondary);
                font-family: var(--cf-type-caption-font-family);
                font-size: var(--cf-type-caption-font-size);
                font-weight: var(--cf-type-caption-font-weight);
                line-height: var(--cf-type-caption-line-height);
              "
            >
              <p
                style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-sm-font-family);
                  font-size: var(--cf-type-body-sm-font-size);
                  line-height: var(--cf-type-body-sm-line-height);
                "
              >
                You received this email because you subscribed to the weekly digest.
              </p>
              <p
                data-tight
                style="margin: 0; color: var(--cf-color-text-primary); font-weight: var(--cf-font-weight-semibold)"
              >
                Example service
              </p>
              <p style="margin: 0 0 var(--cf-space-200)">100 Example Street, Exampleville, EX 00000</p>
              <p style="margin: 0 0 var(--cf-space-200)">
                <a
                  href="https://example.com/message"
                  style="color: var(--cf-color-text-link); text-decoration: underline"
                  >View in browser</a
                ><span style="padding: 0 var(--cf-space-100); color: var(--cf-color-border-strong)">|</span
                ><a
                  href="https://example.com/privacy"
                  style="color: var(--cf-color-text-link); text-decoration: underline"
                  >Privacy policy</a
                >
              </p>

              <p
                style="
                  margin: 0;
                  padding-top: var(--cf-space-200);
                  border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                "
              >
                This message is for the person it is addressed to. If you received it by mistake, tell the sender and
                delete it.
              </p>
            </td>
          </tr>

          <tr>
            <td
              style="
                background-color: var(--cf-color-background-surface-subtle);
                border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                padding: var(--cf-space-200) var(--cf-space-400);
                color: var(--cf-color-text-secondary);
                font-family: var(--cf-type-caption-font-family);
                font-size: var(--cf-type-caption-font-size);
                font-weight: var(--cf-type-caption-font-weight);
                line-height: var(--cf-type-caption-line-height);
              "
            >
              <p style="margin: 0">
                You are on the list for platform updates.
                <a
                  href="https://example.com/unsubscribe"
                  style="
                    color: var(--cf-color-text-link);
                    font-weight: var(--cf-font-weight-semibold);
                    text-decoration: underline;
                  "
                  >Unsubscribe</a
                ><span style="padding: 0 var(--cf-space-100); color: var(--cf-color-border-strong)">|</span
                ><a
                  href="https://example.com/preferences"
                  style="
                    color: var(--cf-color-text-link);
                    font-weight: var(--cf-font-weight-semibold);
                    text-decoration: underline;
                  "
                  >Manage preferences</a
                >
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</div>`,
    },
    {
      name: 'Message in one column',
      html: `<div
  role="article"
  aria-roledescription="email"
  aria-label="Your project parks-portal-prod is ready"
  lang="en"
  style="background-color: var(--cf-color-background-surface-subtle)"
>
  <table
    role="presentation"
    width="100%"
    cellpadding="0"
    cellspacing="0"
    border="0"
    style="width: 100%; background-color: var(--cf-color-background-surface-subtle)"
  >
    <tr>
      <td align="center" style="padding: var(--cf-space-300) var(--cf-space-200)">
        <table
          role="presentation"
          width="600"
          align="center"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="width: 100%; max-width: 600px; margin: 0 auto"
        >
          <tr>
            <td style="background-color: var(--cf-color-background-brand); padding: var(--cf-space-300)">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td
                    width="180"
                    height="56"
                    style="
                      width: 180px;
                      height: 56px;
                      vertical-align: middle;
                      background-color: var(--cf-color-background-brand);
                    "
                  ></td>
                  <td
                    align="right"
                    style="
                      vertical-align: middle;
                      text-align: right;
                      color: var(--cf-color-text-on-brand);
                      font-family: var(--cf-type-label-md-font-family);
                      font-size: var(--cf-type-label-md-font-size);
                      font-weight: var(--cf-type-label-md-font-weight);
                      line-height: var(--cf-type-label-md-line-height);
                    "
                  >
                    Example service
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td
              style="
                background-color: var(--cf-color-background-surface);
                padding: var(--cf-space-400) var(--cf-space-400) var(--cf-space-200);
              "
            >
              <h1
                style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-headline-sm-font-family);
                  font-size: var(--cf-type-headline-sm-font-size);
                  font-weight: var(--cf-type-headline-sm-font-weight);
                  line-height: var(--cf-type-headline-sm-line-height);
                  letter-spacing: var(--cf-type-headline-sm-letter-spacing);
                "
              >
                Your project is ready
              </h1>
              <p
                style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-lg-font-family);
                  font-size: var(--cf-type-body-lg-font-size);
                  font-weight: var(--cf-type-body-lg-font-weight);
                  line-height: var(--cf-type-body-lg-line-height);
                "
              >
                The project parks-portal-prod was made on November 2, 2026.
              </p>

              <p
                style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-md-font-family);
                  font-size: var(--cf-type-body-md-font-size);
                  font-weight: var(--cf-type-body-md-font-weight);
                  line-height: var(--cf-type-body-md-line-height);
                "
              >
                Sign in with your office account to add the people who work on it.
              </p>

              <ul
                style="
                  margin: 0 0 var(--cf-space-200);
                  padding: 0 0 0 var(--cf-space-300);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-md-font-family);
                  font-size: var(--cf-type-body-md-font-size);
                  line-height: var(--cf-type-body-md-line-height);
                "
              >
                <li style="margin: 0 0 var(--cf-space-050); padding: 0">The budget is $4,000 a month.</li>

                <li style="margin: 0 0 var(--cf-space-050); padding: 0">The first cost report comes on December 1.</li>
              </ul>

              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="width: 100%; margin: 0 0 var(--cf-space-200)"
              >
                <tr>
                  <td
                    style="
                      background-color: var(--cf-color-status-info-background);
                      border-left: var(--cf-border-width-heavy) solid var(--cf-color-status-info-icon);
                      padding: var(--cf-space-200);
                      color: var(--cf-color-status-info-text);
                      font-family: var(--cf-type-body-md-font-family);
                      font-size: var(--cf-type-body-md-font-size);
                      line-height: var(--cf-type-body-md-line-height);
                    "
                  >
                    <p
                      style="
                        margin: 0 0 var(--cf-space-050);
                        color: var(--cf-color-status-info-text);
                        font-family: var(--cf-type-title-sm-font-family);
                        font-size: var(--cf-type-title-sm-font-size);
                        font-weight: var(--cf-type-title-sm-font-weight);
                        line-height: var(--cf-type-title-sm-line-height);
                      "
                    >
                      Backups
                    </p>
                    <p style="margin: 0; color: var(--cf-color-status-info-text)">
                      A backup is made each night and kept for 30 days.
                    </p>
                  </td>
                </tr>
              </table>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="padding: var(--cf-space-100) 0 var(--cf-space-300)">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin: 0">
                      <tr>
                        <td
                          style="
                            background-color: var(--cf-color-action-primary-background);
                            border-radius: var(--cf-radius-action);
                            mso-padding-alt: var(--cf-space-150) var(--cf-space-300);
                          "
                        >
                          <a
                            data-button
                            href="https://example.com/projects/parks-portal-prod"
                            style="
                              display: inline-block;
                              padding: var(--cf-space-150) var(--cf-space-300);
                              min-height: 44px;
                              box-sizing: border-box;
                              color: var(--cf-color-action-primary-text);
                              background-color: var(--cf-color-action-primary-background);
                              border-radius: var(--cf-radius-action);
                              font-family: var(--cf-type-label-lg-font-family);
                              font-size: var(--cf-type-label-lg-font-size);
                              font-weight: var(--cf-type-label-lg-font-weight);
                              line-height: var(--cf-type-label-lg-line-height);
                              text-decoration: none;
                            "
                            >Open the project</a
                          >
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <p
                style="
                  margin: var(--cf-space-100) 0 0;
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-md-font-family);
                  font-size: var(--cf-type-body-md-font-size);
                  font-weight: var(--cf-font-weight-semibold);
                  line-height: var(--cf-type-body-md-line-height);
                "
              >
                The platform team
              </p>
              <p
                style="
                  margin: 0;
                  color: var(--cf-color-text-secondary);
                  font-family: var(--cf-type-body-sm-font-family);
                  font-size: var(--cf-type-body-sm-font-size);
                  line-height: var(--cf-type-body-sm-line-height);
                "
              >
                Questions: write to
                <a
                  href="mailto:platform@example.com"
                  style="color: var(--cf-color-text-link); text-decoration: underline"
                  >platform@example.com</a
                >
              </p>
            </td>
          </tr>
          <tr>
            <td
              height="32"
              style="height: 32px; font-size: 0; line-height: 0; background-color: var(--cf-color-background-surface)"
            >
              &nbsp;
            </td>
          </tr>
          <tr>
            <td
              style="
                background-color: var(--cf-color-background-surface-subtle);
                padding: var(--cf-space-300) var(--cf-space-400);
                color: var(--cf-color-text-secondary);
                font-family: var(--cf-type-caption-font-family);
                font-size: var(--cf-type-caption-font-size);
                font-weight: var(--cf-type-caption-font-weight);
                line-height: var(--cf-type-caption-line-height);
              "
            >
              <p
                style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-sm-font-family);
                  font-size: var(--cf-type-body-sm-font-size);
                  line-height: var(--cf-type-body-sm-line-height);
                "
              >
                You received this email because you asked for the project.
              </p>
              <p
                data-tight
                style="margin: 0; color: var(--cf-color-text-primary); font-weight: var(--cf-font-weight-semibold)"
              >
                Example service
              </p>
              <p style="margin: 0 0 var(--cf-space-200)">100 Example Street, Exampleville, EX 00000</p>
              <p style="margin: 0 0 var(--cf-space-200)">
                <a
                  href="https://example.com/message"
                  style="color: var(--cf-color-text-link); text-decoration: underline"
                  >View in browser</a
                ><span style="padding: 0 var(--cf-space-100); color: var(--cf-color-border-strong)">|</span
                ><a
                  href="https://example.com/privacy"
                  style="color: var(--cf-color-text-link); text-decoration: underline"
                  >Privacy policy</a
                >
              </p>

              <p
                style="
                  margin: 0;
                  padding-top: var(--cf-space-200);
                  border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                "
              >
                This message is for the person it is addressed to. If you received it by mistake, tell the sender and
                delete it.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</div>`,
    },
  ],
};
