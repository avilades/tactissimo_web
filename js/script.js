"use strict";

document.documentElement.classList.add("js");

// ----- Accessible mobile menu -----
const menuButton = document.querySelector(".menu-toggle");
const navigation =
  document.querySelector("#primary-navigation") ||
  document.querySelector(".nav-menu");

if (menuButton && navigation) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
    navigation.classList.remove("active");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open");
    navigation.classList.toggle("active");
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      menuButton.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      menuButton.getAttribute("aria-expanded") === "true" &&
      !navigation.contains(event.target) &&
      !menuButton.contains(event.target)
    ) closeMenu();
  });
}

// ----- Subtle scroll-in reveals (respects prefers-reduced-motion) -----
const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reduceMotionQuery.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("revealed");
        obs.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );

  document
    .querySelectorAll(
      ".treatment-card, .detail-card, .gallery-item, .about-inner, .contact-inner"
    )
    .forEach((el) => observer.observe(el));
} else {
  // No animations: show everything immediately.
  document
    .querySelectorAll(
      ".treatment-card, .detail-card, .gallery-item, .about-inner, .contact-inner"
    )
    .forEach((el) => el.classList.add("revealed"));
}

// ----- Image fallback handling -----
document.querySelectorAll(".image-fallback img").forEach((image) => {
  image.addEventListener(
    "error",
    () => {
      image.closest(".image-fallback")?.classList.add("is-failed");
    },
    { once: true }
  );

  if (image.complete && image.naturalWidth === 0) {
    image.closest(".image-fallback")?.classList.add("is-failed");
  }
});

// ----- Current year in footer -----
const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());