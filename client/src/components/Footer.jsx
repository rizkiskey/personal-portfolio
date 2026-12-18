import { ArrowUp, Code2, BriefcaseBusiness, Heart } from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  const navigation = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/rizkiskey",
      icon: Code2,
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/in/rizkiskey",
      icon: BriefcaseBusiness,
    },
  ];

  return (
    <footer className="border-t border-[var(--border)] px-6 py-10 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              className="text-xl font-bold tracking-tight text-[var(--foreground)]"
            >
              rizki<span className="text-[var(--accent)]">.</span>
            </a>

            <p className="mt-2 text-sm text-[var(--muted)]">
              Full-Stack Developer & AI
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-[var(--muted)] transition hover:text-[var(--accent)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="rounded-lg border border-[var(--border)] p-3 text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Icon size={18} />
                </a>
              );
            })}

            <a
              href="#home"
              aria-label="Back to top"
              className="rounded-lg bg-[var(--accent)] p-3 text-black transition hover:opacity-80"
            >
              <ArrowUp size={18} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center">
          <p>© {currentYear} Mochamad Rizki. All rights reserved.</p>

          <p className="flex items-center gap-1.5">
            Built with
            <Heart
              size={13}
              className="fill-[var(--accent)] text-[var(--accent)]"
            />
            and React
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
