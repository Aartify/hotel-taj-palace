import React, { Suspense, lazy } from 'react';
import { MotionConfig } from 'motion/react';
import { AccommodationSection } from './components/AccommodationSection';
import { ArrivalSection } from './components/ArrivalSection';
import { CustomCursor } from './components/CustomCursor';
import { DiningSection } from './components/DiningSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { PalaceSection } from './components/PalaceSection';
import { ReservationSection } from './components/ReservationSection';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { TestimonialsSection } from './components/TestimonialsSection';

const ArrivalPalaceScrollDemo = lazy(() => import('@/components/ui/demo'));

export const App: React.FC = () => {
  const isArrivalDemo =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('demo') === 'arrival';

  if (isArrivalDemo) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#141312]" />}>
        <ArrivalPalaceScrollDemo />
      </Suspense>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <ScrollProgressBar />
      <Header />
      <main>
        <HeroSection />
        <PalaceSection />
        <ArrivalSection />
        <AccommodationSection />
        <DiningSection />
        <ExperiencesSection />
        <GallerySection />
        <TestimonialsSection />
        <LocationSection />
        <ReservationSection />
      </main>
      <Footer />
    </MotionConfig>
  );
};

export default App;
