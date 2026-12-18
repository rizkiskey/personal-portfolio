import {
  ArrowUpRight,
  Code2,
  BrainCircuit,
  Rocket,
  Lightbulb,
} from "lucide-react";

const highlights = [
  {
    number: "01",
    title: "Full-Stack Development",
    description:
      "Building complete web applications from intuitive interfaces to reliable backend systems.",
    icon: Code2,
  },
  {
    number: "02",
    title: "AI Integration",
    description:
      "Exploring intelligent applications using LLMs, automation, and modern AI technologies.",
    icon: BrainCircuit,
  },
  {
    number: "03",
    title: "Creative Problem Solving",
    description:
      "Turning complex challenges and ideas into practical digital experiences.",
    icon: Lightbulb,
  },
];

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-[var(--border)] px-6 py-28 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--accent-secondary)]">
              01 / Get to know me
            </span>

            <h2 className="mt-5 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Beyond the
              <br />
              <span className="text-[var(--accent-secondary)]">Code.</span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-[var(--muted)]">
            A little introduction about the person behind the code, ideas, and
            digital experiences.
          </p>
        </div>

        {/* About Content */}
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Personal Story */}
          <div className="relative rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-10">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />

              <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
                My Story
              </span>
            </div>

            <h3 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              I turn ideas into
              <span className="text-[var(--accent)]"> meaningful</span>
              digital experiences.
            </h3>

            <div className="mt-8 space-y-5 text-sm leading-8 text-[var(--muted)] sm:text-base">
              <p>
                Hi, I'm{" "}
                <strong className="text-[var(--foreground)]">
                  Mochamad Rizki
                </strong>
                , a Full-Stack Developer passionate about building modern web
                applications and AI-powered solutions.
              </p>

              <p>
                I enjoy working across the entire development process, from
                crafting intuitive user interfaces to building robust backend
                systems. I'm also interested in exploring Artificial
                Intelligence and integrating AI capabilities into applications
                to create smarter and more efficient experiences.
              </p>

              <p>
                I love turning ideas into real-world products, solving complex
                problems, and continuously learning new technologies to push my
                skills further.
              </p>

              <p>
                For me, great software isn't just about how it works, but also
                about the value it brings to people.
              </p>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-[var(--border)] pt-6">
              <span className="font-mono text-xs text-[var(--muted)]">
                ALWAYS LEARNING. ALWAYS BUILDING.
              </span>

              <Rocket size={22} className="text-[var(--accent)]" />
            </div>
          </div>

          {/* Highlights */}
          <div className="flex flex-col gap-4">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="group rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-secondary)] sm:p-8"
                >
                  <div className="flex items-start justify-between">
                    <div className="rounded-2xl bg-[var(--background)] p-3">
                      <Icon
                        size={24}
                        className="text-[var(--accent-secondary)]"
                      />
                    </div>

                    <span className="font-mono text-xs text-[var(--muted)]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-semibold">{item.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>

                  <div className="mt-5 flex justify-end">
                    <ArrowUpRight
                      size={20}
                      className="text-[var(--muted)] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--accent)]"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
