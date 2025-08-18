export default function SpecialOffers() {
    return (
        <section className=" container">
            <div className="rounded-2xl overflow-hidden shadow-lg border">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* Left Image */}
                    <div className="relative md:h-[300px] h-50px">
                        <img
                            src="/spacial-offer.png" // replace with your image path
                            alt="Desert with camels"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Right Content */}
                    <div className="flex flex-col items-start justify-center p-8 space-y-4 bg-white">
                        <h2 className="text-3xl font-bold text-gray-900">
                            Get special offers, and more from ERT
                        </h2>
                        <p className="text-lg text-gray-600">
                            Contact us to see secret deals prices drop the moment you sign up!
                        </p>

                    </div>
                </div>
            </div>
        </section>
    );
}
