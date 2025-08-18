// components/TourCard.js
import services from '../services/tours.json';
import Link from 'next/link';

export default function Services() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl md:text-5xl font-bold text-center md:my-16 my-8">Available Tours</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {services.map((tour) => (
          <div 
            key={tour.id}
            className="flex flex-col rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 bg-white h-full"
          >
            {/* Image Section */}
            <div className="relative h-48 w-full">
              <img
                src={tour.image}
                alt={tour.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            
            {/* Content Section */}
            <div className="p-6 flex flex-col flex-grow">
              {/* Header with title and duration */}
              <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-800">{tour.title}</h2>
                <p className="text-gray-500 text-sm mt-1">Duration: {tour.duration}</p>
              </div>
              
              {/* Description */}
              <div className="mb-6 flex-grow">
                <p className="text-gray-600 text-sm line-clamp-3">{tour.description}</p>
              </div>
              
              {/* Footer with price and CTA */}
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-gray-900">${tour.price}</span>
                <Link
                  href={`/services/${tour.id}`}
                  className="px-4 py-2 bg-[#F59126] text-white text-sm font-medium rounded-md  transition-colors duration-200"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}