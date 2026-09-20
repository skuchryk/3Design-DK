// 3Design DK products: navigation, gallery and consent-aware analytics

(function () {
  "use strict";

  // Sticky nav border on scroll
  var nav = document.getElementById("nav");
  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && links.classList.contains("open")) {
      links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus();
    }
  });

  // Reveal on scroll
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      // threshold must stay 0: a percentage threshold can never be met by an
      // element taller than the viewport (the mobile one-column .controls-grid
      // is ~9000px, so at most ~9% of it is ever on screen) and such blocks
      // would stay invisible forever. The negative bottom margin still delays
      // the reveal until the element is properly in view.
      { threshold: 0, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      // A block taller than the screen can't be "revealed" perceptibly anyway,
      // and on phones (one-column layouts) it is the case most likely to get
      // stuck hidden. Show those straight away and only animate the rest.
      if (el.getBoundingClientRect().height >= window.innerHeight) {
        el.classList.add("visible");
        return;
      }
      observer.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("visible");
    });
  }

  // Cookie consent (Google Analytics Consent Mode v2)
  var banner = document.getElementById("cookie-banner");
  if (banner) {
    var stored = null;
    try { stored = localStorage.getItem("cookie-consent"); } catch (e) {}
    if (!stored) banner.hidden = false;

    function setConsent(value) {
      try { localStorage.setItem("cookie-consent", value); } catch (e) {}
      if (typeof window.gtag === "function") {
        window.gtag("consent", "update", {
          analytics_storage: value === "granted" ? "granted" : "denied"
        });
      }
      banner.hidden = true;
    }

    var accept = document.getElementById("cookie-accept");
    var decline = document.getElementById("cookie-decline");
    if (accept) accept.addEventListener("click", function () { setConsent("granted"); });
    if (decline) decline.addEventListener("click", function () { setConsent("denied"); });
  }

  // Track each product and the price currently shown, including launch discounts.
  // Fires a custom `purchase_click` event; GA respects Consent Mode, so it is
  // only sent for visitors who accepted analytics. gtag uses sendBeacon, so the
  // event survives the navigation to Gumroad.
  document.querySelectorAll('a[href*="gumroad.com"]').forEach(function (link) {
    link.addEventListener("click", function () {
      if (typeof window.gtag !== "function") return;
      var product = link.dataset.product || "hotspotuv";
      var tier = link.closest(".tier-card");
      var price = tier && tier.querySelector(".tier-price");
      var value = Number(link.dataset.price || (price && price.textContent.replace(/[^0-9.]/g, "")) || 30);
      var section = link.closest("section, header");
      var location = (section && section.id) || link.id || "unknown";
      window.gtag("event", "purchase_click", {
        link_location: location,
        item_id: product,
        item_variant: link.dataset.licenseTier || (tier && tier.querySelector(".tier-name").textContent.trim().toLowerCase()) || "individual",
        currency: "USD",
        value: value
      });
    });
  });

  // Lightbox for the control-panel screenshots
  var lightbox = document.getElementById("lightbox");
  if (lightbox) {
    var lbImg = document.getElementById("lightboxImg");
    var lbClose = document.getElementById("lightboxClose");

    var previousFocus;
    function openLightbox(src, alt) {
      previousFocus = document.activeElement;
      lbImg.src = src;
      lbImg.alt = alt || "";
      lightbox.hidden = false;
      if (lbClose) lbClose.focus();
      document.body.style.overflow = "hidden";
    }
    function closeLightbox() {
      lightbox.hidden = true;
      lbImg.src = "";
      document.body.style.overflow = "";
      if (previousFocus) previousFocus.focus();
    }

    document.querySelectorAll(".control-shot").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var img = btn.querySelector("img");
        if (img) openLightbox(img.src, img.alt);
      });
    });
    lightbox.addEventListener("click", closeLightbox);
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", function (e) {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "Tab") { e.preventDefault(); if (lbClose) lbClose.focus(); }
    });
  }

  // Current year in footer
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
