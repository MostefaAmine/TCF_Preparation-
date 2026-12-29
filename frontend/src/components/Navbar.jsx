import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Préparation', href: '#preparation' },
  { label: 'À propos', href: '#a-propos' },
];

export default function Navbar() {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.header
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-30 border-b border-[#163B70]/[0.08]"
    >
      <nav
        aria-label="Navigation principale"
        className="flex items-center justify-between px-6 py-5 sm:px-10 sm:py-6 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center lg:px-16 lg:py-7"
      >
        {/* Left: Substantial brand mark */}
        <div className="flex items-center justify-start">
          <a
            href="#accueil"
            className="group inline-flex items-baseline gap-0.5 text-[22px] sm:text-[24px] font-semibold tracking-tight text-[#163B70] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6] focus-visible:ring-offset-4 rounded-sm"
          >
            <span>TCF</span>
            <span className="text-[#3478F6] transition-transform duration-300 group-hover:translate-x-[1.5px]">
              .prep
            </span>
          </a>
        </div>

        {/* Center: Horizontally centered navigation links */}
        <ul
          className="hidden md:flex items-center justify-center gap-9 lg:gap-12"
          onMouseLeave={() => setHoveredItem(null)}
        >
          {NAV_ITEMS.map((item) => (
            <li key={item.label} className="relative">
              <a
                href={item.href}
                onMouseEnter={() => setHoveredItem(item.label)}
                className="relative inline-block py-2 px-1 text-[15.5px] font-medium tracking-[-0.01em] text-[#172033]/75 transition-colors duration-200 hover:text-[#163B70] focus:outline-none focus-visible:text-[#163B70]"
              >
                {item.label}
                {hoveredItem === item.label && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-1 bottom-0.5 h-[2px] rounded-full bg-[#3478F6]"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Primary navigation CTA */}
        <div className="hidden md:flex items-center justify-end">
          <motion.a
            href="#commencer"
            whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="group inline-flex items-center gap-2 rounded-full bg-[#163B70] px-6 py-2.5 text-[14.5px] font-medium text-white shadow-[0_10px_24px_-8px_rgba(22,59,112,0.4)] transition-colors duration-250 hover:bg-[#3478F6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6] focus-visible:ring-offset-2"
          >
            <span>Commencer</span>
            <ArrowUpRight className="h-4 w-4 opacity-80 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
          </motion.a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          className="inline-flex md:hidden items-center justify-center rounded-xl border border-[#163B70]/10 p-2.5 text-[#163B70] hover:bg-[#EEF4FF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3478F6]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#163B70]/[0.07] bg-white md:hidden"
          >
            <div className="flex flex-col gap-1.5 px-6 py-5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-[15.5px] font-medium text-[#172033]/85 transition-colors hover:bg-[#EEF4FF] hover:text-[#163B70]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#commencer"
                onClick={() => setMobileOpen(false)}
                className="mt-2.5 inline-flex items-center justify-center gap-2 rounded-full bg-[#163B70] px-5 py-3 text-[14.5px] font-medium text-white transition-colors hover:bg-[#3478F6]"
              >
                <span>Commencer</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
