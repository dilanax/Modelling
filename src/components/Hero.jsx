import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, GraduationCap } from "lucide-react";
import { heroImage, modelProfile } from "../data/modelData";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] pt-24 transition-colors duration-300"
    >
      {/* Subtle Ambient Warm Glow */}
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full blur-[140px]"
        style={{ backgroundColor: "var(--glow-accent)" }}
      />

      {/* Main Split Editorial Layout */}
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-6 py-10 md:grid-cols-12 md:gap-12 md:px-10 md:py-14">
        {/* Left Typography Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 z-10 flex flex-col justify-center md:order-1 md:col-span-7"
        >
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <div className="inline-flex w-fit items-center gap-2.5 rounded-sm border border-[var(--border-accent)] bg-[var(--bg-surface)] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              <span className="text-xs font-semibold tracking-wider text-[var(--accent)] uppercase sm:text-sm">
                Digital Portfolio &amp; Comp Card
              </span>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-4 py-2">
              <GraduationCap className="h-4 w-4 text-[var(--accent)]" />
              <span className="text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase sm:text-sm">
                {modelProfile.education.badge}
              </span>
            </div>
          </div>

          <h1 className="font-[family-name:var(--font-display)] text-5xl leading-[0.95] font-extrabold tracking-tight text-[var(--text-primary)] uppercase sm:text-7xl lg:text-[5.5rem]">
            DILAN
            <br />
            <span className="text-[var(--accent)]">AVISHKA</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-[var(--text-muted)] sm:text-xl">
            {modelProfile.tagline}
          </p>

          <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--text-muted)]/90">
            Balancing runway, editorial, and commercial campaigns alongside 3rd-year
            undergraduate studies at{" "}
            <span className="font-semibold text-[var(--text-primary)]">
              {modelProfile.education.institution}
            </span>
            .
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2.5 rounded-sm bg-[var(--accent)] px-8 py-4 text-sm font-bold tracking-wider text-[var(--accent-contrast)] uppercase transition-all duration-300 hover:bg-[var(--accent-hover)]"
            >
              <span>View Portfolio</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-sm border border-[var(--border-accent)] bg-[var(--bg-surface)] px-8 py-4 text-sm font-bold tracking-wider text-[var(--text-primary)] uppercase transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Book Now
            </a>
          </div>
        </motion.div>

        {/* Right Vibrant Portrait Showcase Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 md:order-2 md:col-span-5"
        >
          <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-[var(--border-accent)] bg-[var(--bg-surface)] shadow-2xl shadow-black/40">
            <img
              src={heroImage.src}
              alt={heroImage.alt}
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between border-t border-white/20 pt-3 text-sm font-semibold tracking-wider text-[#F5F0E6] uppercase">
              <span>Colombo · Malabe</span>
              <span className="text-[var(--accent)]">2026 Edition</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Quick-View Stats Strip */}
      <div className="border-t border-[var(--border-accent)] bg-[var(--bg-surface)]/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center md:px-10">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-base font-semibold tracking-wide text-[var(--text-primary)] sm:text-lg">
            <span>
              <strong className="text-[var(--accent)]">6&apos;2&quot;</strong>
            </span>
            <span className="text-[var(--text-muted)]/40">|</span>
            <span>
              <strong className="text-[var(--accent)]">38&quot;</strong> Chest
            </span>
            <span className="text-[var(--text-muted)]/40">|</span>
            <span>
              <strong className="text-[var(--accent)]">34&quot;-36&quot;</strong> Waist
            </span>
            <span className="text-[var(--text-muted)]/40">|</span>
            <span>
              <strong className="text-[var(--accent)]">18.5&quot;</strong> Shoulders
            </span>
          </div>

          <a
            href="#measurements"
            className="group inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-[var(--accent)] uppercase transition-colors hover:text-[var(--text-primary)]"
          >
            <span>Comp Card</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-4 w-4" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
