import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeSwitcher from "./ThemeSwitcher";

const navLinks = [
  { label: "PORTFOLIO", href: "#portfolio" },
  { label: "STATS & COMP CARD", href: "#measurements" },
  { label: "REELS", href: "#reel" },
  { label: "ABOUT", href: "#about" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/85 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        {/* Left: Bold Brand Wordmark */}
        <a
          href="#hero"
          className="font-[family-name:var(--font-display)] text-xl font-bold tracking-[0.14em] text-[var(--text-primary)] uppercase transition-colors hover:text-[var(--accent)] md:text-2xl"
        >
          DILAN AVISHKA
        </a>

        {/* Center: Bold Navigation Links */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold tracking-wider text-[var(--text-muted)] uppercase transition-colors duration-300 hover:text-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Theme Switcher, CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ThemeSwitcher />
          </div>

          <a
            href="#contact"
            className="hidden rounded-sm bg-[var(--accent)] px-5 py-2.5 text-sm font-bold tracking-wider text-[var(--accent-contrast)] uppercase transition-all duration-300 hover:bg-[var(--accent-hover)] sm:inline-flex"
          >
            BOOK ME
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--border-accent)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] lg:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/95 backdrop-blur-lg lg:hidden"
          >
            <nav className="flex flex-col space-y-5 px-6 py-7" aria-label="Mobile">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4 sm:hidden">
                <span className="text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  Color Theme
                </span>
                <ThemeSwitcher />
              </div>

              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-semibold tracking-wider text-[var(--text-primary)] uppercase transition-colors hover:text-[var(--accent)]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-fit rounded-sm bg-[var(--accent)] px-6 py-3 text-sm font-bold tracking-wider text-[var(--accent-contrast)] uppercase"
              >
                BOOK ME
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
