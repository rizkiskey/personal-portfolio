import {
  Code2,
  Braces,
  FileCode2,
  Palette,
  Globe,
  Server,
  Terminal,
  Database,
  Cloud,
  BrainCircuit,
  Bot,
  Workflow,
  GitBranch,
  Container,
  Send,
  Monitor,
  Layers,
  Cpu,
} from "lucide-react";

const techCategories = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Crafting intuitive and responsive user interfaces.",
    technologies: [
      { name: "HTML5", icon: Globe },
      { name: "CSS3", icon: Palette },
      { name: "JavaScript", icon: Braces },
      { name: "TypeScript", icon: FileCode2 },
      { name: "React", icon: Code2 },
      { name: "Next.js", icon: Layers },
      { name: "Tailwind CSS", icon: Palette },
    ],
  },
  {
    number: "02",
    title: "Backend Development",
    description: "Building robust server-side applications and APIs.",
    technologies: [
      { name: "Node.js", icon: Server },
      { name: "Express.js", icon: Terminal },
      { name: "PHP", icon: Code2 },
      { name: "Laravel", icon: Layers },
      { name: "Java / Spring Boot", icon: Cpu },
      { name: "Golang", icon: Code2 },
      { name: "Python", icon: Terminal },
      { name: "REST API", icon: Globe },
    ],
  },
  {
    number: "03",
    title: "Database & Storage",
    description: "Managing data, storage, and application infrastructure.",
    technologies: [
      { name: "MySQL", icon: Database },
      { name: "PostgreSQL", icon: Database },
      { name: "MongoDB", icon: Database },
      { name: "Supabase", icon: Cloud },
      { name: "Firebase", icon: Cloud },
    ],
  },
  {
    number: "04",
    title: "AI & Machine Learning",
    description: "Exploring intelligent systems and AI-powered solutions.",
    technologies: [
      { name: "OpenAI API", icon: Bot },
      { name: "LLM Integration", icon: BrainCircuit },
      { name: "Prompt Engineering", icon: Workflow },
      { name: "LangChain", icon: Layers },
      { name: "AI Automation", icon: Workflow },
      { name: "RAG", icon: BrainCircuit },
    ],
  },
  {
    number: "05",
    title: "Tools & DevOps",
    description: "Streamlining development and deployment workflows.",
    technologies: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: GitBranch },
      { name: "Docker", icon: Container },
      { name: "Postman", icon: Send },
      { name: "VS Code", icon: Code2 },
      { name: "Vercel", icon: Cloud },
      { name: "Figma", icon: Monitor },
    ],
  },
];

function TechStack() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-[var(--border)] px-6 py-28 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--accent-secondary)]">
              02 / Technologies & Tools
            </span>

            <h2 className="mt-5 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              My Tech
              <br />
              <span className="text-[var(--accent)]">Arsenal.</span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-[var(--muted)]">
            Technologies and tools I explore to transform ideas into reliable
            and meaningful digital products.
          </p>
        </div>

        {/* Technology Categories */}
        <div className="grid gap-5 md:grid-cols-2">
          {techCategories.map((category) => (
            <article
              key={category.number}
              className="group rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-secondary)] sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest text-[var(--accent-secondary)]">
                  CATEGORY / {category.number}
                </span>

                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              </div>

              <h3 className="mt-6 text-xl font-bold sm:text-2xl">
                {category.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                {category.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {category.technologies.map((tech) => {
                  const Icon = tech.icon;

                  return (
                    <div
                      key={tech.name}
                      title={tech.name}
                      className="group/tech inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#171717]"
                    >
                      <Icon
                        size={18}
                        className="shrink-0 transition-transform group-hover/tech:scale-110"
                      />

                      <span className="text-xs font-medium">{tech.name}</span>
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>

        {/* Closing Statement */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-3xl border border-dashed border-[var(--border)] p-8 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-secondary)]">
              Always evolving
            </p>

            <h3 className="mt-2 text-xl font-semibold">
              Learning never stops.
            </h3>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[var(--muted)]">
            Exploring new technologies, improving existing skills, and staying
            curious about what's next.
          </p>
        </div>
      </div>
    </section>
  );
}

export default TechStack;
