import React from 'react';
import { ArrowRight, Star, Users, Calendar, Play } from 'lucide-react';

interface HeroProps {
  onPlanCustomTrip: () => void;
}

const Hero: React.FC<HeroProps> = ({ onPlanCustomTrip }) => {
  const categories = [
    {
      title: "BEACH",
      image: "https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      description: "Pristine coastlines"
    },
    {
      title: "NATURE",
      image: "https://images.pexels.com/photos/1174732/pexels-photo-1174732.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      description: "Lush landscapes"
    },
    {
      title: "CULTURE",
      image: "https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      description: "Ancient heritage"
    },
    {
      title: "WILDLIFE",
      image: "https://images.pexels.com/photos/631292/pexels-photo-631292.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      description: "Safari adventures"
    }
  ];

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1141853/pexels-photo-1141853.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full">
        {/* Left Content */}
        <div className="text-white">
          <div className="mb-4">
            <span className="text-sky-400 text-sm font-medium tracking-wider uppercase">Travel Website</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            NEVER STOP
            <br />
            <span className="text-sky-400">EXPLORING</span> THE
            <br />
            WORLD.
          </h1>
          
          <p className="text-lg md:text-xl mb-8 max-w-lg leading-relaxed text-gray-200">
            Discover the pearl of the Indian Ocean with personalized, family-friendly tours 
            across Sri Lanka's breathtaking landscapes and ancient cultures.
          </p>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center gap-6 mb-8 text-sm">
            <div className="flex items-center">
              <Star className="w-5 h-5 text-yellow-400 mr-2" />
              <span>4.9/5 Rating</span>
            </div>
            <div className="flex items-center">
              <Users className="w-5 h-5 text-sky-400 mr-2" />
              <span>500+ Happy Families</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-5 h-5 text-green-400 mr-2" />
              <span>15+ Years Experience</span>
            </div>
          </div>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-sky-600 hover:bg-sky-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center">
              LEARN MORE
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
            <button 
              onClick={onPlanCustomTrip}
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
            >
              PLAN CUSTOM TRIP
            </button>
          </div>
        </div>

        {/* Right Content - Category Cards */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-2 gap-4">
            {categories.map((category, index) => (
              <div 
                key={index}
                className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-2xl transform transition-all duration-300 hover:scale-105"
                style={{ height: index === 0 ? '280px' : '200px' }}
              >
                <img 
                  src={category.image} 
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold mb-1">{category.title}</h3>
                  <p className="text-sm opacity-90">{category.description}</p>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 bg-white bg-opacity-20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Play className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Page Indicator */}
      <div className="absolute bottom-8 right-8 text-white">
        <div className="text-6xl font-bold opacity-20">01</div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        <div className="w-3 h-3 bg-white rounded-full"></div>
        <div className="w-3 h-3 bg-white bg-opacity-50 rounded-full"></div>
        <div className="w-3 h-3 bg-white bg-opacity-50 rounded-full"></div>
      </div>
    </section>
  );
};

export default Hero;