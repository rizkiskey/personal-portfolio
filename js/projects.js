/**
 * Projects section:
 * - Renders project cards from window.portfolioProjects (js/projects-data.js)
 * - Filters them with category tabs (Frontend, Backend, Full Stack)
 * - Paginates each category and remembers the page per category
 */
(function () {
  "use strict";

  const tablist = document.querySelector(".project-tabs");
  const panel = document.getElementById("project-panel");
  const list = document.getElementById("project-list");
  const status = document.getElementById("project-status");
  const pagination = document.getElementById("project-pagination");

  if (!tablist || !panel || !list || !status || !pagination) {
    return;
  }

  const allProjects = Array.isArray(window.portfolioProjects)
    ? window.portfolioProjects
    : [];
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const pageSize = Number(panel.dataset.pageSize) || 3;

  // Text shown on the placeholder thumbnail when a project has no image
  const THUMB_LABELS = {
    frontend: "</>",
    backend: "{ }",
    fullstack: "\u26A1",
  };

  // Human-readable category names, taken from the tabs in the HTML
  const categoryNames = {};
  tabs.forEach(function (tab) {
    categoryNames[tab.dataset.category] = tab.dataset.label;
  });

  let currentCategory = null;
  // Current page for each category, so switching tabs keeps your place
  const currentPages = {};

  /* ------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------ */

  // Create an element safely (text is never parsed as HTML)
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text) {
      node.textContent = text;
    }
    return node;
  }

  function getProjects(category) {
    return allProjects.filter(function (project) {
      return project.category === category;
    });
  }

  function getTotalPages(category) {
    return Math.max(1, Math.ceil(getProjects(category).length / pageSize));
  }

  /* ------------------------------------------------------------------
     Cards
     ------------------------------------------------------------------ */
  function addLink(container, label, url, title) {
    if (!url) {
      return;
    }

    const link = el("a", "", label);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    // Extra context for screen readers, since many cards share the same labels
    link.appendChild(
      el("span", "visually-hidden", " for " + title + " (opens in a new tab)"),
    );
    container.appendChild(link);
  }

  function createCard(project) {
    const item = el("li");
    const card = el("article", "project-card");

    // Screenshot, or a colored placeholder when there is no image
    if (project.image) {
      const image = el("img");
      image.src = project.image;
      image.alt = project.imageAlt || "";
      image.width = 600;
      image.height = 400;
      image.loading = "lazy";
      card.appendChild(image);
    } else {
      const thumb = el(
        "div",
        "project-thumb project-thumb-" + project.category,
        THUMB_LABELS[project.category] || "",
      );
      thumb.setAttribute("aria-hidden", "true");
      card.appendChild(thumb);
    }

    const body = el("div", "project-body");

    body.appendChild(
      el(
        "p",
        "project-category project-category-" + project.category,
        categoryNames[project.category] || project.category,
      ),
    );
    body.appendChild(el("h3", "", project.title));
    body.appendChild(el("p", "", project.description));

    if (project.tags && project.tags.length > 0) {
      const tags = el("ul", "tag-list");
      tags.setAttribute("aria-label", "Technologies used");
      project.tags.forEach(function (tag) {
        tags.appendChild(el("li", "", tag));
      });
      body.appendChild(tags);
    }

    const links = el("div", "project-links");
    addLink(links, "Live Demo", project.demo, project.title);
    addLink(links, "Source Code", project.repo, project.title);
    if (links.children.length > 0) {
      body.appendChild(links);
    }

    card.appendChild(body);
    item.appendChild(card);
    return item;
  }

  /* ------------------------------------------------------------------
     Pagination
     ------------------------------------------------------------------ */

  // Page numbers to show: first, last, and the current page with its
  // neighbors. Gaps become an ellipsis, so long lists stay compact.
  function getPageItems(current, total) {
    const pages = [];
    for (let page = 1; page <= total; page++) {
      if (page === 1 || page === total || Math.abs(page - current) <= 1) {
        pages.push(page);
      }
    }

    const items = [];
    pages.forEach(function (page, index) {
      if (index > 0 && page - pages[index - 1] > 1) {
        items.push("gap");
      }
      items.push(page);
    });
    return items;
  }

  function createPageButton(text, key, targetPage, options) {
    const item = el("li");
    const button = el("button", "page-btn", text);
    button.type = "button";
    button.dataset.key = key;
    button.dataset.page = String(targetPage);
    button.setAttribute("aria-label", options.label);

    if (options.current) {
      button.setAttribute("aria-current", "page");
    }
    if (options.disabled) {
      // aria-disabled keeps the button focusable, so focus is never lost
      button.setAttribute("aria-disabled", "true");
    }

    item.appendChild(button);
    return item;
  }

  function renderPagination(page, totalPages) {
    pagination.replaceChildren();
    pagination.hidden = totalPages <= 1;

    if (totalPages <= 1) {
      return;
    }

    const pageList = el("ul", "pagination-list");

    pageList.appendChild(
      createPageButton("Previous", "prev", page - 1, {
        label: "Previous page",
        disabled: page === 1,
      }),
    );

    getPageItems(page, totalPages).forEach(function (item) {
      if (item === "gap") {
        const gap = el("li", "pagination-gap", "\u2026");
        gap.setAttribute("aria-hidden", "true");
        pageList.appendChild(gap);
      } else {
        pageList.appendChild(
          createPageButton(String(item), "page-" + item, item, {
            label: "Page " + item,
            current: item === page,
          }),
        );
      }
    });

    pageList.appendChild(
      createPageButton("Next", "next", page + 1, {
        label: "Next page",
        disabled: page === totalPages,
      }),
    );

    pagination.appendChild(pageList);
  }

  /* ------------------------------------------------------------------
     Rendering
     ------------------------------------------------------------------ */
  function render() {
    const items = getProjects(currentCategory);
    const totalPages = getTotalPages(currentCategory);
    const page = Math.min(currentPages[currentCategory] || 1, totalPages);
    const start = (page - 1) * pageSize;
    const name = categoryNames[currentCategory] || currentCategory;

    currentPages[currentCategory] = page;

    // Pagination is rebuilt below, so remember which button had focus
    const focused = document.activeElement;
    const focusKey =
      focused && pagination.contains(focused) ? focused.dataset.key : null;

    // Cards
    list.replaceChildren.apply(
      list,
      items.slice(start, start + pageSize).map(createCard),
    );

    // Connect the panel to its active tab for screen readers
    const activeTab = tabs.find(function (tab) {
      return tab.dataset.category === currentCategory;
    });
    if (activeTab) {
      panel.setAttribute("aria-labelledby", activeTab.id);
    }

    // Status message (announced politely by screen readers)
    if (items.length === 0) {
      status.textContent = "No " + name + " projects yet.";
    } else {
      const end = Math.min(start + pageSize, items.length);
      status.textContent =
        "Showing " +
        (start + 1) +
        "\u2013" +
        end +
        " of " +
        items.length +
        " " +
        name +
        " projects.";
    }

    renderPagination(page, totalPages);

    // Put focus back on the equivalent button after the rebuild
    if (focusKey) {
      const target = pagination.querySelector('[data-key="' + focusKey + '"]');
      if (target) {
        target.focus({ preventScroll: true });
      }
    }
  }

  function selectCategory(category, moveFocus) {
    currentCategory = category;

    tabs.forEach(function (tab) {
      const selected = tab.dataset.category === category;
      tab.setAttribute("aria-selected", String(selected));
      // Roving tabindex: only the selected tab is in the Tab order
      tab.tabIndex = selected ? 0 : -1;
      if (selected && moveFocus) {
        tab.focus();
      }
    });

    render();
  }

  function goToPage(page) {
    currentPages[currentCategory] = page;
    render();

    // If the top of the projects is scrolled out of view (under the sticky
    // header), bring the tabs back into view
    if (tablist.getBoundingClientRect().top < 96) {
      tablist.scrollIntoView({ block: "start" });
    }
  }

  /* ------------------------------------------------------------------
     Events
     ------------------------------------------------------------------ */
  tablist.addEventListener("click", function (event) {
    const tab = event.target.closest('[role="tab"]');
    if (tab) {
      selectCategory(tab.dataset.category, false);
    }
  });

  // Arrow keys, Home, and End move between tabs
  tablist.addEventListener("keydown", function (event) {
    const index = tabs.indexOf(document.activeElement);
    if (index === -1) {
      return;
    }

    let nextIndex = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      selectCategory(tabs[nextIndex].dataset.category, true);
    }
  });

  pagination.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button || button.getAttribute("aria-disabled") === "true") {
      return;
    }
    goToPage(Number(button.dataset.page));
  });

  /* ------------------------------------------------------------------
     Initial state
     ------------------------------------------------------------------ */

  // Show how many projects each category has
  tabs.forEach(function (tab) {
    const count = tab.querySelector(".tab-count");
    if (count) {
      count.textContent = String(getProjects(tab.dataset.category).length);
    }
  });

  // Start on the tab marked aria-selected="true" in the HTML
  const initialTab =
    tabs.find(function (tab) {
      return tab.getAttribute("aria-selected") === "true";
    }) || tabs[0];

  if (initialTab) {
    selectCategory(initialTab.dataset.category, false);
  }
})();
