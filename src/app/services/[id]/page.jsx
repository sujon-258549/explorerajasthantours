// pages/tours/[id].js
import services from '../../../components/services/tours.json';

const TourDetails = ({ params }) => {
  const { id } = params;
  const tour = services.find((tour) => tour.id.toString() === id);

  if (!tour) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-3xl font-bold text-red-500 mb-4">Tour Not Found</h1>
        <p className="text-gray-600">The tour you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-white mt-10 md:mt-16 rounded-xl shadow-lg overflow-hidden">
        {/* Tour Image */}
        <div className="relative h-80 w-full">
          <img
            src={tour.image}
            alt={tour.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
            <h1 className="text-3xl font-bold text-white">{tour.title}</h1>
          </div>
        </div>

        {/* Tour Details */}
        <div className="p-6 space-y-4">
          <div className="flex justify-between items-center">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
              {tour.duration}
            </span>
            <span className="text-2xl font-bold text-gray-900">
              ${tour.price}
              <span className="text-sm font-normal text-gray-500"> / person</span>
            </span>
          </div>

          <p className="text-gray-700 leading-relaxed">{tour.description}</p>

          <div className="pt-4">
            <button className="w-full bg-[#F59126] text-white font-medium py-3 px-4 rounded-lg transition duration-300">
              Book This Tour
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourDetails;