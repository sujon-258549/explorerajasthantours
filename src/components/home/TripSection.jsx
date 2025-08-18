import React from 'react';
import { FaStar, FaRupeeSign } from 'react-icons/fa';
import { MdOutlineFavoriteBorder, MdOutlineAccessTime, MdCurrencyRupee } from 'react-icons/md';
import testimonials from './testimonials.json'; // Import the JSON file

const TripSection = () => {
    return (
        <div className='bg-gray-100 pt-10 md:pt-20 pb-10 md:pb-20'>
            <section className="container">
                <h2 className="text-3xl md:text-4xl text-center font-bold  mb-16 text-black">Get inspired for your next trip</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {testimonials.map((testimonial) => (
                        <div key={testimonial.id} className="rounded-2xl border overflow-hidden flex flex-col">
                            <div className="relative">
                                <a href="#">
                                    <img
                                        className="w-full h-[200px] object-cover"
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                    />
                                    <img
                                        src={testimonial.userImage}
                                        className='rounded-full absolute right-5 w-10 -bottom-5 z-40 border-2 border-white'
                                        alt="User"
                                    />
                                    <div className="hover:bg-transparent transition duration-300 absolute bottom-0 top-0 right-0 left-0 bg-gray-900 opacity-25"></div>
                                </a>
                                <a href="#!">
                                    <div className="text-xs absolute top-0 right-0 px-4 py-2 text-white mt-3 mr-3 transition duration-500 ease-in-out">
                                        <MdOutlineFavoriteBorder className='text-[30px] hover:text-red-500' />
                                    </div>
                                </a>
                            </div>
                            <div className="px-6 pt-4 mb-auto">
                                <a
                                    href="#"
                                    className="font-bold text-xl hover:text-indigo-600 transition duration-500 ease-in-out inline-block mb-2"
                                >
                                    {testimonial.name.slice(0, 20)}
                                </a>
                                <div className="flex items-center mb-4 gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <FaStar
                                            key={i}
                                            className={`text-${i < Math.round(testimonial.rating) ? 'yellow-500' : 'gray-300'}`}
                                        />
                                    ))}
                                    <span className="ml-2 text-sm font-medium">
                                        {testimonial.rating} ({testimonial.reviews})
                                    </span>
                                </div>
                            </div>
                            <div className=' border-t mx-5'></div>
                            <div className="px-6 py-3 flex flex-row items-center justify-between">

                                <div className='flex gap-1 items-center'>
                                    <MdOutlineAccessTime />
                                    <span>{testimonial.day} Day{testimonial.day > 1 ? 's' : ''}</span>
                                </div>
                                <div className='flex gap-1 items-center'>
                                    <FaRupeeSign className='text-yellow-500 font-bold' /> <span className='text-gray-500'>
                                        form
                                    </span>
                                    <span className='text-[16px] font-semibold'>{testimonial.price.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default TripSection;