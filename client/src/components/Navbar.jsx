import { useState } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight, Download } from "lucide-react";

import { useTheme } from "../context/ThemeContext";

const navigationLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--background)]/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        {/* Brand */}
        <a
          href="#home"
          onClick={closeMenu}
          className="text-2xl font-bold tracking-tighter"
        >
          RIZKI<span className="text-[var(--accent-secondary)]">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center gap-3">
          {/* Theme Switcher */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="rounded-full border border-[var(--border)] p-2.5 transition-colors hover:border-[var(--accent)]"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Download CV */}
          <a
            href="/files/mochamad-rizki-cv.pdf"
            download="Mochamad-Rizki-CV.pdf"
            className="hidden items-center gap-2 rounded-full border border-[var(--border)] px-4 py-3 text-sm font-semibold transition-colors hover:border-[var(--accent)] sm:flex"
          >
            <Download size={16} />
            Download CV
          </a>

          {/* Contact Button */}
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#171717] transition-transform hover:-translate-y-1 sm:flex"
          >
            Let's Talk
            <ArrowUpRight size={16} />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            className="rounded-full border border-[var(--border)] p-2.5 md:hidden"
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--background)] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {navigationLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
              >
                {link.label}
              </a>
            ))}

            {/* Mobile Download CV */}
            <a
              href="/files/mochamad-rizki-cv.pdf"
              download="Mochamad-Rizki-CV.pdf"
              onClick={closeMenu}
              className="flex items-center gap-2 text-sm font-semibold text-[var(--accent-secondary)]"
            >
              <Download size={16} />
              Download CV
            </a>

            {/* Mobile Contact */}
            <a
              href="#contact"
              onClick={closeMenu}
              className="flex items-center gap-2 text-sm font-semibold text-[var(--accent-secondary)]"
            >
              Let's Talk
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
