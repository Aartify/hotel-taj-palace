import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_LINKS } from '../data/palaceData';
import { CloseIcon, MenuIcon } from './Icons';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.getElementById(href.slice(1));
      setMobileOpen(false);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <>
      <header
        id="site-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-surface-enter ease-surface-enter text-ivory-marble border-b border-champagne-gold/30 ${
          isScrolled ? 'bg-deep-lake-blue' : 'bg-deep-lake-blue/80'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between gap-4">
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="font-display text-title-lg tracking-[0.16em] uppercase text-ivory-marble whitespace-nowrap hover:text-champagne-gold transition-colors duration-state-change"
          >
            Taj Lake Palace
          </a>

          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative py-2 font-label text-label-lg uppercase transition-colors duration-state-change whitespace-nowrap ${
                    isActive
                      ? 'text-champagne-gold'
                      : 'text-ivory-marble hover:text-champagne-gold'
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-rule"
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-0 right-0 bottom-0 h-px bg-champagne-gold"
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          {/* Compact tablet/laptop nav for lg-xl */}
          <nav aria-label="Compact primary navigation" className="hidden lg:flex xl:hidden items-center gap-5">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative py-2 font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap ${
                    isActive
                      ? 'text-champagne-gold'
                      : 'text-ivory-marble hover:text-champagne-gold'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#reservation"
              onClick={(e) => handleNavClick(e, '#reservation')}
              data-magnetic
              className="hidden sm:inline-flex items-center justify-center px-6 py-3 bg-champagne-gold text-midnight-charcoal border border-champagne-gold rounded-none font-label text-label-lg uppercase transition-colors duration-state-change hover:bg-ivory-marble hover:border-ivory-marble whitespace-nowrap"
            >
              Reserve Now
            </a>

            <button
              ref={toggleBtnRef}
              id="mobile-menu-toggle"
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu-drawer"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-champagne-gold/60 text-ivory-marble rounded-none hover:border-champagne-gold transition-colors duration-state-change"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-deep-lake-blue text-ivory-marble flex flex-col justify-between p-6 sm:p-8 overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-champagne-gold/30 pb-6">
              <span className="font-display text-title-lg uppercase tracking-[0.16em] text-ivory-marble">
                Taj Lake Palace
              </span>
              <button
                ref={closeBtnRef}
                id="mobile-menu-close"
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setMobileOpen(false);
                  toggleBtnRef.current?.focus();
                }}
                className="inline-flex items-center justify-center w-11 h-11 border border-champagne-gold/60 text-ivory-marble rounded-none hover:border-champagne-gold transition-colors duration-state-change"
              >
                <CloseIcon />
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className="flex flex-col gap-5 my-8">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.06 + idx * 0.045,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-headline text-headline-lg-mobile uppercase text-ivory-marble hover:text-champagne-gold transition-colors duration-state-change flex items-baseline justify-between border-b border-champagne-gold/15 pb-3"
                >
                  <span>{item.label}</span>
                  <span className="font-label text-label-sm text-champagne-gold/80">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="border-t border-champagne-gold/30 pt-6 flex flex-col gap-4">
              <a
                href="#reservation"
                onClick={(e) => handleNavClick(e, '#reservation')}
                className="inline-flex items-center justify-center w-full py-4 bg-champagne-gold text-midnight-charcoal font-label text-label-lg uppercase hover:bg-ivory-marble transition-colors duration-state-change"
              >
                Reserve Now
              </a>
              <p className="font-label text-label-sm uppercase text-dark-on-surface-variant text-center">
                Lake Pichola · Udaipur, Rajasthan
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
};
