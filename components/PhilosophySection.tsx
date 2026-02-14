import React from 'react';
import { IconBtn } from './ui/IconBtn';
import { CategoryCardProps } from '../types';

const CategoryCard: React.FC<CategoryCardProps> = ({ index, title, description, variant }) => {
  const bgColors = {
    beige: 'bg-beige text-textdark',
    white: 'bg-white text-textdark',
    black: 'bg-black text-white',
  };

  const btnVariant = variant === 'black' ? 'light' : 'dark';
  const descColor = variant === 'black' ? 'text-gray-300' : 'text-textgray';

  return (
    <div className={`${bgColors[variant]} p-6 md:p-8 rounded-3xl flex flex-col justify-between aspect-square transition-transform hover:-translate-y-1 duration-300 shadow-sm`}>
      <div className="flex justify-between items-start">
        <span className="text-xs font-medium opacity-60">{index}</span>
        <IconBtn variant={btnVariant} />
      </div>
      <div>
        <h3 className="text-lg md:text-xl font-bold mb-2">{title}</h3>
        <p className={`text-xs md:text-sm leading-relaxed ${descColor}`}>
          {description}
        </p>
      </div>
    </div>
  );
};

const PhilosophySection: React.FC = () => {
  return (
    <section className="w-full px-4 md:px-10 max-w-screen-2xl mx-auto py-16 md:py-24">
      {/* Header Text Area */}
      <div className="flex flex-col md:flex-row mb-16 md:mb-24 gap-8 md:gap-16">
        <div className="w-full md:w-1/3">
          <span className="text-sm font-semibold text-textdark uppercase tracking-wide">The Plush Philosophy</span>
        </div>
        <div className="w-full md:w-2/3">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-textdark leading-tight tracking-tight mb-6">
            We believe that comfort isn't a luxury, it's essential. Our philosophy is simple. <span className="text-gray-400">To create seating that invites you to stay a while, to lose yourself in a good book, to enjoy meaningful conversations, and simply to be.</span>
          </h2>
        </div>
      </div>

      {/* Complex Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">
        
        {/* Left Large Card - Find Your Plush */}
        <div className="relative rounded-3xl overflow-hidden bg-white shadow-luxury min-h-[500px] group">
          <div className="absolute top-0 left-0 w-full p-8 md:p-10 z-10 bg-gradient-to-b from-white/90 to-transparent">
             <div className="max-w-md">
                <h3 className="text-3xl font-bold text-textdark mb-4">Find Your Plush</h3>
                <p className="text-sm text-textgray leading-relaxed max-w-xs">
                  Discover deep-seated sofas perfect for curling up with a loved one. Indulge in oversized armchairs that envelop you in comfort.
                </p>
             </div>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1550226891-ef816aed4a98?q=80&w=2000&auto=format&fit=crop" 
            alt="Cozy armchair details" 
            className="absolute inset-0 w-full h-full object-cover mt-24 md:mt-0 transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        {/* Right 2x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          <CategoryCard 
            index="01"
            title="The Embrace"
            description="Deep-seated sofas perfect for curling up with a loved one."
            variant="beige"
          />
          <CategoryCard 
            index="02"
            title="The Cloud"
            description="Oversized armchairs that envelop you in comfort."
            variant="white"
          />
           <CategoryCard 
            index="03"
            title="The Perch"
            description="Stylish ottomans that offer a footrest or extra seating."
            variant="white"
          />
           <CategoryCard 
            index="04"
            title="The Conversation Starter"
            description="Modular seating that adapts to your space and social needs."
            variant="black"
          />
        </div>

      </div>
    </section>
  );
};

export default PhilosophySection;