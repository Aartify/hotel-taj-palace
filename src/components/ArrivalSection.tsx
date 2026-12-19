import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RevealBlock } from './Reveal';

gsap.registerPlugin(ScrollTrigger);

export const ArrivalSection: React.FC = () => {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!frame || !img) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        img,
        { scale: 1.07, yPercent: -4 },
        {
          scale: 1.0,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: frame,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="arrival" className="py-20 lg:py-28 bg-deep-lake-blue text-ivory-marble">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-12">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-label text-label-lg uppercase text-champagne-gold">
              The Island Crossing
            </span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-pure-white uppercase text-balance">
              Your Arrival Is Part of the Magic.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
              Set apart from the shores of Udaipur, the palace is accessed exclusively by boat
              across Lake Pichola. As the mainland recedes behind gentle ripples, the white marble
              facade expands across the horizon, welcoming resident guests into unhurried
              stillness.
            </p>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.12}>
          <div
            ref={frameRef}
            className="relative overflow-hidden border border-champagne-gold/30 bg-dark-surface-container"
            data-cursor-label="EXPLORE"
          >
            <img
              ref={imgRef}
              src="/images/hero-palace-sunset.png"
              alt="Boat gliding across golden-hour waters of Lake Pichola toward Taj Lake Palace"
              loading="lazy"
              decoding="async"
              className="w-full h-[340px] sm:h-[420px] md:h-[520px] object-cover object-[35%_62%] will-change-transform"
            />
            <div
              className="absolute inset-x-0 bottom-0 p-6 sm:p-8 bg-gradient-to-t from-deep-lake-blue/90 via-deep-lake-blue/35 to-transparent flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              aria-hidden="true"
            >
              <span className="font-label text-label-sm sm:text-label-lg uppercase text-champagne-gold">
                Exclusive Boat Access · Lake Pichola
              </span>
              <span className="font-body text-body-md text-ivory-marble/90">
                Private crossing to the island sanctuary
              </span>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
};
