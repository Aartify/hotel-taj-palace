import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { GalleryItem } from '../data/palaceData';
import { ArrowBackIcon, ArrowForwardIcon, CloseIcon } from './Icons';

interface GalleryLightboxProps {
  items: GalleryItem[];
  selectedIndex: number | null;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  items,
  selectedIndex,
  onSelectIndex,
  onClose,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isOpen = selectedIndex !== null;
  const activeItem = isOpen ? items[(selectedIndex + items.length) % items.length] : null;
  const normalizedIndex = isOpen ? (selectedIndex + items.length) % items.length : 0;

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((normalizedIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((normalizedIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, normalizedIndex, items.length, onClose, onSelectIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeItem ? (
        <motion.div
          id="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Palace photography lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 bg-deep-lake-blue/95 text-ivory-marble flex flex-col justify-between p-5 sm:p-6 lg:p-10"
        >
          <div className="flex items-center justify-between gap-4 border-b border-champagne-gold/25 pb-4">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm sm:text-label-lg uppercase text-champagne-gold">
                {activeItem.title}
              </span>
              <span className="font-body text-body-md text-dark-on-surface-variant hidden sm:inline">
                {activeItem.caption}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              id="lightbox-close"
              type="button"
              aria-label="Close lightbox"
              onClick={onClose}
              className="inline-flex items-center justify-center w-11 h-11 border border-champagne-gold/60 text-ivory-marble rounded-full hover:border-champagne-gold hover:bg-champagne-gold/10 transition-colors duration-state-change shrink-0"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>

          <div
            className="flex-1 flex items-center justify-center my-4 sm:my-6 overflow-hidden"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeItem.id}
                src={activeItem.src}
                alt={activeItem.alt}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="max-h-[70vh] sm:max-h-[75vh] max-w-full object-contain border border-champagne-gold/30"
              />
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-champagne-gold/25 pt-4">
            <button
              id="lightbox-prev"
              type="button"
              aria-label="Previous photograph"
              onClick={() => onSelectIndex((normalizedIndex - 1 + items.length) % items.length)}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-3 border border-champagne-gold/50 text-ivory-marble hover:border-champagne-gold hover:bg-champagne-gold hover:text-midnight-charcoal transition-colors duration-state-change uppercase font-label text-label-sm sm:text-label-lg"
            >
              <ArrowBackIcon className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <span className="font-label text-label-lg uppercase text-dark-on-surface-variant">
              {normalizedIndex + 1} / {items.length}
            </span>

            <button
              id="lightbox-next"
              type="button"
              aria-label="Next photograph"
              onClick={() => onSelectIndex((normalizedIndex + 1) % items.length)}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-3 border border-champagne-gold/50 text-ivory-marble hover:border-champagne-gold hover:bg-champagne-gold hover:text-midnight-charcoal transition-colors duration-state-change uppercase font-label text-label-sm sm:text-label-lg"
            >
              <span>Next</span>
              <ArrowForwardIcon className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
