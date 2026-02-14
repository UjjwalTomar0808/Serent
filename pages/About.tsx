import React from 'react';

const About: React.FC = () => {
  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-10 py-16">
      <div className="flex flex-col items-center text-center mb-16 md:mb-24">
        <span className="text-sm font-bold uppercase text-textgray mb-4">Our Story</span>
        <h1 className="text-5xl md:text-7xl font-black text-textdark tracking-tight mb-8">
          Crafting Serenity<br/>Since 1998
        </h1>
        <p className="max-w-2xl text-lg text-textgray leading-relaxed">
          At Serent, we don't just sell furniture. We curate moments of calm. Born from a desire to slow down in a fast-paced world, our designs prioritize comfort without compromising on modern aesthetics.
        </p>
      </div>

      <div className="w-full aspect-video rounded-3xl overflow-hidden shadow-luxury mb-24">
        <img 
          src="https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=2600&auto=format&fit=crop" 
          alt="Design Studio" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
           <h2 className="text-3xl md:text-4xl font-bold mb-6">Designed for Living</h2>
           <p className="text-textgray mb-6 leading-relaxed">
             We believe your home should be your sanctuary. That's why every curve, every stitch, and every fabric choice is intentional. We work with artisans who understand that true luxury lies in the details that you can feel, but not always see.
           </p>
           <p className="text-textgray leading-relaxed">
             From sustainable wood sourcing to hypoallergenic foam, we ensure that our products are kind to you and the planet.
           </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
           <img src="https://images.unsplash.com/photo-1594056985473-b32876610089?q=80&w=800&auto=format&fit=crop" className="rounded-2xl w-full h-64 object-cover" alt="Detail 1" />
           <img src="https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=800&auto=format&fit=crop" className="rounded-2xl w-full h-64 object-cover mt-8" alt="Detail 2" />
        </div>
      </div>
    </div>
  );
};

export default About;