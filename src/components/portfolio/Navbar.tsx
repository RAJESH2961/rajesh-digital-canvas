import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Command, Download, Menu, X } from "lucide-react";
import { navItems, site } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/ThemeToggle";
import { openCommandPalette } from "@/lib/command";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const offset = window.scrollY + window.innerHeight * 0.35;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.offsetTop <= offset) {
          setActiveId(navItems[i].id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className={cn(
          "liquid-pill pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 transition-all duration-300",
          scrolled ? "shadow-2xl" : "",
        )}
      >
        {/* Monogram & Brand */}
        <a
          href="#home"
          className="group inline-flex shrink-0 items-center gap-2 rounded-full pl-1 pr-2 py-0.5 transition-colors"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 font-display text-xs font-bold text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
            {site.initials}
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-foreground sm:inline">
            {site.shortName}
          </span>
        </a>

        {/* Desktop Floating Pill Links */}
        <div className="hidden items-center gap-0.5 md:flex">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="tahoe-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-black/[0.07] dark:bg-white/[0.12]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Utility Actions */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={openCommandPalette}
            className="hidden h-8 items-center gap-1 rounded-full border border-black/10 bg-black/[0.04] px-2.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground dark:border-white/15 dark:bg-white/[0.06] sm:inline-flex"
            aria-label="Open command palette"
            title="Command Palette (⌘K)"
          >
            <Command className="h-3 w-3" />
            <span>K</span>
          </button>

          <ThemeToggle />

          <a
            href={site.resumeUrl}
            download={site.resumeFileName}
            className="hidden h-8 items-center gap-1.5 rounded-full bg-foreground px-3.5 text-xs font-medium text-background transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Résumé</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-black/[0.04] text-foreground dark:border-white/15 dark:bg-white/[0.06] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Liquid Glass Menu */}
      {mobileOpen && (
        <div className="liquid-glass pointer-events-auto mx-auto mt-2 max-w-6xl p-4 md:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  activeId === item.id
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:bg-black/[0.04] hover:text-foreground dark:hover:bg-white/[0.06]",
                )}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-black/10 pt-3 dark:border-white/10">
            <a
              href={site.resumeUrl}
              download={site.resumeFileName}
              onClick={() => setMobileOpen(false)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-foreground py-2.5 text-xs font-semibold text-background"
            >
              <Download className="h-3.5 w-3.5" />
              Download Résumé
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
