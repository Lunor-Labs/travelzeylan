import React from 'react';
import { X, Clock, Users, MapPin, Star, Calendar, Shield, Heart } from 'lucide-react';
import { Tour } from '../data/tours';

interface TourDetailModalProps {
  tour: Tour | null;
  isOpen: boolean;
  onClose: () => void;
}

const TourDetailModal: React.FC<TourDetailModalProps> = ({ tour, isOpen, onClose }) => {
  if (!isOpen || !tour) return null;

  const itinerary = [
    { day: 1, title: "Arrival in Colombo", description: "Airport pickup, city tour, welcome dinner" },
    { day: 2, title: "Colombo to Kandy", description: "Temple of the Tooth, cultural show, local markets" },
    { day: 3, title: "Kandy Exploration", description: "Botanical gardens, spice garden, traditional crafts" },
    { day: 4, title: "Kandy to Sigiriya", description: "Ancient rock fortress, village tour, sunset views" },
    { day: 5, title: "Safari Adventure", description: "Minneriya National Park, elephant gathering" }
  ];

  const inclusions = [
    "Professional English-speaking guide",
    "All accommodation (4-star hotels)",
    "Daily breakfast and selected meals",
    "Private air-conditioned vehicle",
    "All entrance fees and permits",
    "Airport transfers",
    "24/7 support hotline"
  ];

  const exclusions = [
    "International flights",
    "Travel insurance",
    "Personal expenses",
    "Tips and gratuities",
    "Alcoholic beverages",
    "Optional activities"
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="relative">
          <img 
            src={tour.image} 
            alt={tour.title}
            className="w-full h-64 object-cover rounded-t-2xl"
          />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-white bg-opacity-90 rounded-full p-2 hover:bg-opacity-100 transition-all"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="absolute bottom-4 left-4">
            <span className="bg-sky-600 text-white px-3 py-1 rounded-full text-sm font-medium">
              {tour.category}
            </span>
          </div>
        </div>

        <div className="p-8">
          {/* Title and Rating */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{tour.title}</h2>
              <div className="flex items-center">
                <div className="flex items-center mr-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-5 h-5 ${i < Math.floor(tour.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                    />
                  ))}
                  <span className="ml-2 text-gray-600">{tour.rating} ({Math.floor(Math.random() * 50) + 20} reviews)</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-sky-600">€{tour.price}</div>
              <div className="text-gray-500">per person</div>
            </div>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 p-6 bg-gray-50 rounded-xl">
            <div className="flex items-center">
              <Clock className="w-5 h-5 text-sky-600 mr-3" />
              <div>
                <div className="font-semibold">Duration</div>
                <div className="text-gray-600">{tour.duration}</div>
              </div>
            </div>
            <div className="flex items-center">
              <Users className="w-5 h-5 text-sky-600 mr-3" />
              <div>
                <div className="font-semibold">Group Size</div>
                <div className="text-gray-600">{tour.groupSize}</div>
              </div>
            </div>
            <div className="flex items-center">
              <MapPin className="w-5 h-5 text-sky-600 mr-3" />
              <div>
                <div className="font-semibold">Destinations</div>
                <div className="text-gray-600">{tour.destinations}</div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">About This Tour</h3>
            <p className="text-gray-700 leading-relaxed mb-4">{tour.description}</p>
            <p className="text-gray-700 leading-relaxed">
              This carefully crafted itinerary combines the best of Sri Lanka's cultural heritage, 
              natural beauty, and authentic experiences. Our expert local guides will ensure you 
              discover hidden gems while enjoying comfortable accommodations and seamless logistics.
            </p>
          </div>

          {/* Sample Itinerary */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Sample Itinerary</h3>
            <div className="space-y-4">
              {itinerary.map((item, index) => (
                <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
                  <div className="bg-sky-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm mr-4 flex-shrink-0">
                    {item.day}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Inclusions & Exclusions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Shield className="w-5 h-5 text-green-600 mr-2" />
                What's Included
              </h3>
              <ul className="space-y-2">
                {inclusions.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">What's Not Included</h3>
              <ul className="space-y-2">
                {exclusions.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Why Choose This Tour */}
          <div className="mb-8 p-6 bg-gradient-to-r from-sky-50 to-blue-50 rounded-xl">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Heart className="w-5 h-5 text-red-500 mr-2" />
              Why Choose This Tour
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start">
                <Calendar className="w-5 h-5 text-sky-600 mr-3 mt-1" />
                <div>
                  <div className="font-semibold">Flexible Dates</div>
                  <div className="text-gray-600 text-sm">Available year-round with seasonal highlights</div>
                </div>
              </div>
              <div className="flex items-start">
                <Users className="w-5 h-5 text-sky-600 mr-3 mt-1" />
                <div>
                  <div className="font-semibold">Small Groups</div>
                  <div className="text-gray-600 text-sm">Intimate experiences with personalized attention</div>
                </div>
              </div>
              <div className="flex items-start">
                <Shield className="w-5 h-5 text-sky-600 mr-3 mt-1" />
                <div>
                  <div className="font-semibold">Safety First</div>
                  <div className="text-gray-600 text-sm">Comprehensive insurance and safety protocols</div>
                </div>
              </div>
              <div className="flex items-start">
                <Heart className="w-5 h-5 text-sky-600 mr-3 mt-1" />
                <div>
                  <div className="font-semibold">Local Impact</div>
                  <div className="text-gray-600 text-sm">Supporting local communities and conservation</div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="flex-1 bg-sky-600 text-white py-4 rounded-lg hover:bg-sky-700 transition-colors font-semibold text-lg">
              Book This Tour
            </button>
            <button className="flex-1 border-2 border-sky-600 text-sky-600 hover:bg-sky-600 hover:text-white py-4 rounded-lg transition-colors font-semibold text-lg">
              Customize This Tour
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourDetailModal;