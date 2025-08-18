import React from 'react';

const Banner = () => {
    return (
        <div className=' container '>
            <img src="/about-banner.jpg" alt="" className=' mt-10 md:mt-20 rounded-md  h-[250px] md:h-[250px] lg:h-[340px] w-full object-cover' />
            <div>

                {/* Main Content */}
                <div className="max-w-5xl mx-auto px-6 py-12">
                    <section className="mb-16">
                        <h2 className="text-3xl font-bold text-gray-800 mb-6">About Us</h2>
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="">
                                <p className="text-gray-700 mb-4">
                                    From the peak of the Himalayas in the north to the depth of the beaches in south India is signalized by various culture, diverse festival and historical monuments which are exceptional. One can also experience the variety of delicious food as like the different culture of India, every state or culture has its own copyright sweets and dishes.
                                </p>
                                <p className="text-gray-700 mb-4">
                                    India is the land of mystery, there are mighty rivers, dense forest, huge forts, bustling cities, balmy beaches and deserts. That's why India is the major hub around the world for tourists and there is nothing surprising in it. This huge country is filled with interesting and exciting places to explore and visit.
                                </p>
                                <p className="text-gray-700">
                                    Every Indian city has a different culture and they offer something new which is enjoyable. Golden India Travels takes the honour to make you get that incredible experience of this astonishing country. If someone wants to give a classic introduction to incredible India then the best example is golden triangle tour which is a fusion of three cities tour. This tour package covers three pre-eminent cities of India: Delhi, Agra and Jaipur for tourists.
                                </p>
                            </div>

                        </div>
                    </section>

                    <section className="mb-6">
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-white">
                                <h3 className="text-xl font-semibold  mb-3">Why choose us</h3>
                                <p className="text-gray-700">
                                    Many choose our tours because it makes travel so much easier. We will manage the tour according to your needs and budget. We aim to provide you with all the good quality and excellent services. We have dedicated staff with deeply knowledge of tourism field and our friendly and approachable staffs have extensive regional knowledge we have own fleet transport and well educated drivers with excellent knowledge of historical monuments.
                                </p>
                            </div>
                            <div className="bg-white">
                                <h3 className="text-xl font-semibold  mb-3">Safety Is the Priority
                                </h3>
                                <p className="text-gray-600">
                                    Many choose our tours because it makes travel so much easier. We will manage the tour according to your needs and budget. We aim to provide you with all the good quality and excellent services. We have dedicated staff with deeply knowledge of tourism field and our friendly and approachable staffs have extensive regional knowledge we have own fleet transport and well educated drivers with excellent knowledge of historical monuments.
                                </p>
                            </div>
                        </div>
                    </section>

                </div>
            </div>
        </div>
    );
};

export default Banner;