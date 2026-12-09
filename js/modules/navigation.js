export function initNavigation() {
  const menuToggle = document.getElementById("menu-toggle");
  const navigationMenu = document.getElementById("navigation-menu");

  if (!menuToggle || !navigationMenu) return;

  function closeMenu() {
    navigationMenu.classList.remove("is-open");
    menuToggle.classList.remove("is-active");
    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.style.display = "";

  }

  function toggleMenu() {
    const isOpen = navigationMenu.classList.toggle("is-open");

    menuToggle.classList.toggle("is-active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.style.display = isOpen ? "none" : "flex";
  }

  menuToggle.addEventListener("click", toggleMenu);

  // Close the menu after selecting a navigation link
  navigationMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close the menu when pressing Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // Close the mobile menu when returning to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });
  const sidebarClose = document.getElementById("sidebar-close");

  sidebarClose?.addEventListener("click", closeMenu);

  // Back to top button

  const backToTopButton = document.getElementById("back-to-top");
  const heroSection = document.querySelector(".hero-container");

  if (backToTopButton && heroSection) {
    window.addEventListener("scroll", () => {
      const heroBottom = heroSection.getBoundingClientRect().bottom;

      if (heroBottom <= 0) {
        backToTopButton.classList.add("is-visible");
      } else {
        backToTopButton.classList.remove("is-visible");
      }
    });

    backToTopButton.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }
}
