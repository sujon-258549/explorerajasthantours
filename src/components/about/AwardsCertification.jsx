import { FaAward } from "react-icons/fa";
import { MdAssignmentTurnedIn, MdMenu } from "react-icons/md";

export default function AwardsCertification() {
  return (
    <div className="container">
      <section className="py-16 bg-white text-center ">
        {/* Title */}
        <h2 className="text-3xl font-bold mb-4">Awards & Certification</h2>
        <p className="max-w-3xl mx-auto text-gray-600 text-sm leading-relaxed mb-12">
          Quality and trust are the backbone of our business, along with our other
          core values. dignissim ipsumodio scelerisque felis egetese ore
          euismodivamus blandit vehicula suorbi dsteiqcondimentum tincidunt dui
          vitae. Egeteuis mod quis neqemporodn porta dignissim ipsumodio
          scelerisque felis eget euismod purus quam atncrunec utdui idpurus
          elementum rutrum et rutrum sapamus.
        </p>

        {/* Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto mb-12">
          {/* Card 1 */}
          <div className="flex flex-col items-center">
            <div className="bg-orange-500 text-white p-4 rounded-full mb-4">
              <FaAward className="text-4xl" />
            </div>
            <h3 className="font-semibold text-lg">
              Certified travel Service–Quality System
            </h3>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-center">
            <div className="bg-orange-500 text-white p-4 rounded-full mb-4">
              <MdAssignmentTurnedIn className="text-4xl" />
            </div>
            <h3 className="font-semibold text-lg">Authorized By Tourist Board</h3>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-center">
            <div className="bg-orange-500 text-white p-4 rounded-full mb-4">
              <MdMenu className="text-4xl" />
            </div>
            <h3 className="font-semibold text-lg">
              Member of the Travel Industry Association
            </h3>
          </div>
        </div>

        {/* Rajasthan Tourism Logo */}
        <div className="flex flex-col items-center -mb-32">
          <img
            src="/rajastan.jpg"
            alt="Rajasthan Tourism Logo"
            className="w-full mb-6 md:px-20 lg:px-60"
          />

        </div>
      </section>
    </div>
  );
}
