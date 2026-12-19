import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/palaceData';
import { GalleryLightbox } from './GalleryLightbox';
import { RevealBlock, RevealItem, RevealStagger } from './Reveal';

export const GallerySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-deep-lake-blue text-ivory-marble">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-lg uppercase text-champagne-gold">
              Visual Anthology
            </span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-pure-white uppercase">
              The Gallery
            </h2>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-md text-pretty">
            Select any photograph to inspect architectural details, suites, and Lake Pichola
            horizons in full screen.
          </p>
        </RevealBlock>

        <RevealStagger
          staggerDelay={0.08}
          className="grid grid-cols-1 md:grid-cols-12 gap-6"
        >
          {GALLERY_ITEMS.map((item, idx) => (
            <RevealItem key={item.id} className={item.colSpanClass}>
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                data-cursor-label="EXPLORE"
                className="w-full text-left group focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold"
              >
                <div className="overflow-hidden bg-dark-surface-container border border-champagne-gold/20">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className={`w-full ${item.aspectClass} object-cover ${
                      item.objectPosition ?? 'object-center'
                    } transition-transform duration-image-scale ease-image-scale group-hover:scale-105 will-change-transform`}
                  />
                </div>
                <span className="block font-label text-label-lg uppercase text-champagne-gold mt-3 group-hover:text-ivory-marble transition-colors duration-state-change">
                  {item.title}
                </span>
              </button>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        selectedIndex={selectedIndex}
        onSelectIndex={setSelectedIndex}
        onClose={() => setSelectedIndex(null)}
      />
    </section>
  );
};
