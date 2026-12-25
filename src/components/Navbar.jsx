import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { nav, profile } from '../data/portfolio.js';
import { EASE_OUT_EXPO } from './Reveal.jsx';

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const scrollToSection = (e, id) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    setActive(id);
    setOpen(false);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
  };

  useEffect(() => {
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-42% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-in-out ${
        scrolled || open
          ? 'border-b border-line/90 bg-paper/95 shadow-[0_2px_20px_-10px_rgba(26,26,26,0.1)] backdrop-blur-md'
          : 'border-b border-transparent bg-paper/75 backdrop-blur-sm'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Primary">
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, 'home')}
          className="text-sm font-semibold tracking-[0.2em] text-ink transition-opacity duration-200 hover:opacity-75"
        >
          {profile.logo}
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {nav.map((n) => {
            const isActive = active === n.id;
            return (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={(e) => scrollToSection(e, n.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-sm transition-colors duration-200 ease-in-out hover:text-ink ${
                    isActive ? 'font-medium text-ink' : 'text-muted'
                  }`}
                >
                  {n.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-accent"
                      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="rounded-md p-2 text-ink transition-colors duration-200 hover:bg-accentSoft/60 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="border-t border-line/70 bg-paper/98 md:hidden"
          >
            <ul className="container-x flex flex-col py-2 pb-4">
              {nav.map((n, idx) => (
                <motion.li
                  key={n.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: idx * 0.03, ease: EASE_OUT_EXPO }}
                >
                  <a
                    href={`#${n.id}`}
                    onClick={(e) => scrollToSection(e, n.id)}
                    className={`block border-b border-line/60 py-3 text-base transition-colors duration-200 last:border-b-0 ${
                      active === n.id ? 'font-medium text-accent' : 'text-charcoal hover:text-ink'
                    }`}
                  >
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
