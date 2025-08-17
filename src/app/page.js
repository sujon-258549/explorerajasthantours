
import OurClient from '@/components/home/OurClient';
import OurRecommended from '@/components/home/OurRecommended';
import SpecialOffers from '@/components/home/Specialoffers';
import React from 'react';

const page = () => {
  return (
    <div>
      <OurRecommended/>
      <OurClient />
      <SpecialOffers />
    </div>
  );
};

export default page;