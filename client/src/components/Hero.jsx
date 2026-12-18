import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
  Download,
  Sparkles,
} from "lucide-react";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/rizkiskey",
    icon: Code2,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/rizkiskey",
    icon: BriefcaseBusiness,
  },
];

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-32 lg:px-10"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -right-40 top-20 h-[500px] w-[500px] rounded-full opacity-20 blur-[130px]"
          style={{ background: "var(--accent-secondary)" }}
        />

        <div
          className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full opacity-10 blur-[120px]"
          style={{ background: "var(--accent)" }}
        />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `
              linear-gradient(var(--foreground) 1px, transparent 1px),
              linear-gradient(90deg, var(--foreground) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="relative z-10">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
            </span>

            <span className="font-mono text-xs tracking-wide text-[var(--muted)]">
              OPEN TO OPPORTUNITIES
            </span>
          </div>

          <p className="mb-4 font-mono text-sm uppercase tracking-[0.25em] text-[var(--accent-secondary)]">
            Hello, I'm Mochamad Rizki
          </p>

          <h1 className="max-w-4xl text-6xl font-bold leading-[0.95] tracking-[-0.07em] sm:text-7xl md:text-8xl lg:text-[100px]">
            Building
            <br />
            <span className="relative inline-block">
              Digital
              <span className="absolute -right-5 top-0 text-[var(--accent)] sm:-right-8">
                *
              </span>
            </span>
            <br />
            <span className="text-[var(--accent-secondary)]">Experiences.</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-[var(--muted)] sm:text-lg">
            Full-Stack Developer & AI enthusiast passionate about transforming
            ideas into modern web applications and intelligent digital
            solutions.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-full bg-[var(--accent)] px-7 py-4 text-sm font-bold text-[#171717] transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              Explore My Work
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="/files/mochamad-rizki-cv.pdf"
              download="Mochamad-Rizki-CV.pdf"
              className="inline-flex items-center gap-3 rounded-full border border-[var(--border)] px-7 py-4 text-sm font-semibold transition-all hover:border-[var(--accent-secondary)] hover:-translate-y-1"
            >
              <Download size={17} />
              Download CV
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
              Find me on
            </span>

            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent-secondary)]"
                >
                  <Icon size={17} />
                  {social.label}
                  <ArrowUpRight size={13} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="relative mx-auto hidden w-full max-w-md lg:block">
          <div className="relative aspect-square">
            <div className="absolute inset-5 rotate-6 rounded-[2rem] border border-[var(--border)]" />

            <div className="absolute inset-0 -rotate-3 overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-8 shadow-2xl transition-transform duration-500 hover:rotate-0">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest text-[var(--muted)]">
                  CREATIVE / DEVELOPER
                </span>
                <Sparkles size={20} className="text-[var(--accent)]" />
              </div>

              <div className="flex h-[75%] flex-col items-center justify-center">
                <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-[var(--border)]">
                  <div className="absolute inset-3 rounded-full border border-dashed border-[var(--accent-secondary)] opacity-70" />

                  <div className="flex h-36 w-36 items-center justify-center rounded-full bg-[var(--accent)] text-7xl font-bold tracking-tighter text-[#171717]">
                    R.
                  </div>

                  <div className="absolute -right-2 top-8 rounded-full bg-[var(--accent-secondary)] p-3 text-white">
                    <Sparkles size={20} />
                  </div>
                </div>

                <h2 className="mt-8 text-3xl font-bold tracking-tight">
                  Think. Build.
                  <span className="text-[var(--accent-secondary)]">
                    {" "}
                    Innovate.
                  </span>
                </h2>

                <p className="mt-3 text-center text-sm text-[var(--muted)]">
                  Code is my tool. Creativity is my mindset.
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border)] pt-5">
                <span className="font-mono text-xs text-[var(--muted)]">
                  INDONESIA / ID
                </span>

                <span className="font-mono text-xs font-bold text-[var(--accent)]">
                  AVAILABLE FOR WORK
                </span>
              </div>
            </div>

            <div className="absolute -right-8 top-16 flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-3 shadow-xl">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              <span className="font-mono text-xs">FULL-STACK</span>
            </div>

            <div className="absolute -bottom-5 -left-8 flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-3 shadow-xl">
              <Sparkles size={15} className="text-[var(--accent-secondary)]" />
              <span className="font-mono text-xs">AI INNOVATION</span>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[var(--muted)] transition-colors hover:text-[var(--accent)] md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
          Scroll to explore
        </span>
        <ArrowDown size={18} className="animate-bounce" />
      </a>

      <div className="absolute bottom-8 right-10 hidden items-center gap-2 font-mono text-xs text-[var(--muted)] lg:flex">
        <ArrowDownRight size={15} />
        PORTFOLIO / 2026
      </div>
    </section>
  );
}

export default Hero;
