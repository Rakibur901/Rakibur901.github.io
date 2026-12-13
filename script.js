// Dynamic year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobile navigation toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// Project category filtering
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const categories = (card.dataset.category || "").split(" ");
      if (filter === "all" || categories.includes(filter)) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// Auto-sync live extension version from GitHub manifest.json
(async function syncDeduperVersion() {
  const badge = document.getElementById("deduperVersion");
  if (!badge) return;
  try {
    const res = await fetch(
      "https://raw.githubusercontent.com/Rakibur901/google-photos-deduper/main/manifest.json",
      { cache: "no-cache" }
    );
    if (!res.ok) return;
    const manifest = await res.json();
    if (manifest && manifest.version) {
      badge.textContent = `v${manifest.version}`;
    }
  } catch {
    // Keep fallback version badge if offline
  }
})();
