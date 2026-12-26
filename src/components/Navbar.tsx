import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "../data/colemanData";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-3 sm:px-6 pt-3 pb-2 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-7xl mx-auto rounded-2xl transition-all duration-300 border ${
          scrolled || isOpen
            ? "bg-[#0F1E31]/95 backdrop-blur-xl border-[#C5A66A]/35 shadow-card py-2.5 px-4 sm:px-6"
            : "bg-[#14263D]/90 backdrop-blur-md border-white/15 shadow-soft py-3 px-4 sm:px-6"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3 shrink-0">
            <span className="w-9 h-9 rounded-lg border border-[#C5A66A]/60 bg-[#203E5C]/70 text-[#C5A66A] font-serif text-lg font-bold flex items-center justify-center">
              CF
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-lg sm:text-xl font-semibold text-white">
                Coleman Financial Services
              </span>
              <span className="text-[9px] uppercase tracking-[0.26em] text-[#C5A66A] font-bold mt-0.5">
                Memphis, TN
              </span>
            </span>
          </a>

          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#F8F7F3]/80 hover:text-[#C5A66A] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block shrink-0">
            <a
              href="#contact"
              className="px-4 py-2 rounded-lg bg-[#C5A66A] text-[#14263D] text-[11px] uppercase tracking-[0.16em] font-bold hover:bg-white transition-colors"
            >
              Contact Our Office
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden border-t border-white/10 mt-3 pt-3"
              aria-label="Mobile navigation"
            >
              <div className="flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-xs uppercase tracking-[0.18em] font-semibold text-[#F8F7F3]/90 hover:text-[#C5A66A] py-2 border-b border-white/10"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="mt-2 text-center px-4 py-3 rounded-lg bg-[#C5A66A] text-[#14263D] text-xs uppercase tracking-[0.16em] font-bold"
                >
                  Contact Our Office
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;