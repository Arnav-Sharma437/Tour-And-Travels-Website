(function () {
  "use strict";

  var THEME_KEY = "anpurna-theme";
  var WA_BASE = "https://wa.me/918988755377?text=";
  var WA_DEFAULT = "Hi%20I%20want%20to%20book%20a%20taxi";

  function getStoredTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (e) {
      return null;
    }
  }

  function setStoredTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
  }

  function getPreferredTheme() {
    var stored = getStoredTheme();
    if (stored === "dark" || stored === "light") return stored;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches)
      return "light";
    return "dark";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    setStoredTheme(theme);
  }

  function initTheme() {
    applyTheme(getPreferredTheme());
    var btn = document.querySelector(".theme-toggle");
    if (!btn) return;
    btn.setAttribute("aria-label", "Toggle dark and light theme");
    btn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  function initNavScroll() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var threshold = 50;
    function onScroll() {
      if (window.scrollY > threshold) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initMobileMenu() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".main-nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth < 768) {
          nav.classList.remove("is-open");
          toggle.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  function initScrollAnimations() {
    var els = document.querySelectorAll(
      ".fade-up, .fade-left, .fade-right, .scale-in, .stagger-children"
    );
    if (!els.length) return;
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" }
    );
    els.forEach(function (el) {
      io.observe(el);
    });
  }

  function initTiltCards() {
    var cards = document.querySelectorAll("[data-tilt]");
    var maxTilt = 8;
    cards.forEach(function (card) {
      card.addEventListener(
        "mousemove",
        function (e) {
          var rect = card.getBoundingClientRect();
          var x = (e.clientX - rect.left) / rect.width - 0.5;
          var y = (e.clientY - rect.top) / rect.height - 0.5;
          var rotY = x * maxTilt * 2;
          var rotX = -y * maxTilt * 2;
          card.style.transform =
            "perspective(1000px) rotateX(" + rotX + "deg) rotateY(" + rotY + "deg) scale3d(1.01,1.01,1.01)";
        },
        { passive: true }
      );
      card.addEventListener(
        "mouseleave",
        function () {
          card.style.transform = "";
        },
        { passive: true }
      );
    });
  }

  function initHeroParallax() {
    var hero = document.querySelector(".home-hero");
    var media = document.querySelector(".home-hero-media");
    if (!hero || !media) return;
    var range = 14;
    hero.addEventListener(
      "mousemove",
      function (e) {
        var rect = hero.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width - 0.5;
        var py = (e.clientY - rect.top) / rect.height - 0.5;
        var mx = -px * range * 2;
        var my = -py * range * 2;
        media.style.transform = "translate3d(" + mx + "px, " + my + "px, 0)";
      },
      { passive: true }
    );
    hero.addEventListener(
      "mouseleave",
      function () {
        media.style.transform = "";
      },
      { passive: true }
    );
  }

  function initExternalImages() {
    document.querySelectorAll("img").forEach(function (img) {
      var src = img.getAttribute("src") || "";
      if (src.indexOf("unsplash.com") !== -1 && !img.getAttribute("referrerpolicy")) {
        img.setAttribute("referrerpolicy", "no-referrer");
      }
    });
  }

  function initFloatingDock() {
    if (document.getElementById("floating-booking-dock")) return;
    var wa =
      "https://wa.me/918988755377?text=" + encodeURIComponent("Hi, I want to book a taxi");
    var dock = document.createElement("nav");
    dock.id = "floating-booking-dock";
    dock.className = "floating-dock";
    dock.setAttribute("aria-label", "Quick booking");
    dock.innerHTML =
      '<a class="floating-dock__wa" href="' +
      wa +
      '" target="_blank" rel="noopener noreferrer" title="WhatsApp" aria-label="Book on WhatsApp">' +
      '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg></a>' +
      '<a class="floating-dock__call" href="tel:+918988755377" title="Call now" aria-label="Call Anpurna Tour and Travels">' +
      '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></a>';
    document.body.appendChild(dock);
    document.body.classList.add("has-floating-dock");
  }

  function animateCount(el, target, suffix) {
    var duration = 1200;
    var start = performance.now();
    var from = 0;
    var suf = suffix || "";
    function frame(now) {
      var t = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      var val = Math.round(from + (target - from) * eased);
      el.textContent = val + suf;
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function initCounters() {
    var section = document.querySelector("[data-stats]");
    if (!section) return;
    var done = false;
    var numbers = section.querySelectorAll(".stat-number[data-target]");
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting || done) return;
          done = true;
          numbers.forEach(function (el) {
            var target = parseInt(el.getAttribute("data-target"), 10);
            var suffix = el.getAttribute("data-suffix");
            if (suffix === null) suffix = "+";
            animateCount(el, target, suffix);
          });
          section.querySelectorAll(".stat-card").forEach(function (card, i) {
            setTimeout(function () {
              card.classList.add("is-visible");
            }, i * 100);
          });
          io.unobserve(section);
        });
      },
      { threshold: 0.2 }
    );
    io.observe(section);
  }

  function initTourFilters() {
    var tabs = document.querySelectorAll("[data-filter-tab]");
    var cards = document.querySelectorAll("[data-tour-tags]");
    if (!tabs.length || !cards.length) return;

    function applyFilter(filter) {
      cards.forEach(function (card) {
        var tags = (card.getAttribute("data-tour-tags") || "").toLowerCase().split(/\s+/);
        var show = filter === "all" || tags.indexOf(filter) !== -1;
        card.classList.toggle("is-hidden", !show);
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var f = tab.getAttribute("data-filter-tab") || "all";
        tabs.forEach(function (t) {
          t.classList.toggle("is-active", t === tab);
        });
        applyFilter(f);
      });
    });
  }

  function initGalleryLightbox() {
    var items = document.querySelectorAll(".gallery-item");
    if (!items.length) return;

    var lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.innerHTML =
      '<button type="button" class="lightbox-close" aria-label="Close">&times;</button>' +
      '<button type="button" class="lightbox-prev" aria-label="Previous">&#10094;</button>' +
      '<button type="button" class="lightbox-next" aria-label="Next">&#10095;</button>' +
      '<div class="lightbox-inner">' +
      '<img src="" alt="" />' +
      '<p class="lightbox-caption"></p>' +
      "</div>";
    document.body.appendChild(lb);

    var imgs = [];
    items.forEach(function (item, i) {
      var img = item.querySelector("img");
      var cap = item.querySelector(".gallery-caption-text") || item.querySelector(".gallery-item-overlay span");
      if (!img) return;
      imgs.push({
        src: img.getAttribute("src"),
        alt: img.getAttribute("alt") || "",
        caption: cap ? cap.textContent.trim() : "",
      });
      item.addEventListener("click", function () {
        openAt(i);
      });
    });

    var imgEl = lb.querySelector(".lightbox-inner img");
    var capEl = lb.querySelector(".lightbox-caption");
    var idx = 0;

    function openAt(i) {
      idx = i;
      updateImg();
      lb.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    function closeLb() {
      lb.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    function updateImg() {
      var cur = imgs[idx];
      if (!cur) return;
      imgEl.src = cur.src;
      imgEl.alt = cur.alt;
      capEl.textContent = cur.caption;
    }

    lb.querySelector(".lightbox-close").addEventListener("click", closeLb);
    lb.querySelector(".lightbox-prev").addEventListener("click", function (e) {
      e.stopPropagation();
      idx = (idx - 1 + imgs.length) % imgs.length;
      updateImg();
    });
    lb.querySelector(".lightbox-next").addEventListener("click", function (e) {
      e.stopPropagation();
      idx = (idx + 1) % imgs.length;
      updateImg();
    });
    lb.addEventListener("click", function (e) {
      if (e.target === lb) closeLb();
    });

    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") {
        idx = (idx - 1 + imgs.length) % imgs.length;
        updateImg();
      }
      if (e.key === "ArrowRight") {
        idx = (idx + 1) % imgs.length;
        updateImg();
      }
    });
  }

  function initContactForm() {
    var form = document.querySelector(".contact-form-el");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var name = (fd.get("name") || "").toString().trim();
      var msg =
        "Hi, I want to book a taxi.%0A%0A" +
        "Name: " +
        encodeURIComponent(name) +
        "%0AEmail: " +
        encodeURIComponent((fd.get("email") || "").toString()) +
        "%0APhone: " +
        encodeURIComponent((fd.get("phone") || "").toString()) +
        "%0ADate: " +
        encodeURIComponent((fd.get("date") || "").toString()) +
        "%0AFrom: " +
        encodeURIComponent((fd.get("from") || "").toString()) +
        "%0ATo: " +
        encodeURIComponent((fd.get("to") || "").toString()) +
        "%0AVehicle: " +
        encodeURIComponent((fd.get("vehicle") || "").toString()) +
        "%0AMessage: " +
        encodeURIComponent((fd.get("message") || "").toString());
      window.open(WA_BASE + msg, "_blank");
    });
  }

  function initPageLoad() {
    requestAnimationFrame(function () {
      document.body.classList.add("page-loaded");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initExternalImages();
    initFloatingDock();
    initTheme();
    initNavScroll();
    initMobileMenu();
    initScrollAnimations();
    initTiltCards();
    initHeroParallax();
    initCounters();
    initTourFilters();
    initGalleryLightbox();
    initContactForm();
    initPageLoad();
  });
})();
