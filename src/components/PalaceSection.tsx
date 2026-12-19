import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EditorialImage } from './EditorialImage';
import { HairlineRule, RevealBlock } from './Reveal';

gsap.registerPlugin(ScrollTrigger);

export const PalaceSection: React.FC = () => {
  const rightColRef = useRef<HTMLDivElement>(null);
  const secondaryFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = rightColRef.current;
    const secondary = secondaryFrameRef.current;
    if (!container || !secondary) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
      gsap.fromTo(
        secondary,
        { y: 24 },
        {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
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
    <section
      id="the-palace"
      className="py-20 lg:py-28 bg-ivory-marble text-midnight-charcoal border-b border-warm-sandstone"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <RevealBlock className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-label text-label-lg uppercase text-gold-ink">
              18th-Century Heritage · Lake Pichola
            </span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-midnight-charcoal uppercase text-balance">
              More Than a Destination. A Living Legacy.
            </h2>
            <HairlineRule className="w-16 my-2" />
            <p className="font-body text-body-lg text-midnight-charcoal text-pretty">
              Rising directly from the still waters of Lake Pichola, Taj Lake Palace is an
              18th-century white marble sanctuary built upon a natural island foundation. In 1963,
              under the stewardship of Maharana Bhagwat Singh Mewar of Udaipur, the royal residence
              was meticulously restored as a heritage palace hotel.
            </p>
            <p className="font-body text-body-md text-light-outline text-pretty">
              Its Mughal-inspired scalloped arches, carved marble jali screens, and lily-pond
              courtyards have captivated travelers and filmmakers alike — famously serving as an
              iconic setting in a James Bond film, forever linking Mewar artistry with global
              cinema.
            </p>
          </RevealBlock>

          <div
            ref={rightColRef}
            className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-end"
          >
            <RevealBlock delay={0.08} className="md:col-span-7">
              <EditorialImage
                src="/images/palace-chhatri-arches.png"
                alt="Hand-carved white marble scalloped arches, chhatri dome, and lakeside colonnade at Taj Lake Palace"
                className="w-full aspect-[3/4] max-h-[480px]"
                objectPosition="object-center"
                caption="Carved Marble Arches & Chhatri Pavilion"
              />
            </RevealBlock>

            <div ref={secondaryFrameRef} className="md:col-span-5">
              <RevealBlock delay={0.18}>
                <EditorialImage
                  src="/images/palace-courtyard-lilypond.png"
                  alt="Inner palace courtyard with lily pond, floral planters, and white marble colonnades"
                  className="w-full aspect-[3/4] max-h-[380px]"
                  objectPosition="object-center"
                  caption="The Lily Pond Courtyard"
                />
              </RevealBlock>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
