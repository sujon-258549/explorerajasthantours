import './common.css'
import OurRecommended1 from '../home/OurRecommended1'


const OurRecommended = () => {
    return (
        <section className="container">
            <OurRecommended1/>
            <div >
                <div className=' recommended-image md:flex gap-10 items-center p-10 md:p-16 -mt-5 md:mt-12'>
                    <div className='recommended-content'>
                        <h2 className='text-2xl z-10 text-white md:text-3xl font-semibold '>40,000+ SATISFIED CUSTOMERS </h2>
                        <p className='text-white z-10 pt-4'>
                            Need help in planning a private tour to India? Maybe you need help with planning your family holiday, honeymoon, sightseeing tour, private day tours or a full Indian holiday itinerary? Whatever you need, we can help!
                        </p>
                    </div>
                    <div className='text-right recommended-content md:text-left mt-5 md:mt-0 z-10'>
                        <button className={"bg-white p-4 rounded-md w-[150px] font-semibold text-black"}>Book Your Tour</button>
                    </div>
                    <div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default OurRecommended;