import Acadian from '@/components/about/Acadian';
import AwardsCertification from '@/components/about/AwardsCertification';
import Banner from '@/components/about/Banner';
import OurClient from '@/components/about/OurClient';
import Register from '@/components/about/Register';
import React from 'react';

const page = () => {
    return (
        <div className=''>
            <Banner />
            <div className='bg-gray-200'>
                <OurClient />
            </div>
            <Acadian/>
            <Register/>
            <AwardsCertification/>
        </div>
    );
};

export default page;