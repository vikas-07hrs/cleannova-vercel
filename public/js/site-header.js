(function () {
  "use strict";

  const placeholder = document.querySelector("[data-site-header]");
  if (!placeholder || placeholder.dataset.siteHeaderReady === "true") return;

  if (!document.querySelector('link[data-site-header-style]')) {
    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = "/css/site-header.css?v=20261226v1";
    stylesheet.dataset.siteHeaderStyle = "true";
    document.head.appendChild(stylesheet);
  }

  document.documentElement.lang = "en";

  const activePath = window.location.pathname === "/" ? "/index.html" : window.location.pathname;
  const active = (path) => (activePath === path ? " active" : "");
  const current = (path) => (activePath === path ? ' aria-current="page"' : "");
  const serviceLinks = `
    <a href="https://www.hariearth.com/" target="_blank" rel="noopener noreferrer">Renewable Energy &amp; Sustainable Solutions</a>
    <a href="/distribution.html" data-i18n="navDistribution" data-i18n-en="Distribution" data-nav="navDistribution" class="${active("/distribution.html")}"${current("/distribution.html")}>Distribution</a>
    <a href="/home-cleaning.html" data-i18n="navHomeClean" data-i18n-en="Home Cleaning" data-nav="navHome" class="${active("/home-cleaning.html")}"${current("/home-cleaning.html")}>Home Cleaning</a>
    <a href="/logistics.html" data-i18n="navLogistics" data-i18n-en="Logistics" data-nav="navLogistics" class="${active("/logistics.html")}"${current("/logistics.html")}>Logistics</a>
    <a href="/concierge-services.html" data-i18n="navConcierge" data-i18n-en="Concierge Services" data-nav="navConcierge" class="${active("/concierge-services.html")}"${current("/concierge-services.html")}>Concierge Services</a>
    <a href="/maintenance.html" data-i18n="navMaint" data-i18n-en="Maintenance" data-nav="navMaint" class="${active("/maintenance.html")}"${current("/maintenance.html")}>Maintenance</a>
    <a href="/electrical.html" data-i18n="navElec" data-i18n-en="Electrical" data-nav="navElec" class="${active("/electrical.html")}"${current("/electrical.html")}>Electrical</a>
    <a href="/plumbing.html" data-i18n="navPlumb" data-i18n-en="Plumbing" data-nav="navPlumb" class="${active("/plumbing.html")}"${current("/plumbing.html")}>Plumbing</a>
    <a href="/decorating.html" data-i18n="navDeco" data-i18n-en="Decorating" data-nav="navDeco" class="${active("/decorating.html")}"${current("/decorating.html")}>Decorating</a>`;

  placeholder.outerHTML = `
    <div class="site-header-shell">
      <div class="top-bar"><span id="i18n-topBar" data-i18n="topBar" data-i18n-en="Home and property services in the Netherlands">Home and property services in the Netherlands</span></div>
      <header class="site-header" data-shared-header="true">
        <div class="container site-header__inner">
          <a href="/#home" class="logo site-header__brand" data-home-section="home" aria-label="Holland Diensten home"><img class="brand-logo" src="/images/holland-diensten-logo.png" alt="Holland Diensten"></a>
          <nav class="site-header__nav" aria-label="Primary navigation">
            <a href="/#home" data-home-section="home" data-i18n="navHome" data-i18n-en="Home">Home</a>
            <a href="/#about" data-home-section="about" data-i18n="navAbout" data-i18n-en="About Us">About</a>
            <div class="site-header__services">
              <a href="/#services" data-home-section="services" data-i18n="navServices" data-i18n-en="Services">Services</a>
              <div class="site-header__dropdown" aria-label="Services">${serviceLinks}</div>
            </div>
            <a href="/#why-us" data-home-section="why-us" data-i18n="navWhy" data-i18n-en="Why Choose Us">Why Us</a>
            <a href="/#contact" data-home-section="contact" data-i18n="navContact" data-i18n-en="Contact">Contact</a>
          </nav>
          <div class="header-actions site-header__actions"> <button class="btn-primary site-header__quote" type="button" data-quote data-i18n="freeQuote" data-i18n-en="FREE QUOTE">FREE QUOTE</button>
            <button class="menu-toggle site-header__menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="siteMobileNav"><span aria-hidden="true">☰</span></button>
          </div>
        </div>
      </header>
      <div class="site-header__overlay" data-site-overlay></div>
      <nav class="site-header__drawer" id="siteMobileNav" data-site-drawer aria-label="Mobile navigation" aria-hidden="true" inert>
        <button class="site-header__drawer-close" type="button" aria-label="Close navigation"><span aria-hidden="true">×</span><span>Close menu</span></button>
        <a href="/#home" data-home-section="home" data-i18n="navHome" data-i18n-en="Home">Home</a>
        <a href="/#about" data-home-section="about" data-i18n="navAbout" data-i18n-en="About Us">About</a>
        <a href="/#services" data-home-section="services" data-i18n="navServices" data-i18n-en="Services">Services</a>
        ${serviceLinks}
        <a href="/#why-us" data-home-section="why-us" data-i18n="navWhy" data-i18n-en="Why Choose Us">Why Us</a>
        <a href="/#contact" data-home-section="contact" data-i18n="navContact" data-i18n-en="Contact">Contact</a>
        <button class="btn-primary site-header__quote" type="button" data-quote data-i18n="freeQuote" data-i18n-en="FREE QUOTE">FREE QUOTE</button>
      </nav>
    </div>`;

  const shell = document.querySelector(".site-header-shell");
  const headerInner = shell.querySelector(".site-header__inner");
  const primaryNav = shell.querySelector(".site-header__nav");
  const toggle = shell.querySelector(".site-header__menu-toggle");
  const drawer = shell.querySelector("[data-site-drawer]");
  const overlay = shell.querySelector("[data-site-overlay]");
  const drawerClose = shell.querySelector(".site-header__drawer-close");

  const close = (restoreFocus) => {
    drawer.classList.remove("is-open");
    overlay.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    drawer.inert = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    toggle.querySelector("span").textContent = "☰";
    document.body.classList.remove("site-header-menu-open");
    if (restoreFocus) toggle.focus();
  };

  let compactFrame;
  const syncCompactNavigation = () => {
    if (window.matchMedia("(max-width: 1510px)").matches) {
      shell.classList.remove("site-header--auto-compact");
      return;
    }

    // Measure with the desktop nav visible. This catches translated labels,
    // user zoom and future link changes instead of relying on more breakpoints.
    shell.classList.remove("site-header--auto-compact");
    const shouldCompact = primaryNav && headerInner.scrollWidth > headerInner.clientWidth + 1;
    shell.classList.toggle("site-header--auto-compact", shouldCompact);
    if (!shouldCompact && drawer.classList.contains("is-open")) close();
  };

  const scheduleCompactNavigation = () => {
    if (compactFrame) window.cancelAnimationFrame(compactFrame);
    compactFrame = window.requestAnimationFrame(syncCompactNavigation);
  };

  const open = () => {
    drawer.inert = false;
    drawer.classList.add("is-open");
    overlay.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close navigation");
    toggle.querySelector("span").textContent = "×";
    document.body.classList.add("site-header-menu-open");
    drawer.querySelector("a, button")?.focus();
  };

  toggle.addEventListener("click", () => {
    if (drawer.classList.contains("is-open")) close();
    else open();
  });
  drawerClose.addEventListener("click", () => close(true));
  overlay.addEventListener("click", () => close(true));

  shell.querySelectorAll("[data-quote]").forEach((button) => {
    button.addEventListener("click", () => {
      close();
      if (typeof window.openQuote === "function") window.openQuote();
      else window.location.assign("/#contact");
    });
  });

  shell.querySelectorAll("[data-home-section]").forEach((link) => {
    link.addEventListener("click", (event) => {
      close();
      if (window.location.pathname === "/" || window.location.pathname === "/index.html") {
        const section = link.dataset.homeSection;
        if (typeof window.navigateHomeSection === "function") window.navigateHomeSection(section, event);
      }
    });
  });

  drawer.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => close()));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("is-open")) close(true);
  });

  if ("ResizeObserver" in window) {
    new ResizeObserver(scheduleCompactNavigation).observe(headerInner);
  }
  new MutationObserver(scheduleCompactNavigation).observe(primaryNav, {
    childList: true,
    characterData: true,
    subtree: true,
  });
  window.addEventListener("resize", scheduleCompactNavigation, { passive: true });
  document.fonts?.ready.then(scheduleCompactNavigation);
  scheduleCompactNavigation();
})();
