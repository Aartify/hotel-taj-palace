import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';

gsap.registerPlugin(ScrollTrigger);

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bgImage = bgImageRef.current;
    if (!section || !bgImage) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        bgImage,
        { scale: 1.09 },
        {
          scale: 1.01,
          duration: 3.4,
          ease: 'power2.out',
        }
      );

      gsap.to(bgImage, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const scrollToTarget = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100svh] lg:min-h-[92vh] xl:min-h-[100svh] flex items-end pb-14 sm:pb-16 lg:pb-24 pt-28 overflow-hidden bg-deep-lake-blue"
    >
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={bgImageRef}
          src="/images/hero-palace-sunset.png"
          alt="Aerial sunset view of Taj Lake Palace floating on the tranquil waters of Lake Pichola in Udaipur"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 hero-scrim" aria-hidden="true" />
      </div>

      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-6 lg:px-10">
        <div className="max-w-4xl flex flex-col gap-5 sm:gap-6">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EDITORIAL_EASE }}
            className="font-label text-label-sm sm:text-label-lg uppercase text-ivory-marble"
          >
            The Palace That Floats · Lake Pichola, Udaipur
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.22, ease: EDITORIAL_EASE }}
            className="font-display text-display-xl-mobile sm:text-display-lg lg:text-display-xl text-pure-white uppercase text-balance"
          >
            An Eternity on the Lake
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.36, ease: EDITORIAL_EASE }}
            className="font-body text-body-md sm:text-body-lg text-ivory-marble max-w-prose text-pretty"
          >
            An island palace. A timeless legacy. An extraordinary escape.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.5, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href="#the-palace"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('the-palace');
              }}
              data-magnetic
              className="inline-flex items-center justify-center px-7 sm:px-8 py-4 bg-champagne-gold text-midnight-charcoal border border-champagne-gold rounded-none font-label text-label-lg uppercase transition-colors duration-state-change ease-state-change hover:bg-pure-white hover:border-pure-white"
            >
              Discover the Palace
            </a>

            <a
              href="#reservation"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('reservation');
              }}
              data-magnetic
              className="inline-flex items-center justify-center px-7 sm:px-8 py-4 bg-deep-lake-blue/75 text-pure-white border border-pure-white/75 rounded-none font-label text-label-lg uppercase transition-colors duration-state-change ease-state-change hover:bg-pure-white hover:text-deep-lake-blue hover:border-pure-white"
            >
              Reserve Your Stay
            </a>
          </motion.div>
        </div>

        {/* Minimal Scroll Indicator */}
        <motion.button
          type="button"
          onClick={() => scrollToTarget('the-palace')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.72, ease: EDITORIAL_EASE }}
          className="mt-10 sm:mt-12 lg:mt-16 inline-flex items-center gap-4 text-ivory-marble/90 hover:text-champagne-gold transition-colors duration-state-change group"
        >
          <motion.span
            aria-hidden="true"
            animate={{ scaleX: [1, 1.35, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-12 h-px bg-champagne-gold origin-left"
          />
          <span className="font-label text-label-lg uppercase">Scroll to Enter</span>
        </motion.button>
      </div>
    </section>
  );
};
