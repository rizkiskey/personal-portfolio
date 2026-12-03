/**
 * Navigation behavior:
 * - Toggle the mobile menu
 * - Close the menu on link click, Escape key, outside click, or resize
 * - Highlight the nav link of the section currently in view
 */
(function () {
  "use strict";

  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-list a");

  if (!header || !toggle || !nav) {
    return;
  }

  /* ------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------ */
  function isMenuOpen() {
    return toggle.getAttribute("aria-expanded") === "true";
  }

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  }

  // Open or close the menu with the toggle button
  toggle.addEventListener("click", function () {
    setMenu(!isMenuOpen());
  });

  // Close the menu after choosing a link
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  // Close the menu with the Escape key and return focus to the button
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isMenuOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });

  // Close the menu when clicking outside the header
  document.addEventListener("click", function (event) {
    if (isMenuOpen() && !header.contains(event.target)) {
      setMenu(false);
    }
  });

  // Reset the menu state when the layout switches to tablet/desktop
  window
    .matchMedia("(min-width: 48em)")
    .addEventListener("change", function (event) {
      if (event.matches) {
        setMenu(false);
      }
    });

  /* ------------------------------------------------------------------
     Active link on scroll
     ------------------------------------------------------------------ */
  const sections = document.querySelectorAll("main section[id]");

  function setActiveLink(id) {
    navLinks.forEach(function (link) {
      if (link.getAttribute("href") === "#" + id) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  // A section becomes active when it crosses a thin band near the
  // upper-middle of the viewport
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  // The last section can be too short to reach the observer band,
  // so mark it active when the page is scrolled to the very bottom
  window.addEventListener(
    "scroll",
    function () {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      if (atBottom && sections.length > 0) {
        setActiveLink(sections[sections.length - 1].id);
      }
    },
    { passive: true },
  );
})();
