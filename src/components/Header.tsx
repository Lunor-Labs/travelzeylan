import React, { useState } from 'react';
import { Menu, X, MapPin } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <MapPin className="w-8 h-8 text-white mr-3" />
            <h1 className="text-2xl font-bold text-white">TravelZeylan</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-white hover:text-sky-300 font-medium transition-colors">Home</a>
            <a href="#tours" className="text-white hover:text-sky-300 font-medium transition-colors">Tours</a>
            <a href="#about" className="text-white hover:text-sky-300 font-medium transition-colors">About</a>
            <a href="#gallery" className="text-white hover:text-sky-300 font-medium transition-colors">Gallery</a>
            <a href="#contact" className="text-white hover:text-sky-300 font-medium transition-colors">Contact</a>
            <button className="bg-white bg-opacity-20 backdrop-blur-sm text-white px-6 py-2 rounded-lg hover:bg-opacity-30 transition-all font-medium border border-white border-opacity-30">
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-sky-300 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 bg-black bg-opacity-50 backdrop-blur-sm rounded-lg mt-2">
            <div className="flex flex-col space-y-3 pt-4">
              <a href="#home" className="text-white hover:text-sky-300 font-medium transition-colors px-4">Home</a>
              <a href="#tours" className="text-white hover:text-sky-300 font-medium transition-colors px-4">Tours</a>
              <a href="#about" className="text-white hover:text-sky-300 font-medium transition-colors px-4">About</a>
              <a href="#gallery" className="text-white hover:text-sky-300 font-medium transition-colors px-4">Gallery</a>
              <a href="#contact" className="text-white hover:text-sky-300 font-medium transition-colors px-4">Contact</a>
              <button className="bg-white bg-opacity-20 text-white px-6 py-2 rounded-lg hover:bg-opacity-30 transition-colors font-medium mt-2 mx-4">
                Book Now
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;