import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function Lightbox({ items, currentIndex, onClose, onNavigate }) {
  const isOpen = currentIndex !== null && items.length > 0;
  const currentItem = isOpen ? items[currentIndex] : null;

  const handlePrev = useCallback(() => {
    if (!items.length) return;
    onNavigate((currentIndex - 1 + items.length) % items.length);
  }, [currentIndex, items.length, onNavigate]);

  const handleNext = useCallback(() => {
    if (!items.length) return;
    onNavigate((currentIndex + 1) % items.length);
  }, [currentIndex, items.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  return (
    <AnimatePresence>
      {isOpen && currentItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg-primary)]/95 p-4 backdrop-blur-xl sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between border-b border-[var(--border-accent)] pb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-4 text-sm font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              <span className="text-[var(--accent)]">
                {String(currentIndex + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
              <span className="hidden text-[var(--text-muted)]/40 sm:inline">|</span>
              <span className="hidden text-[var(--text-primary)] sm:inline">
                {currentItem.category}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--border-accent)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)]"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Center Image Viewer */}
          <div className="relative flex flex-1 items-center justify-center py-4 sm:px-16">
            {items.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-0 z-10 inline-flex h-12 w-12 items-center justify-center rounded-sm border border-[var(--border-accent)] bg-[var(--bg-surface)]/90 text-[var(--text-primary)] backdrop-blur-sm transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] sm:left-2"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-[70vh] max-w-4xl items-center justify-center overflow-hidden rounded-sm border border-[var(--border-accent)] bg-[var(--bg-surface)]"
              >
                <img
                  src={currentItem.src}
                  alt={currentItem.title}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </motion.div>
            </AnimatePresence>

            {items.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-0 z-10 inline-flex h-12 w-12 items-center justify-center rounded-sm border border-[var(--border-accent)] bg-[var(--bg-surface)]/90 text-[var(--text-primary)] backdrop-blur-sm transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] sm:right-2"
                aria-label="Next image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </div>

          {/* Bottom Caption Bar */}
          <div
            className="flex flex-col justify-between gap-2 border-t border-[var(--border-accent)] pt-4 sm:flex-row sm:items-end"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)]">
                {currentItem.title}
              </h3>
              <p className="mt-1 text-base text-[var(--text-muted)]">{currentItem.caption}</p>
            </div>
            <p className="text-sm font-semibold tracking-wider text-[var(--accent)] uppercase">
              {currentItem.location} · {currentItem.year}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
