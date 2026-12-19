import React from 'react';
import { RESIDENT_REFLECTIONS } from '../data/palaceData';
import { RevealBlock, RevealItem, RevealStagger } from './Reveal';

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="guest-experiences"
      className="py-20 lg:py-28 bg-ivory-marble text-midnight-charcoal border-b border-warm-sandstone"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <RevealBlock className="max-w-3xl mb-14">
          <span className="font-label text-label-lg uppercase text-gold-ink">
            Resident Reflections
          </span>
          <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-midnight-charcoal uppercase mt-3 text-balance">
            Remembered for Its Grace &amp; Stillness
          </h2>
        </RevealBlock>

        <RevealStagger
          staggerDelay={0.12}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 border-t border-warm-sandstone pt-10"
        >
          {RESIDENT_REFLECTIONS.map((item) => (
            <RevealItem key={item.category}>
              <article className="flex flex-col gap-4 h-full">
                <span className="font-label text-label-lg uppercase text-gold-ink">
                  {item.category}
                </span>
                <p className="font-headline text-headline-sm text-midnight-charcoal italic text-pretty">
                  {item.quote}
                </p>
              </article>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
};
