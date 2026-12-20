import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Instagram, Mail, ArrowUpRight, Sparkles } from "lucide-react";
import { modelProfile } from "../data/modelData";

export default function Contact() {
  const { contact, currentCity, homeCity, availability } = modelProfile;
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappMessage
  )}`;

  return (
    <section id="contact" className="bg-[var(--bg-primary)] py-24 transition-colors duration-300 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Booking Pitch */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            {/* Availability Badge */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-sm border border-[var(--border-accent)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-semibold text-[var(--accent)]">
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>{availability}</span>
            </div>

            <h2 className="font-[family-name:var(--font-display)] text-4xl leading-tight font-bold text-[var(--text-primary)] uppercase sm:text-6xl">
              Direct Agency &amp;
              <br />
              <span className="text-[var(--accent)]">Booking Inquiries</span>
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--text-muted)]">
              Available for runway, editorial campaigns, commercial lookbooks, and
              e-commerce productions. Reach out directly via phone or WhatsApp for
              immediate availability and casting bookings.
            </p>

            {/* Primary One-Click Actions */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={`tel:${contact.phoneRaw}`}
                className="inline-flex items-center justify-center gap-3 rounded-sm bg-[var(--accent)] px-8 py-4 text-sm font-bold tracking-wider text-[var(--accent-contrast)] uppercase transition-all duration-300 hover:bg-[var(--accent-hover)]"
              >
                <Phone className="h-5 w-5" />
                <span>Call {contact.phoneDisplay}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-sm border border-[var(--border-accent)] bg-[var(--bg-surface)] px-8 py-4 text-sm font-bold tracking-wider text-[var(--text-primary)] uppercase transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <MessageCircle className="h-5 w-5 text-[var(--accent)]" />
                <span>WhatsApp Direct Chat</span>
              </a>
            </div>
          </motion.div>

          {/* Right Location & Direct Channels Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="flex flex-col justify-between rounded-sm border border-[var(--border-accent)] bg-[var(--bg-surface)] p-8 lg:col-span-5"
          >
            <div className="space-y-6">
              <div className="border-b border-[var(--border-subtle)] pb-6">
                <div className="flex items-center gap-2 text-sm font-semibold tracking-wider text-[var(--accent)] uppercase">
                  <MapPin className="h-4 w-4" />
                  <span>Location &amp; Base</span>
                </div>
                <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)]">
                  {currentCity}
                </p>
                <p className="mt-1 text-base text-[var(--text-muted)]">
                  Home City: {homeCity}
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-sm font-semibold tracking-wider text-[var(--accent)] uppercase">
                  Direct Channels
                </p>

                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5 text-base font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                >
                  <span className="inline-flex min-w-0 items-center gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-[var(--accent)]" />
                    <span className="truncate">{contact.email}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                </a>

                <a
                  href={contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5 text-base font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                >
                  <span className="inline-flex items-center gap-3">
                    <Instagram className="h-5 w-5 text-[var(--accent)]" />
                    <span>{contact.instagramHandle}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                </a>
              </div>
            </div>

            <div className="mt-8 pt-4 text-sm font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              International: <span className="text-[var(--text-primary)]">{contact.phoneInternational}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
