import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BusinessInfo from './components/BusinessInfo';
import Services from './components/Services';
import FeaturedWork from './components/FeaturedWork';
import Products from './components/Products';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import './index.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <BusinessInfo />
      <Services />
      <FeaturedWork />
      <Products />
      <Testimonials />
      <Contact />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
