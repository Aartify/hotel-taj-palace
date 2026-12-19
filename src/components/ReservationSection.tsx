import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HOTEL_CONTACT, OFFICIAL_URLS } from '../data/palaceData';
import { ArrowOutwardIcon } from './Icons';
import { RevealBlock } from './Reveal';

function formatDateInput(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDays(base: Date, days: number): Date {
  const copy = new Date(base);
  copy.setDate(copy.getDate() + days);
  return copy;
}

function formatReadableDate(dateStr: string): string {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export const ReservationSection: React.FC = () => {
  const todayStr = useMemo(() => formatDateInput(new Date()), []);
  const defaultCheckIn = useMemo(() => formatDateInput(addDays(new Date(), 1)), []);
  const defaultCheckOut = useMemo(() => formatDateInput(addDays(new Date(), 3)), []);

  const [checkIn, setCheckIn] = useState<string>(defaultCheckIn);
  const [checkOut, setCheckOut] = useState<string>(defaultCheckOut);
  const [guests, setGuests] = useState<string>('2');
  const [preference, setPreference] = useState<string>('Rooms & Suites');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [handoffReady, setHandoffReady] = useState<boolean>(false);

  const nightsCount = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return Number.isFinite(diff) ? diff : 0;
  }, [checkIn, checkOut]);

  const validateStay = (): string | null => {
    if (!checkIn) {
      return 'Please select a check-in date.';
    }
    if (!checkOut) {
      return 'Please select a check-out date.';
    }
    if (checkIn < todayStr) {
      return 'Check-in date cannot be earlier than today.';
    }
    if (checkOut <= checkIn) {
      return 'Check-out date must be at least one night after check-in.';
    }
    const guestCount = Number(guests);
    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 4) {
      return 'Please select between 1 and 4 guests.';
    }
    return null;
  };

  const handleCheckInChange = (value: string) => {
    setCheckIn(value);
    setHandoffReady(false);
    setErrorMessage(null);
    if (value && checkOut && checkOut <= value) {
      const nextDay = formatDateInput(addDays(new Date(`${value}T00:00:00`), 1));
      setCheckOut(nextDay);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationError = validateStay();
    if (validationError) {
      setErrorMessage(validationError);
      setHandoffReady(false);
      return;
    }
    setErrorMessage(null);
    setHandoffReady(true);
  };

  return (
    <section id="reservation" className="py-20 lg:py-28 bg-ivory-marble text-midnight-charcoal">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <RevealBlock className="max-w-3xl mx-auto text-center flex flex-col items-center gap-4 mb-12">
          <span className="font-label text-label-lg uppercase text-gold-ink">
            Plan Your Stay
          </span>
          <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-midnight-charcoal uppercase">
            Reserve Your Palace Escape
          </h2>
          <p className="font-body text-body-md text-light-outline">
            Check-in:{' '}
            <strong className="font-medium text-midnight-charcoal">
              {HOTEL_CONTACT.checkInTime}
            </strong>{' '}
            &nbsp;·&nbsp; Check-out:{' '}
            <strong className="font-medium text-midnight-charcoal">
              {HOTEL_CONTACT.checkOutTime}
            </strong>
          </p>
        </RevealBlock>

        <RevealBlock delay={0.1}>
          <form
            id="reservation-form"
            noValidate
            onSubmit={handleSubmit}
            className="max-w-5xl mx-auto bg-light-surface-container-low border border-warm-sandstone p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Check-in */}
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-lg uppercase text-gold-ink">
                  Check-in Date
                </span>
                <input
                  id="res-checkin"
                  type="date"
                  min={todayStr}
                  value={checkIn}
                  onChange={(e) => handleCheckInChange(e.target.value)}
                  required
                  className="w-full bg-transparent border-0 border-b border-warm-sandstone px-0 py-3 font-body text-body-md text-midnight-charcoal focus:outline-none focus:ring-0 focus:border-deep-lake-blue"
                />
              </label>

              {/* Check-out */}
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-lg uppercase text-gold-ink">
                  Check-out Date
                </span>
                <input
                  id="res-checkout"
                  type="date"
                  min={checkIn ? formatDateInput(addDays(new Date(`${checkIn}T00:00:00`), 1)) : todayStr}
                  value={checkOut}
                  onChange={(e) => {
                    setCheckOut(e.target.value);
                    setHandoffReady(false);
                    setErrorMessage(null);
                  }}
                  required
                  className="w-full bg-transparent border-0 border-b border-warm-sandstone px-0 py-3 font-body text-body-md text-midnight-charcoal focus:outline-none focus:ring-0 focus:border-deep-lake-blue"
                />
              </label>

              {/* Guests */}
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-lg uppercase text-gold-ink">
                  Guests
                </span>
                <select
                  id="res-guests"
                  value={guests}
                  onChange={(e) => {
                    setGuests(e.target.value);
                    setHandoffReady(false);
                    setErrorMessage(null);
                  }}
                  className="w-full bg-transparent border-0 border-b border-warm-sandstone px-0 py-3 font-body text-body-md text-midnight-charcoal focus:outline-none focus:ring-0 focus:border-deep-lake-blue"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                </select>
              </label>

              {/* Room Preference */}
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-lg uppercase text-gold-ink">
                  Room Preference
                </span>
                <select
                  id="res-preference"
                  value={preference}
                  onChange={(e) => {
                    setPreference(e.target.value);
                    setHandoffReady(false);
                  }}
                  className="w-full bg-transparent border-0 border-b border-warm-sandstone px-0 py-3 font-body text-body-md text-midnight-charcoal focus:outline-none focus:ring-0 focus:border-deep-lake-blue"
                >
                  <option value="Rooms & Suites">Rooms &amp; Suites</option>
                  <option value="Lake View Preference">Lake View Preference</option>
                  <option value="Grand Suite Preference">Grand Suite Preference</option>
                </select>
              </label>
            </div>

            {errorMessage ? (
              <div
                role="alert"
                className="mt-6 p-4 border border-gold-ink/50 bg-ivory-marble text-midnight-charcoal font-body text-body-md"
              >
                {errorMessage}
              </div>
            ) : null}

            <AnimatePresence>
              {handoffReady ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-6 p-5 sm:p-6 bg-deep-lake-blue text-ivory-marble border border-champagne-gold/40 flex flex-col md:flex-row md:items-center justify-between gap-5"
                >
                  <div className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm uppercase text-champagne-gold">
                      Stay Inquiry Prepared · {nightsCount} {nightsCount === 1 ? 'Night' : 'Nights'}
                    </span>
                    <p className="font-body text-body-md text-ivory-marble">
                      {formatReadableDate(checkIn)} (Check-in {HOTEL_CONTACT.checkInTime}) to{' '}
                      {formatReadableDate(checkOut)} (Check-out {HOTEL_CONTACT.checkOutTime}) ·{' '}
                      {guests} {guests === '1' ? 'Guest' : 'Guests'} · {preference}
                    </p>
                    <p className="font-body text-sm text-dark-on-surface-variant">
                      Live rates and room availability are verified and booked exclusively through
                      Taj Hotels&apos; official reservation portal or via{' '}
                      <a
                        href={HOTEL_CONTACT.phoneHref}
                        className="underline text-ivory-marble hover:text-champagne-gold"
                      >
                        {HOTEL_CONTACT.phone}
                      </a>
                      .
                    </p>
                  </div>

                  <a
                    href={OFFICIAL_URLS.hotel}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-magnetic
                    className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-champagne-gold text-midnight-charcoal border border-champagne-gold rounded-none font-label text-label-lg uppercase transition-colors duration-state-change hover:bg-ivory-marble hover:border-ivory-marble whitespace-nowrap shrink-0"
                  >
                    <span>Continue on Taj Hotels</span>
                    <ArrowOutwardIcon className="w-4 h-4" />
                  </a>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <div className="mt-8 sm:mt-10 pt-6 border-t border-warm-sandstone flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="font-body text-body-md text-light-outline text-pretty">
                Live rates and availability are confirmed directly on Taj Hotels&apos; official
                reservation channel.
              </p>

              <button
                id="check-availability-btn"
                type="submit"
                data-magnetic
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-deep-lake-blue text-pure-white border border-deep-lake-blue rounded-none font-label text-label-lg uppercase transition-colors duration-state-change hover:bg-champagne-gold hover:text-midnight-charcoal hover:border-champagne-gold whitespace-nowrap"
              >
                <span>Check Availability</span>
                <ArrowOutwardIcon className="w-4 h-4" />
              </button>
            </div>
          </form>
        </RevealBlock>
      </div>
    </section>
  );
};
