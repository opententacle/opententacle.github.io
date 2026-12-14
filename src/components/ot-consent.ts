import { html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";
import { setConsent } from "../analytics/posthog.js";
import { handleInternalNav, hrefForPrivacy } from "../utils/router.js";
import "./ot-button.ts";

/** Opens the consent banner again (for example from "cookie settings" in the footer). */
export const CONSENT_OPEN_EVENT = "ot-consent-open";
/** Sent when the visitor has made a choice; the banner then closes. */
export const CONSENT_DONE_EVENT = "ot-consent-done";

/**
 * Consent banner for PostHog. "Accept" and "Reject" have the same weight (no dark pattern).
 */
@customElement("ot-consent")
export class OtConsent extends LitElement {
  createRenderRoot() {
    return this;
  }

  private choose(granted: boolean) {
    setConsent(granted);
    window.dispatchEvent(new CustomEvent(CONSENT_DONE_EVENT));
  }

  render() {
    return html`
      <section class="consent" role="dialog" aria-labelledby="consent-title" aria-describedby="consent-text">
        <h2 id="consent-title" class="consent-title">May we count your visit?</h2>
        <p id="consent-text" class="consent-text">
          With your consent, PostHog (servers in the EU) measures how this website is used and recognises returning
          visits with a cookie on all *.opententacle.com sites. Without consent we only count anonymously, with no
          cookies and nothing stored on your device. You can change your choice at any time under "cookie settings" in
          the footer.
          <a href=${hrefForPrivacy()} @click=${handleInternalNav}>More in the privacy notice.</a>
        </p>
        <div class="consent-actions">
          <ot-button cta="Reject" .onClick=${() => this.choose(false)}></ot-button>
          <ot-button cta="Accept" .onClick=${() => this.choose(true)}></ot-button>
        </div>
      </section>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "ot-consent": OtConsent;
  }
}
