import React from 'react';
import Hero from '../components/Hero';
import PhilosophySection from '../components/PhilosophySection';
import PromiseSection from '../components/PromiseSection';
import TestimonialSection from '../components/TestimonialSection';
import ProductsSection from '../components/ProductsSection';
import ExtrasSection from '../components/ExtrasSection';

const Home: React.FC = () => {
  return (
    <div className="space-y-4">
      <Hero />
      <PhilosophySection />
      <PromiseSection />
      <TestimonialSection />
      <ProductsSection />
      <ExtrasSection />
    </div>
  );
};

export default Home;