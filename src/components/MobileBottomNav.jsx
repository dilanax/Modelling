import { Home, Images, Film, UserCheck, MessageCircle } from "lucide-react";

const mobileNavItems = [
  { label: "Home", href: "#hero", icon: Home },
  { label: "Portfolio", href: "#portfolio", icon: Images },
  { label: "Reels", href: "#reel", icon: Film },
  { label: "Comp Card", href: "#measurements", icon: UserCheck },
  { label: "Book", href: "#contact", icon: MessageCircle },
];

export default function MobileBottomNav() {
  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="no-print fixed right-0 bottom-0 left-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/95 backdrop-blur-xl transition-colors duration-300 lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 items-center px-2 py-2">
        {mobileNavItems.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.href}
              href={item.href}
              className="group flex flex-col items-center justify-center gap-1 rounded-sm py-1 text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] focus:text-[var(--accent)]"
            >
              <Icon className="h-5 w-5 transition-transform duration-200 group-hover:scale-110 group-hover:text-[var(--accent)]" />
              <span className="text-[11px] font-semibold tracking-wide">
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
