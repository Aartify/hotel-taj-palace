import React from 'react';
import { EditorialImage } from './EditorialImage';
import { RevealBlock, RevealItem, RevealStagger } from './Reveal';

export const ExperiencesSection: React.FC = () => {
  return (
    <section
      id="experiences"
      className="py-20 lg:py-28 bg-ivory-marble text-midnight-charcoal border-b border-warm-sandstone"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <RevealBlock className="flex flex-col gap-4 max-w-2xl mb-14">
          <span className="font-label text-label-lg uppercase text-gold-ink">
            Wellness &amp; Curated Experiences
          </span>
          <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-midnight-charcoal uppercase text-balance">
            Restorative Rituals on Still Waters
          </h2>
        </RevealBlock>

        <RevealStagger
          staggerDelay={0.14}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10"
        >
          <RevealItem className="lg:col-span-6 flex flex-col gap-5">
            <EditorialImage
              src="/images/wellness-marble-pool.png"
              alt="Outdoor swimming pool framed by white marble arches and lakeside chhatri pavilion"
              className="w-full h-[320px] sm:h-[380px]"
              objectPosition="object-center"
            />
            <h3 className="font-headline text-headline-md text-midnight-charcoal uppercase">
              Outdoor Swimming Pool &amp; Fitness Centre
            </h3>
            <p className="font-body text-body-md text-light-outline text-pretty">
              Swim beneath sculpted marble colonnades overlooking Lake Pichola, or maintain your
              daily routine in the palace&apos;s private fitness centre and wellness facilities.
            </p>
          </RevealItem>

          <RevealItem className="lg:col-span-6 flex flex-col gap-5">
            <EditorialImage
              src="/images/palace-courtyard-lilypond.png"
              alt="Tranquil lily-pond palace courtyard framed by carved white marble arches at Taj Lake Palace"
              className="w-full h-[320px] sm:h-[380px]"
              objectPosition="object-center"
            />
            <h3 className="font-headline text-headline-md text-midnight-charcoal uppercase">
              J Wellness Circle &amp; Heritage Walks
            </h3>
            <p className="font-body text-body-md text-light-outline text-pretty">
              Unwind with holistic Indian spa therapies at J Wellness Circle, accompanied by guided
              palace heritage walks and curated cultural evenings celebrating Rajasthani artistry.
            </p>
          </RevealItem>
        </RevealStagger>
      </div>
    </section>
  );
};
