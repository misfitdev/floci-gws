const affiliationDismissalKey = "floci-gws-affiliation-dismissed";
let affiliationDismissed = false;

try {
  affiliationDismissed = localStorage.getItem(affiliationDismissalKey) === "1";
} catch {
  // The notice remains usable if storage is unavailable.
}

class FlociAffiliationNotice extends HTMLElement {
  connectedCallback() {
    if (affiliationDismissed) return;

    const dismiss = this.querySelector(".affiliation-dismiss");
    if (!dismiss) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    dismiss.hidden = false;
    this.showPopover();

    const entrance = reducedMotion.matches ? null : this.animate(
      [{ transform: "translateY(calc(-50dvh - 100%))" }, { transform: "none" }],
      { duration: 540, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    );

    dismiss.onclick = () => {
      affiliationDismissed = true;
      try {
        localStorage.setItem(affiliationDismissalKey, "1");
      } catch {
        // Dismissal still applies for the current page.
      }

      const restoreFocus = document.activeElement === dismiss;
      this.inert = true;
      if (restoreFocus) {
        const heading = document.querySelector("main h1");
        if (heading) {
          heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
        }
      }

      if (reducedMotion.matches) {
        this.hidePopover();
        return;
      }

      const transform = getComputedStyle(this).transform;
      entrance?.cancel();
      const fall = this.animate(
        [{ transform }, { transform: "translateY(calc(50dvh + 100%)) rotate(12deg)" }],
        { duration: 430, easing: "cubic-bezier(0.55, 0, 0.9, 0.45)", fill: "forwards" },
      );
      fall.onfinish = () => {
        this.hidePopover();
        fall.cancel();
      };
    };
  }
}

customElements.define("floci-affiliation-notice", FlociAffiliationNotice);
