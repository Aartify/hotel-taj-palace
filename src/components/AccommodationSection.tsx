import React from 'react';
import { OFFICIAL_URLS, ROOM_HIGHLIGHTS } from '../data/palaceData';
import { EditorialImage } from './EditorialImage';
import { ArrowOutwardIcon } from './Icons';
import { RevealBlock, RevealItem, RevealStagger } from './Reveal';

export const AccommodationSection: React.FC = () => {
  return (
    <section
      id="accommodation"
      className="py-20 lg:py-28 bg-ivory-marble text-midnight-charcoal border-b border-warm-sandstone"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <RevealBlock className="lg:col-span-7">
            <EditorialImage
              src="/images/suite-royal-chamber.png"
              alt="Restored royal palace suite with carved white marble jali headboard, four-poster bed, and gilded mirrors"
              className="w-full h-[340px] sm:h-[440px] lg:h-[520px]"
              objectPosition="object-center"
            />
          </RevealBlock>

          <RevealBlock delay={0.12} className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-label text-label-lg uppercase text-gold-ink">
              Rooms &amp; Suites
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-midnight-charcoal uppercase text-balance">
              Chambers of Silk, Marble &amp; Lake Horizons
            </h2>
            <p className="font-body text-body-lg text-midnight-charcoal text-pretty">
              Sixty-five luxurious rooms and eighteen grand suites have been meticulously restored
              to their original royal glory. Each chamber is adorned with silk, velvet,
              hand-knotted rugs, and curated objets d&apos;art.
            </p>

            <RevealStagger
              staggerDelay={0.08}
              className="flex flex-col gap-3 border-t border-b border-warm-sandstone py-5 font-body text-body-md text-midnight-charcoal"
            >
              {ROOM_HIGHLIGHTS.map((highlight) => (
                <RevealItem key={highlight}>
                  <div className="flex items-start gap-3">
                    <span
                      className="w-1.5 h-1.5 bg-champagne-gold shrink-0 mt-2.5"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </div>
                </RevealItem>
              ))}
            </RevealStagger>

            <div>
              <a
                href={OFFICIAL_URLS.rooms}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic
                className="inline-flex items-center gap-3 px-8 py-4 bg-deep-lake-blue text-pure-white border border-deep-lake-blue rounded-none font-label text-label-lg uppercase transition-colors duration-state-change hover:bg-champagne-gold hover:text-midnight-charcoal hover:border-champagne-gold"
              >
                <span>Explore Rooms</span>
                <ArrowOutwardIcon className="w-4 h-4" />
              </a>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
};
