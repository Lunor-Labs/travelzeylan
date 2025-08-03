import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Tours from './components/Tours';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomTripModal from './components/CustomTripModal';

function App() {
  const [isCustomTripModalOpen, setIsCustomTripModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero onPlanCustomTrip={() => setIsCustomTripModalOpen(true)} />
      <Tours />
      <About />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
      <CustomTripModal 
        isOpen={isCustomTripModalOpen}
        onClose={() => setIsCustomTripModalOpen(false)}
      />
    </div>
  );
}

export default App;