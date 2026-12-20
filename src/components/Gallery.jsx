import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Expand } from "lucide-react";
import { galleryImages, portfolioCategories } from "../data/modelData";

const aspectClasses = {
  "3/4": "aspect-[3/4]",
  "4/5": "aspect-[4/5]",
  "16/9": "aspect-video",
};

export default function Gallery({ onSelectImage }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages = useMemo(() => {
    if (activeCategory === "All") return galleryImages;
    return galleryImages.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="portfolio"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-24 transition-colors duration-300 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Header & Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mb-14 flex flex-col justify-between gap-8 border-b border-[var(--border-subtle)] pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-2 text-sm font-semibold tracking-widest text-[var(--accent)] uppercase">
              Selected Editorial &amp; Commercial Works
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[var(--text-primary)] uppercase sm:text-5xl">
              Portfolio Lookbook
            </h2>
          </div>

          {/* Filter Tabs with Champagne Gold Active Indicator */}
          <div
            className="flex flex-wrap items-center gap-3"
            role="tablist"
            aria-label="Portfolio categories"
          >
            {portfolioCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-sm px-4 py-2 text-sm font-semibold tracking-wider uppercase transition-colors duration-300 ${
                    isActive
                      ? "text-[var(--accent-contrast)]"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="gallery-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-sm bg-[var(--accent)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Responsive Masonry Grid */}
        <motion.div
          layout
          className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((item, index) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative break-inside-avoid overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-all duration-500 hover:border-[var(--border-accent)] hover:shadow-xl"
              >
                <button
                  type="button"
                  onClick={() => onSelectImage(item, filteredImages)}
                  className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  aria-label={`Open ${item.title} in full-screen viewer`}
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      aspectClasses[item.aspectRatio] || "aspect-[3/4]"
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/90 via-black/30 to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="flex justify-end">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--border-accent)] bg-black/80 text-[var(--accent)] backdrop-blur-sm">
                          <Expand className="h-4 w-4" />
                        </span>
                      </div>

                      <div>
                        <span className="inline-block rounded-sm bg-[var(--accent)] px-2.5 py-1 text-xs font-bold tracking-wider text-[var(--accent-contrast)] uppercase">
                          {item.category}
                        </span>
                        <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#F5F0E6]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#F5F0E6]/85">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
