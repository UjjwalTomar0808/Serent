import React, { useState, useEffect } from 'react';

const slides = [
  {
    image: "https://images.unsplash.com/photo-1567016432779-094069958ea5?q=80&w=2680&auto=format&fit=crop",
    title: "Sink Into Serenity",
    subtitle: "Discover Plush Living",
    alt: "Plush grey sofa"
  },
  {
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=2600&auto=format&fit=crop",
    title: "Elevate Your Sanctuary",
    subtitle: "Timeless Comfort Designed for You",
    alt: "Modern white sofa"
  },
  {
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2600&auto=format&fit=crop",
    title: "The Art of Relaxation",
    subtitle: "Handcrafted for Life's Best Moments",
    alt: "Green velvet sofa"
  }
];

const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full px-4 md:px-10 max-w-screen-2xl mx-auto pb-16 pt-4">
      {/* Main Headline - Fixed */}
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-textdark tracking-tighter mb-8 md:mb-12 transition-all duration-500">
        {slides[current].title}
      </h1>
      
      <div className="relative w-full aspect-[4/3] md:aspect-[16/8] rounded-3xl overflow-hidden shadow-luxury bg-gray-100 group">
        
        {/* Slides */}
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            <img 
              src={slide.image} 
              alt={slide.alt} 
              className={`w-full h-full object-cover transition-transform duration-[8000ms] ease-out ${index === current ? 'scale-110' : 'scale-100'}`}
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          </div>
        ))}

        {/* Text Overlay */}
        <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 max-w-2xl z-20">
           <div className="relative">
             {slides.map((slide, index) => (
               <h2 
                 key={index}
                 className={`text-3xl md:text-5xl font-bold text-white drop-shadow-lg transition-all duration-1000 transform
                   ${index === current ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 absolute top-0 left-0'}
                 `}
               >
                 {slide.subtitle}
               </h2>
             ))}
           </div>
        </div>
        
        {/* Interactive Dots */}
        <div className="absolute top-8 right-8 flex gap-2 z-30">
            {slides.map((_, index) => (
              <button 
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-2 rounded-full backdrop-blur-md transition-all duration-500 ease-out shadow-sm
                  ${index === current ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;