/**
 * Personal Portfolio — Main Script
 * ---------------------------------------------------------------------------
 * Modules:
 *   1. Gallery Data (local image list under assets/images/portfolio/)
 *   2. Theme Controller (dark/light mode persisted in localStorage)
 *   3. Navigation Controller (sticky header state, mobile drawer, active link)
 *   4. Responsive Masonry Gallery & Lightbox Modal (lazy loading + keyboard/touch)
 */

(function () {
  "use strict";

  /* =========================================================================
     1. Gallery Data
     Drop local photos into `assets/images/portfolio/` and list them below.
     Filenames with spaces (e.g., "Young ambassador workshop10.jpg") are
     automatically URL-encoded.
     ========================================================================= */
  var GALLERY_FOLDER = "assets/images/portfolio/";

  var GALLERY_ITEMS = [
    {
      src: "assets/images/portfolio/placeholder-01.svg",
      alt: "Placeholder landscape frame 01",
      caption: "Workshop & event highlight placeholder",
      meta: "3:2 · Replace with local photo",
      placeholder: true,
    },
    {
      src: "assets/images/portfolio/placeholder-02.svg",
      alt: "Placeholder portrait frame 02",
      caption: "Portrait or speaker session placeholder",
      meta: "3:4 · Optional caption supported",
      placeholder: true,
    },
    {
      src: "assets/images/portfolio/placeholder-03.svg",
      alt: "Placeholder square frame 03",
      caption: "Exhibition or detail study placeholder",
      meta: "1:1 · Click to enlarge",
      placeholder: true,
    },
    {
      src: "assets/images/portfolio/placeholder-04.svg",
      alt: "Placeholder editorial frame 04",
      // Caption intentionally omitted to demonstrate optional caption support
      placeholder: true,
    },
    {
      src: "assets/images/portfolio/placeholder-05.svg",
      alt: "Placeholder vertical frame 05",
      caption: "Behind-the-scenes moment placeholder",
      meta: "4:5 · Editorial archive",
      placeholder: true,
    },
    {
      src: "assets/images/portfolio/placeholder-06.svg",
      alt: "Placeholder wide frame 06",
      caption: "Group session or showcase placeholder",
      meta: "16:10 · Local image ready",
      placeholder: true,
    },
  ];

  /* =========================================================================
     2. Theme Controller (Dark / Light Mode)
     ========================================================================= */
  var Theme = (function () {
    var STORAGE_KEY = "portfolio-theme";
    var toggleButton = null;

    function getCurrentTheme() {
      return document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
    }

    function applyTheme(theme, persist) {
      var normalized = theme === "dark" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", normalized);

      if (toggleButton) {
        var isDark = normalized === "dark";
        toggleButton.setAttribute("aria-pressed", String(isDark));
        toggleButton.setAttribute(
          "aria-label",
          isDark ? "Switch to light mode" : "Switch to dark mode"
        );
      }

      if (persist) {
        try {
          localStorage.setItem(STORAGE_KEY, normalized);
        } catch (e) {
          // Ignore storage errors (e.g., private browsing restrictions)
        }
      }
    }

    function init() {
      toggleButton = document.getElementById("theme-toggle");
      applyTheme(getCurrentTheme(), false);

      if (toggleButton) {
        toggleButton.addEventListener("click", function () {
          var nextTheme = getCurrentTheme() === "dark" ? "light" : "dark";
          applyTheme(nextTheme, true);
        });
      }

      if (window.matchMedia) {
        var mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        var onMediaChange = function (event) {
          try {
            if (!localStorage.getItem(STORAGE_KEY)) {
              applyTheme(event.matches ? "dark" : "light", false);
            }
          } catch (e) {
            applyTheme(event.matches ? "dark" : "light", false);
          }
        };

        if (typeof mediaQuery.addEventListener === "function") {
          mediaQuery.addEventListener("change", onMediaChange);
        }
      }
    }

    return { init: init };
  })();

  /* =========================================================================
     3. Navigation Controller
     ========================================================================= */
  var Navigation = (function () {
    var header = null;
    var menuButton = null;
    var mobileNav = null;
    var navLinks = [];

    function setMenuOpen(isOpen) {
      if (!menuButton || !mobileNav) return;

      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
      mobileNav.hidden = !isOpen;
    }

    function updateHeaderScrollState() {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }

    function setActiveLink(sectionId) {
      navLinks.forEach(function (link) {
        var isMatch = link.getAttribute("href") === "#" + sectionId;
        link.classList.toggle("is-active", isMatch);
        if (isMatch) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    function initActiveSectionObserver() {
      var sections = document.querySelectorAll("main section[id]");
      if (!sections.length || typeof IntersectionObserver === "undefined") return;

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActiveLink(entry.target.id);
            }
          });
        },
        {
          rootMargin: "-25% 0px -60% 0px",
          threshold: 0,
        }
      );

      sections.forEach(function (section) {
        observer.observe(section);
      });
    }

    function init() {
      header = document.querySelector("[data-header]");
      menuButton = document.getElementById("menu-toggle");
      mobileNav = document.getElementById("mobile-nav");
      navLinks = Array.prototype.slice.call(
        document.querySelectorAll(".nav-link, .mobile-nav-link")
      );

      updateHeaderScrollState();
      window.addEventListener("scroll", updateHeaderScrollState, { passive: true });

      if (menuButton && mobileNav) {
        menuButton.addEventListener("click", function () {
          var expanded = menuButton.getAttribute("aria-expanded") === "true";
          setMenuOpen(!expanded);
        });

        mobileNav.querySelectorAll(".mobile-nav-link").forEach(function (link) {
          link.addEventListener("click", function () {
            setMenuOpen(false);
          });
        });

        document.addEventListener("keydown", function (event) {
          if (
            event.key === "Escape" &&
            menuButton.getAttribute("aria-expanded") === "true"
          ) {
            setMenuOpen(false);
            menuButton.focus();
          }
        });

        window.addEventListener("resize", function () {
          if (window.innerWidth >= 768 && !mobileNav.hidden) {
            setMenuOpen(false);
          }
        });
      }

      initActiveSectionObserver();
    }

    return { init: init };
  })();

  /* =========================================================================
     4. Responsive Masonry Gallery & Lightbox Modal
     ========================================================================= */
  var Gallery = (function () {
    var items = GALLERY_ITEMS;
    var activeIndex = -1;
    var lastFocusedElement = null;
    var touchStartX = null;

    var gridEl = null;
    var countEl = null;
    var lightboxEl = null;
    var lightboxImageEl = null;
    var lightboxCaptionWrapEl = null;
    var lightboxCaptionEl = null;
    var lightboxMetaEl = null;
    var lightboxCounterEl = null;
    var closeBtnEl = null;
    var prevBtnEl = null;
    var nextBtnEl = null;

    function resolveImagePath(src) {
      if (!src) return "";
      var normalized =
        src.indexOf("/") !== -1 || src.indexOf("http") === 0
          ? src
          : GALLERY_FOLDER + src;
      return encodeURI(normalized);
    }

    function createZoomBadge() {
      var badge = document.createElement("span");
      badge.className = "gallery-zoom-badge";
      badge.setAttribute("aria-hidden", "true");
      badge.innerHTML =
        '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '<polyline points="15 3 21 3 21 9"></polyline>' +
        '<polyline points="9 21 3 21 3 15"></polyline>' +
        '<line x1="21" y1="3" x2="14" y2="10"></line>' +
        '<line x1="3" y1="21" x2="10" y2="14"></line>' +
        "</svg>";
      return badge;
    }

    function renderGallery() {
      if (!gridEl) return;
      gridEl.innerHTML = "";

      if (countEl) {
        var label = items.length === 1 ? "1 Photograph" : items.length + " Photographs";
        countEl.textContent = label;
      }

      var fragment = document.createDocumentFragment();

      items.forEach(function (item, index) {
        var resolvedSrc = resolveImagePath(item.src);
        var figure = document.createElement("figure");
        figure.className = "gallery-item gallery-card";
        figure.setAttribute("role", "listitem");

        var button = document.createElement("button");
        button.type = "button";
        button.className = "gallery-trigger";
        button.setAttribute(
          "aria-label",
          "Enlarge image: " + (item.caption || item.alt || "Gallery image " + (index + 1))
        );

        var mediaWrap = document.createElement("span");
        mediaWrap.className = "gallery-media";

        var img = document.createElement("img");
        img.className =
          "gallery-image" + (item.placeholder ? " gallery-image--placeholder" : "");
        img.src = resolvedSrc;
        img.alt = item.alt || item.caption || "Portfolio photograph " + (index + 1);
        img.loading = "lazy";
        img.decoding = "async";

        img.addEventListener("error", function () {
          mediaWrap.textContent = "";
          var fallback = document.createElement("span");
          fallback.className = "gallery-fallback";

          var title = document.createElement("span");
          title.className = "gallery-fallback-title";
          title.textContent = "Image not found";

          var pathNote = document.createElement("span");
          pathNote.className = "gallery-fallback-path";
          pathNote.textContent = item.src;

          fallback.appendChild(title);
          fallback.appendChild(pathNote);
          mediaWrap.appendChild(fallback);
        });

        mediaWrap.appendChild(img);
        mediaWrap.appendChild(createZoomBadge());
        button.appendChild(mediaWrap);

        button.addEventListener("click", function () {
          openLightbox(index, button);
        });

        figure.appendChild(button);

        if (item.caption || item.meta) {
          var captionWrap = document.createElement("figcaption");
          captionWrap.className = "gallery-caption-wrap";

          if (item.caption) {
            var captionText = document.createElement("p");
            captionText.className = "gallery-caption";
            captionText.textContent = item.caption;
            captionWrap.appendChild(captionText);
          }

          if (item.meta) {
            var metaText = document.createElement("p");
            metaText.className = "gallery-meta";
            metaText.textContent = item.meta;
            captionWrap.appendChild(metaText);
          }

          captionWrap.addEventListener("click", function () {
            openLightbox(index, button);
          });

          figure.appendChild(captionWrap);
        }

        fragment.appendChild(figure);
      });

      gridEl.appendChild(fragment);
    }

    function updateLightboxView() {
      if (activeIndex < 0 || activeIndex >= items.length) return;

      var item = items[activeIndex];
      var resolvedSrc = resolveImagePath(item.src);

      lightboxImageEl.src = resolvedSrc;
      lightboxImageEl.alt = item.alt || item.caption || "Enlarged gallery photograph";
      lightboxImageEl.classList.toggle(
        "gallery-image--placeholder",
        Boolean(item.placeholder)
      );

      var hasCaption = Boolean(item.caption);
      var hasMeta = Boolean(item.meta);

      lightboxCaptionEl.textContent = hasCaption ? item.caption : "";
      lightboxMetaEl.textContent = hasMeta ? item.meta : "";
      lightboxCaptionWrapEl.hidden = !hasCaption && !hasMeta;

      lightboxCounterEl.textContent = activeIndex + 1 + " / " + items.length;

      var showNav = items.length > 1;
      prevBtnEl.hidden = !showNav;
      nextBtnEl.hidden = !showNav;
    }

    function openLightbox(index, triggerEl) {
      if (!lightboxEl || !items.length) return;

      activeIndex = index;
      lastFocusedElement = triggerEl || document.activeElement;

      updateLightboxView();

      lightboxEl.hidden = false;
      document.body.classList.add("no-scroll");

      window.requestAnimationFrame(function () {
        lightboxEl.classList.add("is-open");
      });

      if (closeBtnEl) {
        closeBtnEl.focus();
      }
    }

    function closeLightbox() {
      if (!lightboxEl || lightboxEl.hidden) return;

      lightboxEl.classList.remove("is-open");
      document.body.classList.remove("no-scroll");

      window.setTimeout(function () {
        lightboxEl.hidden = true;
        lightboxImageEl.src = "";
      }, 220);

      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
      activeIndex = -1;
    }

    function showRelative(delta) {
      if (items.length < 2 || activeIndex === -1) return;
      activeIndex = (activeIndex + delta + items.length) % items.length;
      updateLightboxView();
    }

    function bindLightboxEvents() {
      if (!lightboxEl) return;

      lightboxEl.querySelectorAll("[data-lightbox-close]").forEach(function (el) {
        el.addEventListener("click", closeLightbox);
      });

      if (prevBtnEl) {
        prevBtnEl.addEventListener("click", function () {
          showRelative(-1);
        });
      }

      if (nextBtnEl) {
        nextBtnEl.addEventListener("click", function () {
          showRelative(1);
        });
      }

      document.addEventListener("keydown", function (event) {
        if (lightboxEl.hidden) return;

        if (event.key === "Escape") {
          event.preventDefault();
          closeLightbox();
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          showRelative(-1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          showRelative(1);
        }
      });

      lightboxEl.addEventListener(
        "touchstart",
        function (event) {
          if (event.changedTouches && event.changedTouches.length === 1) {
            touchStartX = event.changedTouches[0].clientX;
          }
        },
        { passive: true }
      );

      lightboxEl.addEventListener(
        "touchend",
        function (event) {
          if (
            touchStartX === null ||
            !event.changedTouches ||
            !event.changedTouches.length
          ) {
            return;
          }
          var deltaX = event.changedTouches[0].clientX - touchStartX;
          touchStartX = null;

          if (Math.abs(deltaX) > 48) {
            showRelative(deltaX < 0 ? 1 : -1);
          }
        },
        { passive: true }
      );
    }

    function init() {
      gridEl = document.getElementById("gallery-grid");
      countEl = document.getElementById("gallery-count");
      lightboxEl = document.getElementById("lightbox");
      lightboxImageEl = document.getElementById("lightbox-image");
      lightboxCaptionWrapEl = document.getElementById("lightbox-figcaption");
      lightboxCaptionEl = document.getElementById("lightbox-caption");
      lightboxMetaEl = document.getElementById("lightbox-meta");
      lightboxCounterEl = document.getElementById("lightbox-counter");
      closeBtnEl = document.getElementById("lightbox-close");
      prevBtnEl = document.getElementById("lightbox-prev");
      nextBtnEl = document.getElementById("lightbox-next");

      renderGallery();
      bindLightboxEvents();
    }

    return { init: init };
  })();

  /* =========================================================================
     5. Bootstrap
     ========================================================================= */
  function initApp() {
    Theme.init();
    Navigation.init();
    Gallery.init();

    var yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
})();
