"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import SearchBar from "./SearchBar";

const slides = [
    {
        id: 1,
        image: "/slider1.jpg",
    },
    {
        id: 2,
        image: "/slider2.jpg",
    },
    {
        id: 3,
        image: "/slider3.jpg",
    },
    {
        id: 4,
        image: "/slider4.jpg",
    }
    
];

export default function ImageSlider() {
    return (
        <Swiper
            effect="fade"
            loop={true}
            autoplay={{
                delay: 5000,
                disableOnInteraction: false,
            }}
            pagination={{
                dynamicBullets: true,
                clickable: true,
            }}
            modules={[Autoplay, Pagination, Navigation, EffectFade]}
            className="w-full h-full"
        >
            {slides.map((slide) => (
                <SwiperSlide key={slide.id}>
                    <div
                        className="w-full h-full bg-cover bg-center slider"
                        style={{
                            backgroundImage: `url('${slide.image}')`,
                            height: "500px" // Set your preferred height
                        }}
                    >

                        <div className=" h-full pt-16 lg:pt-28 recommended-content ">
                       
                            <SearchBar />
                        </div>
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
}