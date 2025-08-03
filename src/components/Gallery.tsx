import React from 'react';
import { images } from '../data/gallery';

const Gallery = () => {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Glimpses of Paradise
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the diverse beauty of Sri Lanka through our lens - from misty mountains 
            to golden beaches, ancient temples to vibrant markets.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div 
              key={index}
              className={`relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 ${
                index % 7 === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
              }`}
            >
              <img 
                src={image.url} 
                alt={image.title}
                className="w-full h-full object-cover"
                style={{ minHeight: index % 7 === 0 ? '400px' : '250px' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-bold text-lg">{image.title}</h3>
                  <p className="text-sm opacity-90">{image.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-sky-600 text-white hover:bg-sky-700 px-8 py-3 rounded-lg font-semibold transition-colors">
            View Full Gallery
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;