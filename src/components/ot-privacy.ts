import { html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";
import { handleInternalNav, hrefForHome, hrefForImprint } from "../utils/router.js";
import { CONSENT_OPEN_EVENT } from "./ot-consent.ts";

@customElement("ot-privacy")
export class OtPrivacy extends LitElement {
  createRenderRoot() {
    return this;
  }

  render() {
    return html`
      <section class="privacy">
        <a class="privacy-back" href=${hrefForHome()} @click=${handleInternalNav}>Back to home</a>
        <h1 class="privacy-title">Privacy notice</h1>
        <p class="privacy-lead">Last updated: December 14, 2026</p>

        <section class="privacy-section">
          <h2>Who we are</h2>
          <p>
            This website is operated by OpenTentacle. If you have questions about this notice or data handling, please
            use the contact details listed in our <a href=${hrefForImprint()} @click=${handleInternalNav}>imprint</a>.
          </p>
        </section>

        <section class="privacy-section">
          <h2>Audience measurement (PostHog)</h2>
          <p>
            We use PostHog for basic audience measurement, such as understanding which pages are visited and how the
            site is used. This helps us improve content and usability.
          </p>
          <p>On your first visit we ask for your consent. What happens depends on your choice:</p>
          <ul>
            <li>
              <strong>Before you choose:</strong> PostHog sends no data and stores nothing on your device.
            </li>
            <li>
              <strong>Accept:</strong> PostHog stores a random, pseudonymous ID in a cookie and in local storage (valid
              for 1 year). This lets us recognise returning visits on opententacle.com and grid.opententacle.com.
            </li>
            <li>
              <strong>Reject:</strong> PostHog stores nothing on your device. Visits are only counted anonymously, with a
              hash that PostHog makes on its server and changes daily. No ID is kept across days.
            </li>
          </ul>
          <p>
            Your choice is kept in the cookies <code>ot_consent</code> and <code>ot_consent_out_at</code>, which apply to all *.opententacle.com sites.
            You can change your choice or withdraw your consent at any time, with effect for the future, under
            <a href="#" @click=${(e: MouseEvent) => {
              e.preventDefault();
              window.dispatchEvent(new CustomEvent(CONSENT_OPEN_EVENT));
            }}>cookie settings</a> in the footer. If your browser sends "Do Not Track", PostHog records nothing.
          </p>
        </section>

        <section class="privacy-section">
          <h2>What data may be processed</h2>
          <ul>
            <li>Page views, navigation events and clicks on links and buttons.</li>
            <li>Basic technical metadata (for example browser/device data and timestamps).</li>
            <li>Network metadata required for delivery and security, such as IP address at request time.</li>
          </ul>
          <p>
            We do not intentionally use this analytics setup to identify you as an individual visitor. Where possible,
            we use aggregated or pseudonymous analytics information.
          </p>
        </section>

        <section class="privacy-section">
          <h2>Legal basis</h2>
          <p>
            If you accept, we process data and store the PostHog cookie based on your consent (Art. 6(1)(a) GDPR and
            § 165(3) of the Austrian Telecommunications Act, TKG 2021). If you reject, we count visits anonymously
            without storing anything on your device, based on our legitimate interest in measuring and improving our
            website (Art. 6(1)(f) GDPR).
          </p>
        </section>

        <section class="privacy-section">
          <h2>Data sharing and international transfers</h2>
          <p>
            PostHog Inc. acts as our analytics service provider (processor). We use PostHog's EU hosting (Frankfurt).
            Where data is transferred outside the EU, appropriate safeguards such as standard contractual clauses are
            used.
          </p>
        </section>

        <section class="privacy-section">
          <h2>Retention</h2>
          <p>
            Analytics data is retained only as long as needed for audience measurement and site improvement, then
            deleted or anonymized according to our retention settings.
          </p>
        </section>

        <section class="privacy-section">
          <h2>Your rights</h2>
          <p>
            Depending on your location, you may have rights to access, correct, delete, restrict, or object to
            processing of personal data, to withdraw your consent at any time, and to lodge a complaint with a supervisory
            authority (in Austria: the Datenschutzbehörde).
          </p>
        </section>
      </section>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "ot-privacy": OtPrivacy;
  }
}
