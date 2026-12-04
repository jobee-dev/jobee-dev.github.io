(function () {
  // Scroll state for top nav
  const nav = document.querySelector(".site-nav");
  if (nav) {
    if (document.querySelector(".page-hero--white")) {
      nav.classList.add("is-light-stage");
    }
    const syncNav = () => {
      const y = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      nav.classList.toggle("is-scrolled", y > 24);
    };
    syncNav();
    window.addEventListener("scroll", syncNav, { passive: true });
  }

  // Mobile menu toggle
  const toggle = document.querySelector("[data-nav-toggle]");
  const drawer = document.querySelector("[data-nav-drawer]");
  if (toggle && drawer) {
    toggle.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  // Annapurna-style Hero Stage Switcher
  const stage = document.querySelector("[data-hero-stage]");
  if (stage) {
    const slides = Array.from(stage.querySelectorAll("[data-hero-slide]"));
    const tabs = Array.from(stage.querySelectorAll("[data-hero-tab]"));
    const bar = stage.querySelector("[data-hero-bar]");

    const activate = (index) => {
      slides.forEach((slide, i) => {
        const active = i === index;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
      });
      tabs.forEach((tab, i) => {
        const active = i === index;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });

      const isLight = slides[index]?.classList.contains("hero-slide--light");
      if (bar) bar.classList.toggle("is-light", Boolean(isLight));
      if (nav) nav.classList.toggle("is-light-stage", Boolean(isLight));
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => activate(i));
    });

    activate(0);
  }
})();
