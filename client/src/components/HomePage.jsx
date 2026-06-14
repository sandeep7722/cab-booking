import React, { useState } from 'react';
import HeroSection from './HeroSection';
import TrustBand from './TrustBand';
import CarShowcase from './CarShowcase';
import ServicesSection from './ServicesSection';
import FaqSection from './FaqSection';
import FooterSection from './FooterSection';
import OverlayAlert from './OverlayAlert';

export default function HomePage() {
  const [callNotice, setCallNotice] = useState('');

  return (
    <main>
      <HeroSection onCallNotice={setCallNotice} />
      <TrustBand />
      <CarShowcase />
      <ServicesSection />
      <FaqSection />
      <FooterSection />

      <OverlayAlert
        title="Phone dialing not supported"
        message={callNotice}
        onClose={() => setCallNotice('')}
      />
    </main>
  );
}
