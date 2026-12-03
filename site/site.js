const root = document.documentElement;
const mobile = window.matchMedia("(max-width: 960px)");
const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("#ecosystem-menu");

const exploreFloci = document.querySelector("#explore-floci");
const flociThanks = document.querySelector("#floci-thanks-dialog");

if (typeof flociThanks?.showModal === "function") {
  exploreFloci.setAttribute("aria-haspopup", "dialog");
  exploreFloci.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    flociThanks.showModal();
    event.preventDefault();
  });
  flociThanks.addEventListener("close", () => exploreFloci.focus({ preventScroll: true }));
}

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
}

function updateMenu() {
  closeMenu();
  menuToggle.hidden = !mobile.matches;
}

menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
});

menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuToggle.focus();
  }
});

mobile.addEventListener("change", updateMenu);
updateMenu();
root.classList.add("enhanced");

const themeToggle = document.querySelector(".theme-toggle");
const darkPreference = window.matchMedia("(prefers-color-scheme: dark)");
let preferredTheme;
try {
  preferredTheme = localStorage.getItem("floci-gws-theme");
} catch {
  // The system preference still works when storage is unavailable.
}

function applyTheme() {
  const dark = preferredTheme ? preferredTheme === "dark" : darkPreference.matches;
  root.dataset.theme = dark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(dark));
}

themeToggle.addEventListener("click", () => {
  preferredTheme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("floci-gws-theme", preferredTheme);
  } catch {
    // The theme still applies for this page.
  }
  applyTheme();
});

darkPreference.addEventListener("change", applyTheme);
applyTheme();
themeToggle.hidden = false;

for (const button of document.querySelectorAll(".copy-button")) {
  const terminal = button.closest(".terminal");
  const commands = terminal.querySelector("code");
  const status = terminal.querySelector("[role='status']");
  let reset;

  button.addEventListener("click", async () => {
    window.clearTimeout(reset);
    status.className = "visually-hidden";
    try {
      await navigator.clipboard.writeText(commands.textContent);
      button.textContent = "Copied";
      status.textContent = "Commands copied to clipboard.";
      reset = window.setTimeout(() => {
        button.textContent = "Copy";
        status.textContent = "";
      }, 2500);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(commands);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = "Copy";
      status.className = "copy-instructions";
      status.textContent = "Use your browser’s copy command to copy the selected text.";
    }
  });

  button.hidden = false;
}

const exampleTabs = document.querySelector(".example-tabs");
const exampleButtons = [...exampleTabs.querySelectorAll("button")];
const examplePanels = exampleButtons.map((button) => document.getElementById(button.getAttribute("aria-controls")));

function showExample(activeIndex) {
  for (const [index, button] of exampleButtons.entries()) {
    const active = index === activeIndex;
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
    examplePanels[index].hidden = !active;
  }
}

for (const [index, button] of exampleButtons.entries()) {
  const panel = examplePanels[index];
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", button.id);
  button.addEventListener("click", () => showExample(index));
  button.addEventListener("keydown", (event) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % exampleButtons.length;
    else if (event.key === "ArrowLeft") next = (index + exampleButtons.length - 1) % exampleButtons.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = exampleButtons.length - 1;
    else return;
    event.preventDefault();
    showExample(next);
    exampleButtons[next].focus();
  });
}
showExample(0);
exampleTabs.hidden = false;

const sectionNav = document.querySelector(".site-navigation");
const sectionLinks = [...document.querySelectorAll(".section-links a")];
const sections = sectionLinks.map((link) => document.getElementById(link.hash.slice(1)));
let scheduled = false;

function markCurrentSection() {
  scheduled = false;
  const boundary = sectionNav.getBoundingClientRect().bottom + 24;
  let activeIndex = -1;
  for (const [index, section] of sections.entries()) {
    if (section.getBoundingClientRect().top <= boundary) activeIndex = index;
  }
  if (activeIndex >= 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2) {
    activeIndex = sections.length - 1;
  }
  for (const [index, link] of sectionLinks.entries()) {
    if (index === activeIndex) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

function scheduleSectionCheck() {
  if (scheduled) return;
  scheduled = true;
  window.requestAnimationFrame(markCurrentSection);
}

window.addEventListener("scroll", scheduleSectionCheck, { passive: true });
window.addEventListener("resize", scheduleSectionCheck);
window.addEventListener("hashchange", scheduleSectionCheck);
scheduleSectionCheck();

const permalinkIcon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
for (const section of [...sections, document.getElementById("open-source")]) {
  const heading = section.querySelector("h2");
  // Keep the section's accessible name independent of the copy action.
  const label = document.createElement("span");
  label.id = heading.id;
  heading.removeAttribute("id");
  label.append(...heading.childNodes);
  heading.append(label);

  const permalink = document.createElement("a");
  permalink.href = `#${section.id}`;
  permalink.className = "heading-anchor";
  permalink.setAttribute("aria-label", "Copy link to this section");
  permalink.innerHTML = permalinkIcon;
  let reset;
  permalink.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(permalink.href);
      permalink.classList.add("copied");
      permalink.setAttribute("aria-label", "Link copied");
      window.clearTimeout(reset);
      reset = window.setTimeout(() => {
        permalink.classList.remove("copied");
        permalink.setAttribute("aria-label", "Copy link to this section");
      }, 1500);
    } catch {
      // Following the link still puts the shareable URL in the address bar.
    }
  });
  heading.append(permalink);
}

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add("revealed");
      revealObserver.unobserve(target);
    }
  }, { threshold: .1 });

  for (const element of document.querySelectorAll("[data-reveal]")) {
    const box = element.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) element.classList.add("revealed");
    else revealObserver.observe(element);
  }
  root.classList.add("reveal-ready");
}
