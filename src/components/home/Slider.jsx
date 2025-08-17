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
        image: "https://1.bp.blogspot.com/-Ir8eienXMt0/XSRTmKiRhfI/AAAAAAAAIi0/L4VQYFWw31ADz2mfos9qA7hRjE_AgMDhgCLcBGAs/s1600/blog%2Bpost%2Bcopy.png",
    },
    {
        id: 2,
        image: "https://scontent.fspd3-1.fna.fbcdn.net/v/t39.30808-6/408908295_755257543298923_7549811742622662495_n.jpg",
    },
    {
        id: 3,
        image: "https://waltonbd.com/image/catalog/home-page/slider/worldwide-web-view.jpg",
    },
    {
        id: 4,
        image: "https://waltonbd.com/image/catalog/category-banner/television/hotel-mode.jpg",
    },
    {
        id: 5,
        image: "https://waltonbd.com/image/catalog/home-page/full-block/tamarind-desktop.jpg",
    },
    {
        id: 6,
        image: "https://www.bashundharafood.com/assets/upload/wallpaper_1597834039.jpg",
    },
    {
        id: 7,
        image: "https://scontent.fspd3-1.fna.fbcdn.net/v/t39.30808-6/308720333_478147037659339_2772688781300100999_n.jpg",
    },
    {
        id: 8,
        image: "https://www.shahcement.com/storage/backend.pages/yWE255hcV7rMRaXRIhtJQKmtpLfQeJcOlHnTUfDw.jpg",
    },
    {
        id: 9,
        image: "https://www.shahcement.com/storage/backend.pages/jyYfaW1lCGa8ERT63LVh9vmImMgt06ESkzoUgRoy.jpg",
    },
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