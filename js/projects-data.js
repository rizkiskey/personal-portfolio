/**
 * Project data for the Projects section.
 *
 * HOW TO ADD A PROJECT: copy one object, paste it at the end of the list, and
 * edit it. Cards appear in the same order as this list, inside their category.
 *
 * Fields:
 *   title        required  Project name
 *   category     required  'frontend' | 'backend' | 'fullstack'
 *   description  required  One or two short sentences
 *   tags         optional  List of technologies
 *   demo         optional  Live demo URL (the link is hidden if empty)
 *   repo         optional  Source code URL (the link is hidden if empty)
 *   image        optional  Screenshot path, e.g. 'images/projects/my-app.jpg'
 *   imageAlt     required if image is set  Describe the screenshot
 *
 * IMPORTANT: everything below is SAMPLE DATA, except "This Portfolio".
 * Replace the samples with your real projects and delete the ones you do not have.
 */
window.portfolioProjects = [
  /* ------------------------------ Frontend ------------------------------ */
  {
    title: "This Portfolio",
    category: "frontend",
    description:
      "The site you are looking at: a responsive, accessible portfolio built from scratch with semantic HTML, Flexbox, and Grid.",
    tags: ["HTML", "CSS", "JavaScript"],
    demo: "https://USERNAME.github.io/personal-portfolio/",
    repo: "https://github.com/USERNAME/personal-portfolio",
  },
  {
    title: "Responsive Landing Page",
    category: "frontend",
    description:
      "A mobile-first marketing page focused on clean layout, performance, and accessibility.",
    tags: ["HTML", "CSS", "Flexbox", "Grid"],
    demo: "https://example.com",
    repo: "https://github.com/USERNAME/landing-page",
  },
  {
    title: "Weather Dashboard",
    category: "frontend",
    description:
      "Shows current conditions and a short forecast for any city using a public weather API.",
    tags: ["HTML", "CSS", "JavaScript", "REST API"],
    demo: "https://example.com",
    repo: "https://github.com/USERNAME/weather-dashboard",
  },
  {
    title: "React Movie Explorer",
    category: "frontend",
    description:
      "A search and filter interface for browsing movies, with reusable components and loading states.",
    tags: ["React", "JavaScript", "REST API"],
    demo: "https://example.com",
    repo: "https://github.com/USERNAME/movie-explorer",
  },

  /* ------------------------------ Backend ------------------------------- */
  {
    title: "Notes REST API",
    category: "backend",
    description:
      "A REST API for creating, tagging, and searching notes, with validation and pagination.",
    tags: ["Node.js", "Express", "PostgreSQL"],
    repo: "https://github.com/USERNAME/notes-api",
  },
  {
    title: "Auth Service",
    category: "backend",
    description:
      "A standalone authentication service with JWT access tokens, refresh tokens, and role-based access control.",
    tags: ["Node.js", "Express", "JWT", "MySQL"],
    repo: "https://github.com/USERNAME/auth-service",
  },
  {
    title: "Inventory API",
    category: "backend",
    description:
      "A Laravel API for managing products and stock levels, with request validation and automated tests.",
    tags: ["Laravel", "PHP", "MySQL"],
    repo: "https://github.com/USERNAME/inventory-api",
  },
  {
    title: "URL Shortener API",
    category: "backend",
    description:
      "Creates short links and tracks click statistics, designed with rate limiting in mind.",
    tags: ["Node.js", "Express", "PostgreSQL"],
    repo: "https://github.com/USERNAME/url-shortener",
  },

  /* ----------------------------- Full Stack ----------------------------- */
  {
    title: "AI-Assisted Task Manager",
    category: "fullstack",
    description:
      "A task app that uses an LLM API to break big goals into small, actionable steps.",
    tags: ["React", "Node.js", "PostgreSQL", "LLM API"],
    demo: "https://example.com",
    repo: "https://github.com/USERNAME/ai-task-manager",
  },
  {
    title: "Back-Office Dashboard",
    category: "fullstack",
    description:
      "A role-based admin dashboard with data tables, filters, and CSV export, inspired by real internal-tool needs.",
    tags: ["Laravel", "MySQL", "JavaScript"],
    demo: "https://example.com",
    repo: "https://github.com/USERNAME/back-office-dashboard",
  },
  {
    title: "Expense Tracker",
    category: "fullstack",
    description:
      "Track income and expenses with charts, monthly summaries, and secure user accounts.",
    tags: ["React", "Express", "PostgreSQL"],
    demo: "https://example.com",
    repo: "https://github.com/USERNAME/expense-tracker",
  },
  {
    title: "Blog Platform",
    category: "fullstack",
    description:
      "A blogging platform with authentication, a markdown editor, comments, and an admin area.",
    tags: ["React", "Node.js", "MySQL"],
    demo: "https://example.com",
    repo: "https://github.com/USERNAME/blog-platform",
  },
];
