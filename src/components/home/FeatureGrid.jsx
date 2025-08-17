
"use client"
import { FaBook, FaCameraRetro, FaCreditCard, FaHandHoldingHeart } from 'react-icons/fa';


const FeatureGrid = () => {
  const features = [
    {
      title: "Ultimate flexibility",
      icon: <FaCreditCard  size={32} />,
    
    },
    {
      title: "Memorable experiences",
      icon: <FaCameraRetro  size={32} />,
    
    },
    {
      title: "Quality at our core",
      icon: <FaBook  size={32} />,
    
    },
    {
      title: "Award-winning support",
      icon: <FaHandHoldingHeart  size={32} />,
     
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <div 
            key={index}
            className={`rounded-xl flex  text-center transition-all hover:scale-105 hover:shadow-lg ${feature.bg}`}
          >
            <div className={`flex justify-center mb-4 mr-2 text-[#F59126]`}>
              {feature.icon}
            </div>
            <h3 className="text-xl font-semibold text-gray-800">
              {feature.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureGrid