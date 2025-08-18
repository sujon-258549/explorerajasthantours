"use client"
import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { FaAngleLeft, FaAngleRight, FaStar } from 'react-icons/fa';
import { FaArrowRightLong } from "react-icons/fa6";
import { FaArrowLeftLong } from "react-icons/fa6";

import '../home/swiper.css'
export default function OurClient() {
    const navigationPrevRef = useRef(null);
    const navigationNextRef = useRef(null);

    const testimonials = [
        {
            id: 1,
            name: "Dr. Kenfeth Robbins",
            content: `For seven consecutive years, Explore Rajasthan Tours has been my trusted travel companion throughout India, consistently delivering exceptional experiences that blend luxury with authenticity. Their meticulous attention to detail transforms ordinary trips into extraordinary journeys. I've marveled at sunrise views of the Taj Mahal with no crowds, thanks to their VIP access arrangements, and dined under the stars in Thar Desert camps with gourmet meals prepared by private chefs. 

What truly distinguishes them is their crisis management - when medical emergencies arose during my travels, their team coordinated with local hospitals and even arranged English-speaking doctors within hours. Their network of local contacts means I've enjoyed rare privileges like private viewings of restricted palace sections in Udaipur and meetings with traditional artisans in their workshops. 

The reliability of their 24/7 concierge service gives me absolute peace of mind. Last monsoon season, when floods disrupted my itinerary, they had already rebooked all accommodations and arranged alternative transportation before I even inquired. Their ability to maintain luxury standards in remote locations - whether it's a heritage haveli or a mobile desert camp - demonstrates their unparalleled expertise in Rajasthan travel.`,
            role: "Satisfied Customer",
            image: "https://img.freepik.com/free-photo/portrait-smiling-male-doctor_23-2148821268.jpg",
            rating: 5
        },
        {
            id: 2,
            name: "Sarah Williams",
            content: `As a cultural anthropologist, I've worked with many tour operators, but none compare to Explore Rajasthan's depth of knowledge and authentic connections. Their guides aren't just reciting scripts - they're true cultural ambassadors who facilitated meaningful interactions I couldn't have accessed independently. In Jaisalmer, they arranged for me to document the dying art of Manganiyar folk music by connecting me with master musicians in their homes. 

The highlight was a specially curated textile trail where I met eighth-generation block printers, natural dyers, and embroidery artisans across five villages. The team even organized a hands-on workshop with a national-award-winning craftsman in Bagru. When I expressed interest in traditional architecture, they completely redesigned our route to include lesser-known stepwells and havelis off the tourist circuit. 

Their logistical precision enabled me to maximize fieldwork time - vehicles always arrived early, accommodations were strategically located near research sites, and they even prepared digital archives of local legends for my reference. What could have been a superficial tour became a profound cultural immersion, yielding material for three academic papers and countless treasured memories.`,
            role: "Cultural Explorer",
            image: "https://img.freepik.com/free-photo/young-beautiful-woman-pink-warm-sweater-natural-look-smiling-portrait-isolated-long-hair_285396-896.jpg",
            rating: 4
        },
        {
            id: 3,
            name: "Raj Patel",
            content: `Having reviewed over 200 travel companies for my blog 'Wanderlust Diaries', I can confidently state Explore Rajasthan Tours sets the gold standard for experiential travel in India. Their itineraries transcend typical tourist trails to deliver genuinely transformative experiences. I'll never forget my birthday surprise - a private dinner in Jaipur's Panna Meena ka Kund stepwell, illuminated by thousands of diyas, with traditional Kathak dancers performing under the moonlight. 

Their team's insider knowledge unlocked doors no regular tourist could access. I interviewed fourth-generation jewelers in Johari Bazaar, learned royal recipes from a former palace chef, and even participated in a local cricket match in a desert village. When I mentioned my passion for photography, they arranged golden-hour access to normally crowded sites and connected me with local photography mentors. 

What impressed me most was their sustainability commitment - they actively support community tourism initiatives and have eliminated single-use plastics from all operations. My two-week journey with them yielded enough unique content for six months of blog posts and fundamentally changed how I experience my own cultural heritage. Their blend of luxury and authenticity creates the perfect balance for discerning travelers.`,
            role: "Travel Blogger",
            image: "https://img.freepik.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg",
            rating: 5
        },
        {
            id: 4,
            name: "Emma Johnson",
            content: `Planning a multigenerational family trip (ages 8 to 78) across Rajasthan seemed daunting until we discovered Explore Rajasthan Tours. They crafted a magical two-week itinerary that delighted every family member while handling all our special needs seamlessly. For our gluten-free daughter, they coordinated with every restaurant in advance and even packed special snacks for long drives. My mobility-limited mother enjoyed customized experiences like elephant-free access to Amber Fort and golf cart tours in sprawling palace complexes. 

The children's program was extraordinary - puppet-making workshops, camel safaris with expert handlers, and a thrilling treasure hunt through Jodhpur's blue alleys with a local storyteller. The team anticipated everything from car seats to pediatrician contacts, and their kid-friendly accommodations (complete with swimming pools and gaming zones) gave us much-needed downtime. 

A monsoon storm disrupted our desert camping plans, but within hours they'd arranged an alternative stay in a heritage haveli with indoor cultural activities that became the trip's highlight. Their ability to turn potential disasters into unforgettable adventures while keeping our diverse group happy and engaged was nothing short of miraculous. We returned home with strengthened family bonds and a lifetime of shared memories.`,
            role: "Family Traveler",
            image: "https://img.freepik.com/free-photo/young-woman-with-round-glasses-yellow-sweater_273609-7091.jpg",
            rating: 4
        },
        {
            id: 5,
            name: "David Chen",
            content: `As an adventure travel specialist who's scaled seven summits, I'm rarely impressed by commercial tours - but Explore Rajasthan's luxury adventure program redefined my expectations. Their 'Thar Extreme' expedition combined heart-pumping activities with five-star comforts in ways I didn't think possible. We sandboarded down golden dunes by morning, then enjoyed champagne massages in our climate-controlled tents by evening. 

Their safety protocols were impeccable - all equipment met international standards, and their adventure guides held multiple certifications. The moonlit desert marathon they organized (with hydration stations and medical support) was a career highlight. When I expressed interest in paragliding, they arranged a special session with Rajasthan's national champion as instructor. 

Most remarkably, they captured every adrenaline moment with professional photography and drone footage, delivering edited reels each evening. Their ability to execute complex adventure logistics while maintaining luxury touches - like hot showers after desert treks and gourmet meals at remote locations - demonstrates world-class operational excellence. This wasn't just a vacation; it was a masterclass in adventure tourism that's inspired new standards for my own tour company.`,
            role: "Adventure Seeker",
            image: "https://img.freepik.com/free-photo/young-man-with-dark-curly-hair-t-shirt_273609-18097.jpg",
            rating: 5
        }
    ];

    const renderStars = (rating) => {
        return Array(5).fill(0).map((_, i) => (
            <FaStar
                key={i}
                className={`${i < rating ? 'text-yellow-400' : 'text-gray-300'} inline-block`}
            />
        ));
    };

    return (
        <section className='  md:mb-12  md:pb-12 mx-5 lg:mx-0'>

            <div className=" container  relative">
                <h2 className="text-3xl font-bold mb-4 md:mb-6  md:pt-10 pt-5  text-black">Our happy clients</h2>
                <p className='text-gray-600 pb-20'>
                    The quality services provided by us have helped our clients find efficient and permanent solutions to their travel plans, have helped us remain on the top among providers of best travel services in the industry. Last but not the least, the reasonable prices at which we are providing best travel services in Rajasthan are unimaginable and have managed to satisfy our clients all over.
                </p>
                <div className="relative">
                    <Swiper
                        slidesPerView={1}
                        spaceBetween={30}
                        pagination={{
                            clickable: true,
                        }}
                        navigation={{
                            prevEl: navigationPrevRef.current,
                            nextEl: navigationNextRef.current,
                        }}
                        modules={[Navigation, Pagination]}
                        className="mySwiper"
                        breakpoints={{
                            640: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                        onInit={(swiper) => {
                            setTimeout(() => {
                                swiper.params.navigation.prevEl = navigationPrevRef.current;
                                swiper.params.navigation.nextEl = navigationNextRef.current;
                                swiper.navigation.init();
                                swiper.navigation.update();
                            });
                        }}
                    >
                        {testimonials.map((testimonial) => (
                            <SwiperSlide key={testimonial.id}>
                                <div className="bg-white p-6 my-6 rounded-lg border  h-full mx-2 flex flex-col">
                                    <div className="flex-grow">
                                        <div className="flex flex-col">

                                            <p className="text-gray-700 italic mb-4">"{testimonial.content.slice(0, 400)}"</p>
                                            <div className='flex items-center gap-3'>
                                                
                                                <div>
                                                    <div className="">
                                                        {renderStars(testimonial.rating)}
                                                    </div>
                                                    <h4 className="font-medium mt-2 text-lg ">{testimonial.name}</h4>
                                                    <p>Washing USA</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>




                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <button
                        ref={navigationPrevRef}
                        className="absolute right-11 -top-10 -translate-y-1/2 -translate-x-4 z-10 "
                    >
                        < FaAngleLeft className="text-4xl bg-gray-100 p-2 border  rounded-full cursor-pointer  " />
                    </button>
                    <button
                        ref={navigationNextRef}
                        className="absolute  right-6 -top-10 -translate-y-1/2 translate-x-4 z-10 "
                    >
                        < FaAngleRight className="text-4xl bg-gray-100 p-2 border  rounded-full cursor-pointer  " />
                    </button>
                </div>
            </div>
        </section>
    );
}