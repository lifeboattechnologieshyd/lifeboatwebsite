import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, Calendar } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Support', href: '#support' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({
  currentPage,
  activeSection = '#hero',
  onNavigateHomeSection,
  onOpenWorkshops,
  onOpenBooking,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isNavItemActive = (href) => {
    if (currentPage === 'workshops') return false;
    if (currentPage === 'course') return href === '#courses';
    return activeSection === href;
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    if (onNavigateHomeSection) {
      onNavigateHomeSection(href);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-indigo-100 bg-white/95 py-2.5 shadow-[0_8px_30px_rgba(51,51,153,0.08)] backdrop-blur-xl'
          : 'border-b border-indigo-100/70 bg-white/90 py-3.5 backdrop-blur-lg'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="group flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-indigo-100 bg-white p-1.5 shadow-[0_4px_16px_rgba(51,51,153,0.12)] transition-transform duration-300 group-hover:scale-105">
            <img
              src="/logo.png"
              alt="Lifeboat Institute Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-black tracking-tight text-[#333399]">
                LIFE<span className="text-[#00AD4A]">BOAT</span>
              </span>
              <span className="hidden rounded-full bg-[#00AD4A]/12 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#008236] sm:inline-block">
                Offline Campus
              </span>
            </div>
            <p className="text-[11px] font-semibold text-slate-500">
              Classroom Training &amp; Live Tech Labs
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-indigo-100 bg-[#F4F7FF] px-2 py-1.5 lg:flex">
          {NAV_LINKS.slice(0, 3).map((link) => {
            const active = isNavItemActive(link.href);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`rounded-full px-4 py-1.5 text-sm font-bold transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#333399] to-[#00AD4A] text-white shadow'
                    : 'text-[#1E2258] hover:bg-gradient-to-r hover:from-[#333399] hover:to-[#00AD4A] hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}

          <button
            type="button"
            onClick={() => onOpenWorkshops && onOpenWorkshops()}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-bold transition-all ${
              currentPage === 'workshops'
                ? 'bg-gradient-to-r from-[#333399] to-[#00AD4A] text-white shadow'
                : 'text-[#1E2258] hover:bg-gradient-to-r hover:from-[#333399] hover:to-[#00AD4A] hover:text-white'
            }`}
          >
            <span>Workshops</span>
            <span className="rounded-full bg-[#00AD4A] px-2 py-0.5 text-[10px] font-black uppercase text-white">
              Dec 19
            </span>
          </button>

          {NAV_LINKS.slice(3).map((link) => {
            const active = isNavItemActive(link.href);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`rounded-full px-4 py-1.5 text-sm font-bold transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#333399] to-[#00AD4A] text-white shadow'
                    : 'text-[#1E2258] hover:bg-gradient-to-r hover:from-[#333399] hover:to-[#00AD4A] hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              onOpenBooking({
                type: 'Free Demo Class',
                title: 'Book an Offline Classroom Demo',
              })
            }
            className="hidden cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#333399] via-[#2A57B8] to-[#00AD4A] px-5 py-2.5 text-sm font-extrabold text-white shadow-[0_6px_20px_rgba(0,173,74,0.28)] transition hover:scale-105 sm:inline-flex animate-gradient-shift"
          >
            <Sparkles className="h-4 w-4" />
            Book Free Demo
          </button>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-indigo-100 bg-[#F4F7FF] text-[#333399] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-indigo-100 bg-white lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1.5 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const active = isNavItemActive(link.href);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`rounded-xl px-4 py-3 text-base font-bold transition ${
                      active
                        ? 'bg-gradient-to-r from-[#333399] to-[#00AD4A] text-white shadow'
                        : 'text-[#1E2258] hover:bg-[#F4F7FF] hover:text-[#00AD4A]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenWorkshops && onOpenWorkshops();
                }}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#00AD4A] bg-[#00AD4A]/10 px-5 py-3 text-sm font-extrabold text-[#008236]"
              >
                <Calendar className="h-4 w-4" />
                Dec 19 GEN AI Workshop Page
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking({
                    type: 'Free Demo Class',
                    title: 'Book an Offline Classroom Demo',
                  });
                }}
                className="mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#333399] to-[#00AD4A] px-5 py-3 text-base font-bold text-white"
              >
                <Sparkles className="h-4 w-4" />
                Book Free Demo
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
