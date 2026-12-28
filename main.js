// Mobile navigation toggle
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.getElementById("primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// Article category filter
const filterPills = document.querySelectorAll(".filter-pill");
const postCards = document.querySelectorAll(".post-card");

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const filter = pill.dataset.filter;
    filterPills.forEach((btn) => btn.classList.toggle("is-active", btn === pill));
    postCards.forEach((card) => {
      card.hidden = !(filter === "all" || card.dataset.category === filter);
    });
  });
});

// Simple client-side newsletter feedback
const subForm = document.getElementById("sub-form");
const subEmail = document.getElementById("sub-email");
const subStatus = document.getElementById("sub-status");

if (subForm && subEmail && subStatus) {
  subForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = subEmail.value.trim();
    if (!val || !val.includes("@")) {
      subStatus.textContent = "Enter a valid email address.";
      return;
    }
    subStatus.textContent = `Subscribed: ${val}`;
    subForm.reset();
  });
}