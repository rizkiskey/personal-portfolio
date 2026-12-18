import { useMemo, useState } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
} from "lucide-react";
import projects from "../data/projects";

const ITEMS_PER_PAGE = 6;

function Projects() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProjects = useMemo(() => {
    const query = searchTerm.toLowerCase().trim();

    if (!query) return projects;

    return projects.filter((project) => {
      const searchableContent = [
        project.title,
        project.description,
        ...project.technologies,
      ]
        .join(" ")
        .toLowerCase();

      return searchableContent.includes(query);
    });
  }, [searchTerm]);

  const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE);

  const currentProjects = filteredProjects.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const changePage = (page) => {
    setCurrentPage(page);

    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  return (
    <section id="projects" className="px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-mono text-sm uppercase tracking-widest text-[var(--accent)]">
              03 / Selected Work
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-[var(--foreground)] md:text-5xl">
              Things I've Built
              <span className="text-[var(--accent)]">.</span>
            </h2>

            <p className="mt-4 max-w-xl text-[var(--muted)]">
              A collection of projects, experiments, and solutions I've
              developed.
            </p>
          </div>

          <div className="relative w-full md:max-w-xs">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => handleSearch(event.target.value)}
              placeholder="Search projects..."
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-3 pl-11 pr-4 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--accent)]"
            />
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-[var(--muted)]">
            {filteredProjects.length} projects found
          </p>

          <span className="font-mono text-xs text-[var(--muted)]">
            ALL PROJECTS
          </span>
        </div>

        {currentProjects.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {currentProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
              >
                <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[var(--background)]">
                  <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:24px_24px]" />

                  <Code2
                    size={64}
                    strokeWidth={1}
                    className="relative text-[var(--accent-secondary)] transition duration-500 group-hover:scale-110"
                  />

                  <span className="absolute left-4 top-4 font-mono text-xs text-[var(--muted)]">
                    PROJECT / {String(project.id).padStart(2, "0")}
                  </span>

                  {project.featured && (
                    <span className="absolute right-4 top-4 rounded-full bg-[var(--accent)] px-3 py-1 font-mono text-[10px] font-bold text-black">
                      FEATURED
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-[var(--foreground)]">
                    {project.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-[var(--border)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex gap-3 border-t border-[var(--border)] pt-5">
                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-3 py-2.5 text-sm font-semibold text-black transition hover:opacity-80"
                      >
                        Live Demo
                        <ExternalLink size={15} />
                      </a>
                    ) : (
                      <span className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-[var(--accent)]/30 px-3 py-2.5 text-sm font-semibold text-[var(--muted)]">
                        Live Demo
                        <ExternalLink size={15} />
                      </span>
                    )}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2.5 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)]"
                      >
                        GitHub
                        <Code2 size={15} />
                      </a>
                    ) : (
                      <span className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2.5 text-sm font-semibold text-[var(--muted)]">
                        GitHub
                        <Code2 size={15} />
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[var(--border)] py-16 text-center">
            <p className="text-lg font-semibold text-[var(--foreground)]">
              No projects found.
            </p>

            <p className="mt-2 text-sm text-[var(--muted)]">
              Try another search keyword.
            </p>

            <button
              onClick={() => handleSearch("")}
              className="mt-5 text-sm font-semibold text-[var(--accent)]"
            >
              Clear search
            </button>
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-2">
            <button
              onClick={() => changePage(currentPage - 1)}
              disabled={currentPage === 1}
              className="rounded-lg border border-[var(--border)] p-2 text-[var(--foreground)] transition hover:border-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Previous page"
            >
              <ChevronLeft size={18} />
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => changePage(page)}
                  className={`h-10 min-w-10 rounded-lg border px-3 text-sm font-semibold transition ${
                    currentPage === page
                      ? "border-[var(--accent)] bg-[var(--accent)] text-black"
                      : "border-[var(--border)] text-[var(--foreground)] hover:border-[var(--accent)]"
                  }`}
                >
                  {page}
                </button>
              ),
            )}

            <button
              onClick={() => changePage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="rounded-lg border border-[var(--border)] p-2 text-[var(--foreground)] transition hover:border-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Next page"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
