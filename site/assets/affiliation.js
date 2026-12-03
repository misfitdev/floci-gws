const affiliationDismissalKey = "floci-gws-affiliation-dismissed";
let affiliationDismissed = false;

try {
  affiliationDismissed = localStorage.getItem(affiliationDismissalKey) === "1";
} catch {
  // The notice remains usable if storage is unavailable.
}

class FlociAffiliationNotice extends HTMLElement {
  connectedCallback() {
    this.hidden = affiliationDismissed;
    if (affiliationDismissed) return;

    const dismiss = this.querySelector(".affiliation-dismiss");
    if (!dismiss) return;

    dismiss.hidden = false;
    dismiss.onclick = () => {
      affiliationDismissed = true;
      try {
        localStorage.setItem(affiliationDismissalKey, "1");
      } catch {
        // Dismissal still applies for the current page.
      }

      const restoreFocus = document.activeElement === dismiss;
      this.hidden = true;
      if (restoreFocus) {
        const heading = document.querySelector("main h1");
        if (heading) {
          heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
        }
      }
    };
  }
}

customElements.define("floci-affiliation-notice", FlociAffiliationNotice);
