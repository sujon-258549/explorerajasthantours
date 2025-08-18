
import FeatureGrid from '@/components/home/FeatureGrid';
import OurClient from '@/components/home/OurClient';
import OurRecommended from '@/components/home/OurRecommended';
import Slider from '@/components/home/Slider';
import SpecialOffers from '@/components/home/SpecialOffers';

import TripSection from '@/components/home/TripSection';
import React from 'react';

const page = () => {
  return (
    <div>
      <Slider/>
      <FeatureGrid/>
      <TripSection/>
      <OurRecommended/>
      <OurClient />
      <SpecialOffers />
    </div>
  );
};

export default page;