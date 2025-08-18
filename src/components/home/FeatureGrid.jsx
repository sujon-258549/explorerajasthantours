
"use client"
import { FaBook, FaCameraRetro, FaCreditCard, FaHandHoldingHeart } from 'react-icons/fa';


const FeatureGrid = () => {
  const features = [
    {
      title: "Ultimate flexibility",
      icon: <FaCreditCard  size={40} />,
    
    },
    {
      title: "Memorable experiences",
      icon: <FaCameraRetro  size={40} />,
    
    },
    {
      title: "Quality at our core",
      icon: <FaBook  size={40} />,
    
    },
    {
      title: "Award-winning support",
      icon: <FaHandHoldingHeart  size={40} />,
     
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2  lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <div 
            key={index}
            className={`rounded-xl md:flex justify-center text-center transition-all `}
          >
            <div className={`flex justify-center  mb-4 mr-2 text-[#F59126]`}>
             <span className='text-4xl relative'> {feature.icon}</span>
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