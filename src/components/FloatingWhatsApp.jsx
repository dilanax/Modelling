import { motion, useScroll, useTransform } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "94705390664";
const PREFILLED_MESSAGE =
  "Hi Dilan Nawishka, I saw your modeling portfolio and would like to discuss a booking.";

export default function FloatingWhatsApp() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    PREFILLED_MESSAGE
  )}`;

  // Subtle scroll-linked rotation boost layered around the continuous spin
  const { scrollYProgress } = useScroll();
  const scrollRotation = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <div className="no-print fixed right-4 bottom-20 z-50 flex items-center lg:right-6 lg:bottom-6">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Dilan Nawishka (+94 70 539 0664)"
        className="group relative flex h-20 w-20 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] sm:h-24 sm:w-24"
      >
        {/* Solid Backdrop Disc Behind Ring for High Readability Over Any Content */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-1 rounded-full bg-[var(--bg-primary)]/90 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md"
        />

        {/* Clear Tooltip on Hover / Focus */}
        <span
          role="tooltip"
          className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-sm border border-[var(--accent)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase opacity-0 shadow-2xl transition-all duration-200 translate-x-1.5 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
        >
          Chat on WhatsApp
        </span>

        {/* Scroll-Synced Wrapper + Continuous 360° Rotating Circular Ring & Curved Text */}
        <motion.div
          style={{ rotate: scrollRotation }}
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <motion.svg
            viewBox="0 0 120 120"
            className="h-full w-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          >
            <defs>
              <path
                id="whatsapp-circle-path"
                d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
              />
            </defs>

            {/* Crisp outer & inner circular borders */}
            <circle
              cx="60"
              cy="60"
              r="55"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <circle
              cx="60"
              cy="60"
              r="34"
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />

            {/* Clear Curved Rotating Text */}
            <text
              fill="var(--text-primary)"
              fontSize="8.6"
              fontWeight="700"
              letterSpacing="2.55"
            >
              <textPath href="#whatsapp-circle-path" startOffset="2%">
                • WHATSAPP • BOOKING • CHAT
              </textPath>
            </text>
          </motion.svg>
        </motion.div>

        {/* Center High-Contrast WhatsApp Action Button */}
        <span className="relative flex h-13 w-13 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)] shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--accent-hover)]">
          <MessageCircle className="h-6 w-6 stroke-[2.25]" />
        </span>
      </a>
    </div>
  );
}
