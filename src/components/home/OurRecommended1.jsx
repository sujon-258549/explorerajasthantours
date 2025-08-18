"use client"
import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { FaAngleLeft, FaAngleRight, FaRupeeSign, FaStar } from 'react-icons/fa';
import { MdOutlineAccessTime, MdOutlineFavoriteBorder } from "react-icons/md";

import './swiper.css'
export default function OurRecommended1() {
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
      image: "/R3.png",
      rating: 5,
      price: 644,
      day: 3
    },
    {
      id: 2,
      name: "Sarah Williams",
      content: `As a cultural anthropologist, I've worked with many tour operators, but none compare to Explore Rajasthan's depth of knowledge and authentic connections. Their guides aren't just reciting scripts - they're true cultural ambassadors who facilitated meaningful interactions I couldn't have accessed independently. In Jaisalmer, they arranged for me to document the dying art of Manganiyar folk music by connecting me with master musicians in their homes. 

The highlight was a specially curated textile trail where I met eighth-generation block printers, natural dyers, and embroidery artisans across five villages. The team even organized a hands-on workshop with a national-award-winning craftsman in Bagru. When I expressed interest in traditional architecture, they completely redesigned our route to include lesser-known stepwells and havelis off the tourist circuit. 

Their logistical precision enabled me to maximize fieldwork time - vehicles always arrived early, accommodations were strategically located near research sites, and they even prepared digital archives of local legends for my reference. What could have been a superficial tour became a profound cultural immersion, yielding material for three academic papers and countless treasured memories.`,
      role: "Cultural Explorer",
      image: "/R2.png",
      rating: 4,
      price: 144,
       day: 7
    },
    {
      id: 3,
      name: "Raj Patel",
      content: `Having reviewed over 200 travel companies for my blog 'Wanderlust Diaries', I can confidently state Explore Rajasthan Tours sets the gold standard for experiential travel in India. Their itineraries transcend typical tourist trails to deliver genuinely transformative experiences. I'll never forget my birthday surprise - a private dinner in Jaipur's Panna Meena ka Kund stepwell, illuminated by thousands of diyas, with traditional Kathak dancers performing under the moonlight. 

Their team's insider knowledge unlocked doors no regular tourist could access. I interviewed fourth-generation jewelers in Johari Bazaar, learned royal recipes from a former palace chef, and even participated in a local cricket match in a desert village. When I mentioned my passion for photography, they arranged golden-hour access to normally crowded sites and connected me with local photography mentors. 

What impressed me most was their sustainability commitment - they actively support community tourism initiatives and have eliminated single-use plastics from all operations. My two-week journey with them yielded enough unique content for six months of blog posts and fundamentally changed how I experience my own cultural heritage. Their blend of luxury and authenticity creates the perfect balance for discerning travelers.`,
      role: "Travel Blogger",
      image: "/R1.png",
      rating: 5,
      price: 155,
       day: 9
    },

  ];



  return (
    <section className=' my-5 md:my-12 py-12 mx-5 lg:mx-0 '>

      <div className=" container  relative">
        <h2 className="text-3xl md:text-4xl font-bold  mb-16 text-black">Recommended for you</h2>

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
              1024: { slidesPerView: 2 },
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
                <div className="rounded-2xl border overflow-hidden  mb-5 flex flex-col">
                  <a href="#" />
                  <div className="relative">
                    <a href="#">
                      <img
                        className="w-full h-[300px]"
                        src={testimonial.image}
                        alt="Sunset in the mountains"
                      />
                      <img src="/user.png" className='rounded-full absolute right-5 w-10 -bottom-4 z-40' alt="" />
                      <div className="hover:bg-transparent transition duration-300 absolute bottom-0 top-0 right-0 left-0 bg-gray-900 opacity-25"></div>
                    </a>
                    <a href="#!">
                      <div className="text-xs absolute top-0 right-0  px-4 py-2 text-white mt-3 mr-3   transition duration-500 ease-in-out">
                        <MdOutlineFavoriteBorder className='text-[30px]' />

                      </div>
                    </a>
                  </div>
                  <div className="px-6 py-4 mb-auto">
                    <a
                      href="#"
                      className="font-bold text-xl  hover:text-indigo-600 transition duration-500 ease-in-out inline-block mb-2"
                    >
                      {testimonial.name}
                    </a>
                    <p className="text-gray-500 mt-4 text-sm flex items-center gap-2">
                      <FaStar className='text-xl text-yellow-600' /> <span className='font-bold text-black text-[18px]'>{testimonial.rating}</span> <span className='ml-1.5'> (6 Review)</span>
                    </p>
                  </div>
                  <div className='my-5 border-t mx-5'>

                  </div>
               
                  <div className="px-6 py-3 flex  flex-row items-center justify-between">

                    <div className='flex gap-2 items-center'>
                      <FaRupeeSign /> <span className='text-[18px] font-semibold'>{testimonial.price}</span>
                    </div>
                    <div className='flex gap-1 items-center'>
                     <MdOutlineAccessTime /> <span className=''>{testimonial.day}Day</span>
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
            < FaAngleLeft  className="text-4xl bg-gray-100 p-2 border  rounded-full cursor-pointer  " />
          </button>
          <button
            ref={navigationNextRef}
            className="absolute  right-6 -top-10 -translate-y-1/2 translate-x-4 z-10 "
          >
            < FaAngleRight    className="text-4xl bg-gray-100 p-2 border  rounded-full cursor-pointer  " />
          </button>
        </div>
      </div>
    </section>
  );
}