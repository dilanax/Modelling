import { Phone, MessageCircle, Instagram, Mail, MapPin } from "lucide-react";
import { modelProfile } from "../data/modelData";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { contact, fullName, currentCity } = modelProfile;
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappMessage
  )}`;

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border-accent)] bg-[var(--bg-surface)] pt-20 pb-28 transition-colors duration-300 sm:pb-10">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Multi-column Structured Footer */}
        <div className="grid grid-cols-1 gap-12 border-b border-[var(--border-subtle)] pb-14 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-[0.12em] text-[var(--text-primary)] uppercase">
              DILAN AVISHKA
            </h3>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-[var(--text-muted)]">
              Fashion &amp; Commercial Model representing contemporary Sri Lankan
              editorial presence for runway, campaigns, and international lookbooks.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
              <MapPin className="h-4 w-4" />
              <span>{currentCity}</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <p className="mb-4 text-sm font-bold tracking-wider text-[var(--accent)] uppercase">
              Navigation
            </p>
            <ul className="space-y-3 text-base font-medium text-[var(--text-primary)]/85">
              <li>
                <a href="#hero" className="transition-colors hover:text-[var(--accent)]">
                  Home
                </a>
              </li>
              <li>
                <a href="#portfolio" className="transition-colors hover:text-[var(--accent)]">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#measurements" className="transition-colors hover:text-[var(--accent)]">
                  Stats &amp; Comp Card
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[var(--accent)]">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[var(--accent)]">
                  Contact &amp; Booking
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Social */}
          <div className="md:col-span-4">
            <p className="mb-4 text-sm font-bold tracking-wider text-[var(--accent)] uppercase">
              Direct Contact
            </p>
            <ul className="space-y-3 text-base font-medium text-[var(--text-primary)]/85">
              <li>
                <a
                  href={`tel:${contact.phoneRaw}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[var(--accent)]"
                >
                  <Phone className="h-4 w-4 text-[var(--accent)]" />
                  <span>{contact.phoneInternational}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[var(--accent)]"
                >
                  <MessageCircle className="h-4 w-4 text-[var(--accent)]" />
                  <span>WhatsApp: {contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[var(--accent)]"
                >
                  <Mail className="h-4 w-4 text-[var(--accent)]" />
                  <span>{contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[var(--accent)]"
                >
                  <Instagram className="h-4 w-4 text-[var(--accent)]" />
                  <span>{contact.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized Background Display Typography */}
        <div className="pointer-events-none select-none py-8 text-center">
          <p className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-[0.08em] text-[var(--text-primary)]/[0.06] uppercase sm:text-6xl md:text-7xl lg:text-8xl">
            DILAN AVISHKA
          </p>
        </div>

        {/* Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-sm font-medium text-[var(--text-muted)] sm:flex-row">
          <p>
            &copy; {currentYear} {fullName}. All Rights Reserved.
          </p>
          <p className="text-[var(--accent)]">Fashion &amp; Commercial Portfolio</p>
        </div>
      </div>
    </footer>
  );
}
