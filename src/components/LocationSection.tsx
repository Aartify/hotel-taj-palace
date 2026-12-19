import React, { useState } from 'react';
import { HOTEL_CONTACT, MAP_LANDMARKS } from '../data/palaceData';
import { RevealBlock } from './Reveal';

export const LocationSection: React.FC = () => {
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string | null>(null);

  const activeLandmark = MAP_LANDMARKS.find((item) => item.id === selectedLandmarkId);

  return (
    <section
      id="location"
      className="py-20 lg:py-28 bg-light-surface-container-low text-midnight-charcoal border-b border-warm-sandstone"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <RevealBlock className="lg:col-span-5 flex flex-col gap-5">
            <span className="font-label text-label-lg uppercase text-gold-ink">
              Udaipur, Rajasthan
            </span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-midnight-charcoal uppercase text-balance">
              An Island in the Heart of Udaipur.
            </h2>
            <p className="font-body text-body-lg text-midnight-charcoal text-pretty">
              {HOTEL_CONTACT.address}
            </p>
            <p className="font-body text-body-md text-light-outline text-pretty">
              Positioned on a secluded island in Lake Pichola, the palace looks directly across
              the water toward the historic City Palace complex on the eastern bank and the Aravalli
              hills beyond.
            </p>
          </RevealBlock>

          {/* Editorial Architectural Lake Pichola Spatial Map */}
          <RevealBlock
            delay={0.1}
            className="lg:col-span-7 bg-deep-lake-blue text-ivory-marble p-6 sm:p-8 lg:p-10 border border-champagne-gold/40"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-champagne-gold/30 pb-4 mb-6">
              <span className="font-label text-label-lg uppercase text-champagne-gold shrink-0">
                Lake Pichola Orientation
              </span>
              <span
                id="map-caption"
                aria-live="polite"
                className="font-body text-body-md text-dark-on-surface-variant sm:text-right"
              >
                {activeLandmark ? activeLandmark.description : 'Select a landmark'}
              </span>
            </div>

            <svg
              viewBox="0 0 640 300"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Illustrated map showing Taj Lake Palace on Lake Pichola facing City Palace"
            >
              {/* Lake Pichola Water */}
              <rect x="0" y="0" width="640" height="300" fill="#172C35" />
              {/* Subtle Water Contours */}
              <path
                d="M 40 90 Q 180 65 320 95 T 580 85"
                fill="none"
                stroke="#354A53"
                strokeWidth="1"
              />
              <path
                d="M 60 210 Q 220 235 380 205 T 600 220"
                fill="none"
                stroke="#354A53"
                strokeWidth="1"
              />

              {/* Eastern Shore / City Palace Bank */}
              <path
                d="M 490 0 L 640 0 L 640 300 L 470 300 Q 455 150 490 0 Z"
                fill="#1E333C"
                stroke="#B69A6B"
                strokeOpacity="0.4"
                strokeWidth="1"
              />

              {/* Boat Route Line */}
              <line
                x1="255"
                y1="150"
                x2="468"
                y2="145"
                stroke="#B69A6B"
                strokeWidth={selectedLandmarkId ? '1.5' : '1'}
                strokeDasharray="4 4"
              />

              {/* Taj Lake Palace Island */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Taj Lake Palace landmark"
                className="cursor-pointer focus:outline-none"
                onMouseEnter={() => setSelectedLandmarkId('taj-lake-palace')}
                onFocus={() => setSelectedLandmarkId('taj-lake-palace')}
                onClick={() => setSelectedLandmarkId('taj-lake-palace')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedLandmarkId('taj-lake-palace');
                  }
                }}
              >
                <rect
                  x="175"
                  y="128"
                  width="82"
                  height="44"
                  fill={selectedLandmarkId === 'taj-lake-palace' ? '#FFFFFF' : '#F2E9D9'}
                  stroke="#B69A6B"
                  strokeWidth={selectedLandmarkId === 'taj-lake-palace' ? '2.5' : '1.5'}
                />
                <circle cx="216" cy="150" r="4" fill="#172C35" />
                <text
                  x="216"
                  y="114"
                  textAnchor="middle"
                  fill="#F2E9D9"
                  fontFamily="Inter, sans-serif"
                  fontSize="11"
                  letterSpacing="1.5"
                >
                  TAJ LAKE PALACE
                </text>
              </g>

              {/* Lake Pichola Label */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Lake Pichola landmark"
                className="cursor-pointer focus:outline-none"
                onMouseEnter={() => setSelectedLandmarkId('lake-pichola')}
                onFocus={() => setSelectedLandmarkId('lake-pichola')}
                onClick={() => setSelectedLandmarkId('lake-pichola')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedLandmarkId('lake-pichola');
                  }
                }}
              >
                <text
                  x="120"
                  y="255"
                  fill={selectedLandmarkId === 'lake-pichola' ? '#FFFFFF' : '#D6C5AD'}
                  fontFamily="Cormorant Garamond, serif"
                  fontStyle="italic"
                  fontSize="18"
                >
                  Lake Pichola
                </text>
              </g>

              {/* City Palace Landmark */}
              <g
                role="button"
                tabIndex={0}
                aria-label="City Palace landmark"
                className="cursor-pointer focus:outline-none"
                onMouseEnter={() => setSelectedLandmarkId('city-palace')}
                onFocus={() => setSelectedLandmarkId('city-palace')}
                onClick={() => setSelectedLandmarkId('city-palace')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedLandmarkId('city-palace');
                  }
                }}
              >
                <circle
                  cx="515"
                  cy="145"
                  r={selectedLandmarkId === 'city-palace' ? '8' : '6'}
                  fill="#B69A6B"
                />
                <text
                  x="530"
                  y="149"
                  fill={selectedLandmarkId === 'city-palace' ? '#FFFFFF' : '#F2E9D9'}
                  fontFamily="Inter, sans-serif"
                  fontSize="11"
                  letterSpacing="1.5"
                >
                  CITY PALACE
                </text>
              </g>
            </svg>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
};
