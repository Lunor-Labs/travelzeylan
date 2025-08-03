import React from 'react';
import { Award, Shield, Heart, Users, MapPin, Clock } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Award className="w-8 h-8 text-sky-600" />,
      title: "Expert Local Guides",
      description: "Our certified guides bring 15+ years of experience and deep cultural knowledge to every tour."
    },
    {
      icon: <Shield className="w-8 h-8 text-green-600" />,
      title: "Safe & Reliable",
      description: "Licensed tour operator with comprehensive insurance and safety protocols for worry-free travel."
    },
    {
      icon: <Heart className="w-8 h-8 text-red-500" />,
      title: "Family-Friendly",
      description: "Specially designed experiences that cater to families with children of all ages."
    },
    {
      icon: <Users className="w-8 h-8 text-purple-600" />,
      title: "Personalized Service",
      description: "Customizable itineraries tailored to your interests, budget, and travel style."
    }
  ];

  const stats = [
    { number: "500+", label: "Happy Customers" },
    { number: "15+", label: "Years Experience" },
    { number: "50+", label: "Destinations" },
    { number: "4.9", label: "Average Rating" }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <div className="mb-8">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Your Trusted Sri Lanka Travel Partner
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                For over 15 years, TravelZeylan has been creating unforgettable Sri Lankan adventures 
                for German families. We combine authentic cultural experiences with modern comfort 
                and safety standards.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our deep local knowledge, established partnerships, and commitment to personalized 
                service ensure that every journey becomes a treasured family memory.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image and Stats */}
          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop"
              alt="Sri Lankan temple"
              className="rounded-2xl shadow-2xl w-full"
            />
            
            {/* Stats Overlay */}
            <div className="absolute -bottom-8 left-8 right-8 bg-white rounded-xl shadow-xl p-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-sky-600">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Trusted & Certified</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="bg-gray-100 px-6 py-3 rounded-lg">
              <span className="font-semibold text-gray-700">Licensed Tour Operator</span>
            </div>
            <div className="bg-gray-100 px-6 py-3 rounded-lg">
              <span className="font-semibold text-gray-700">IATA Certified</span>
            </div>
            <div className="bg-gray-100 px-6 py-3 rounded-lg">
              <span className="font-semibold text-gray-700">TripAdvisor Excellence</span>
            </div>
            <div className="bg-gray-100 px-6 py-3 rounded-lg">
              <span className="font-semibold text-gray-700">Government Approved</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;