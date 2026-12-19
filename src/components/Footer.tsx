import React from 'react';
import { HOTEL_CONTACT, NAV_LINKS, OFFICIAL_URLS } from '../data/palaceData';

export const Footer: React.FC = () => {
  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.getElementById(href.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <footer
      id="contact"
      className="bg-deep-lake-blue text-ivory-marble border-t border-champagne-gold/30 py-16 lg:py-20"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-champagne-gold/30">
          <div className="md:col-span-5 flex flex-col gap-4">
            <span className="font-headline text-headline-md uppercase tracking-widest text-pure-white">
              {HOTEL_CONTACT.name}
            </span>
            <p className="font-body text-body-md text-dark-on-surface-variant max-w-sm text-balance">
              {HOTEL_CONTACT.address}
            </p>
            <div className="flex flex-col gap-1.5 font-body text-body-md text-ivory-marble">
              <a
                href={HOTEL_CONTACT.phoneHref}
                className="w-fit hover:text-champagne-gold transition-colors duration-state-change"
              >
                {HOTEL_CONTACT.phone}
              </a>
              <a
                href={HOTEL_CONTACT.emailHref}
                className="w-fit hover:text-champagne-gold transition-colors duration-state-change break-all"
              >
                {HOTEL_CONTACT.email}
              </a>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="font-label text-label-lg uppercase text-champagne-gold mb-1">
              Explore
            </span>
            {NAV_LINKS.filter((item) => item.id !== 'contact').map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="w-fit font-body text-body-md text-ivory-marble hover:text-champagne-gold transition-colors duration-state-change"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="md:col-span-3 flex flex-col gap-5">
            <span className="font-label text-label-lg uppercase text-champagne-gold">
              Official Reservations
            </span>
            <a
              href={OFFICIAL_URLS.hotel}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-champagne-gold text-midnight-charcoal border border-champagne-gold rounded-none font-label text-label-lg uppercase transition-colors duration-state-change hover:bg-ivory-marble hover:border-ivory-marble"
            >
              Reserve Now
            </a>
            <div className="flex items-center gap-5 pt-2">
              <a
                href={OFFICIAL_URLS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-lg uppercase text-dark-on-surface-variant hover:text-champagne-gold transition-colors duration-state-change"
              >
                Instagram
              </a>
              <a
                href={OFFICIAL_URLS.hotel}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-lg uppercase text-dark-on-surface-variant hover:text-champagne-gold transition-colors duration-state-change"
              >
                Taj Hotels
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-dark-on-surface-variant">
          <span className="font-label text-label-sm sm:text-label-lg uppercase">
            {HOTEL_CONTACT.fullTitle} · {HOTEL_CONTACT.operator}
          </span>
          <span className="font-label text-label-sm sm:text-label-lg uppercase">
            Check-in {HOTEL_CONTACT.checkInTime} · Check-out {HOTEL_CONTACT.checkOutTime}
          </span>
        </div>
      </div>
    </footer>
  );
};
