import React from 'react';
import { DINING_VENUES, OFFICIAL_URLS } from '../data/palaceData';
import { EditorialImage } from './EditorialImage';
import { ArrowOutwardIcon } from './Icons';
import { RevealBlock, RevealItem, RevealStagger } from './Reveal';

export const DiningSection: React.FC = () => {
  return (
    <section
      id="dining"
      className="py-20 lg:py-28 bg-light-surface-container-low text-midnight-charcoal border-b border-warm-sandstone"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-14">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-label text-label-lg uppercase text-gold-ink">
              Reserved Solely for Resident Guests
            </span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-midnight-charcoal uppercase text-balance">
              Royal Kitchens &amp; Candlelit Courtyards
            </h2>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-4 lg:items-end">
            <p className="font-body text-body-lg text-midnight-charcoal max-w-prose text-pretty">
              Dining at Taj Lake Palace is an intimate privilege reserved exclusively for resident
              guests — from regional Mewari recipes to rooftop European gastronomy above Lake
              Pichola.
            </p>
          </div>
        </RevealBlock>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <RevealBlock className="lg:col-span-6">
            <EditorialImage
              src="/images/dining-candlelit-hall.png"
              alt="Candlelit gilded dining hall with scalloped Mughal arches and mirrored ceiling at Taj Lake Palace"
              className="w-full h-[360px] sm:h-[460px] lg:h-[520px]"
              objectPosition="object-center"
            />
          </RevealBlock>

          <RevealStagger
            staggerDelay={0.09}
            className="lg:col-span-6 flex flex-col divide-y divide-warm-sandstone border-t border-b border-warm-sandstone"
          >
            {DINING_VENUES.map((venue) => (
              <RevealItem key={venue.name}>
                <article className="py-6 flex flex-col gap-2 group transition-colors duration-state-change">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-headline text-headline-md text-midnight-charcoal uppercase group-hover:text-gold-ink transition-colors duration-state-change">
                      {venue.name}
                    </h3>
                    <span className="font-label text-label-sm sm:text-label-lg uppercase text-gold-ink">
                      {venue.timing}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-outline text-pretty">
                    {venue.description}
                  </p>
                </article>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>

        <RevealBlock delay={0.1} className="mt-10 flex justify-start lg:justify-end">
          <a
            href={OFFICIAL_URLS.dining}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            className="inline-flex items-center gap-3 px-8 py-4 bg-deep-lake-blue text-pure-white border border-deep-lake-blue rounded-none font-label text-label-lg uppercase transition-colors duration-state-change hover:bg-champagne-gold hover:text-midnight-charcoal hover:border-champagne-gold"
          >
            <span>Explore Dining</span>
            <ArrowOutwardIcon className="w-4 h-4" />
          </a>
        </RevealBlock>
      </div>
    </section>
  );
};
