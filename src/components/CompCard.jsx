import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, Printer, GraduationCap } from "lucide-react";
import { compCardImage, modelProfile } from "../data/modelData";

export default function CompCard() {
  const [copied, setCopied] = useState(false);

  const handleCopyStats = async () => {
    const statsText = [
      `MODEL COMP CARD — ${modelProfile.fullName.toUpperCase()}`,
      `Age: ${modelProfile.age} (DOB: ${modelProfile.dob})`,
      `Height: 6'2" (188 cm)`,
      `Chest: 38"`,
      `Waist: 34" – 36"`,
      `Shoulders: 18.5"`,
      `Home City: ${modelProfile.homeCity}`,
      `Current City: ${modelProfile.currentCity}`,
      `Education: ${modelProfile.education.year} — ${modelProfile.education.institution}`,
      `Phone / WhatsApp: ${modelProfile.contact.phoneInternational}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(statsText);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = statsText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2600);
  };

  return (
    <section
      id="measurements"
      className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-24 transition-colors duration-300 md:py-32"
    >
      {/* Confirmation Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="no-print fixed right-6 bottom-20 z-50 flex items-center gap-3 rounded-sm border border-[var(--accent)] bg-[var(--bg-surface)] px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] shadow-2xl"
          >
            <Check className="h-4 w-4 text-[var(--accent)]" />
            <span>Casting stats copied to clipboard!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mb-14 flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-2 text-sm font-semibold tracking-widest text-[var(--accent)] uppercase">
              International Agency Spec Sheet
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[var(--text-primary)] uppercase sm:text-5xl">
              Stats &amp; Comp Card
            </h2>
          </div>

          <div className="no-print flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyStats}
              className="inline-flex items-center gap-2.5 rounded-sm bg-[var(--accent)] px-6 py-3.5 text-sm font-bold tracking-wider text-[var(--accent-contrast)] uppercase transition-all duration-300 hover:bg-[var(--accent-hover)]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Stats Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Stats for Casting</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2.5 rounded-sm border border-[var(--border-accent)] bg-[var(--bg-surface)] px-6 py-3.5 text-sm font-bold tracking-wider text-[var(--text-primary)] uppercase transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Printer className="h-4 w-4" />
              <span>Print Comp Card</span>
            </button>
          </div>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Comp Card Portrait + About & SLIIT Academic Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-sm border border-[var(--border-accent)] bg-[var(--bg-surface)] p-2">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-sm">
                <img
                  src={compCardImage.src}
                  alt={compCardImage.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>

            <div
              id="about"
              className="mt-8 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
            >
              <p className="mb-2 text-sm font-semibold tracking-wider text-[var(--accent)] uppercase">
                About &amp; Editorial Profile
              </p>
              <p className="text-base leading-relaxed text-[var(--text-primary)]/90">
                {modelProfile.bio}
              </p>

              {/* Highlighted SLIIT 3rd Year Undergraduate Card */}
              <div className="mt-5 flex items-start gap-3.5 rounded-sm border border-[var(--border-accent)] bg-[var(--bg-elevated)]/70 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[var(--accent)] text-[var(--accent-contrast)]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-[var(--accent)] uppercase">
                    Academic Background
                  </p>
                  <p className="mt-0.5 text-base font-bold text-[var(--text-primary)]">
                    {modelProfile.education.year} — {modelProfile.education.institution}
                  </p>
                  <p className="text-sm text-[var(--text-muted)]">
                    {modelProfile.education.fullInstitution}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Large Typography Stat Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="flex flex-col justify-between gap-6 lg:col-span-7"
          >
            {/* Primary 4 Measurements */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2">
              {modelProfile.measurements.map((item) => (
                <div
                  key={item.label}
                  className="rounded-sm border border-[var(--border-accent)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--accent)]"
                >
                  <p className="text-sm font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    {item.label}
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-display)] text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
                    {item.value}
                  </p>
                  <p className="mt-1 text-base font-medium text-[var(--accent)]">
                    {item.subValue}
                  </p>
                </div>
              ))}
            </div>

            {/* Personal Details Stat Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {modelProfile.compCardSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className={`rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 ${
                    spec.label === "Full Name" || spec.label === "Education"
                      ? "sm:col-span-2"
                      : ""
                  }`}
                >
                  <p className="text-sm font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    {spec.label}
                  </p>
                  <p className="mt-1.5 text-lg font-semibold text-[var(--text-primary)]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Direct Agency Line */}
            <div className="flex flex-col justify-between gap-3 rounded-sm border border-[var(--border-accent)] bg-[var(--bg-surface)] p-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold tracking-wider text-[var(--accent)] uppercase">
                  Direct Phone / WhatsApp
                </p>
                <p className="mt-1 text-lg font-bold text-[var(--text-primary)]">
                  {modelProfile.contact.phoneInternational}
                </p>
              </div>
              <span className="text-sm font-medium text-[var(--text-muted)]">
                Malabe / Colombo · Sri Lanka
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
