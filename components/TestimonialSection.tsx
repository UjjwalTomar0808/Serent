import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const TestimonialSection: React.FC = () => {
  return (
    <section className="w-full px-4 md:px-10 max-w-screen-2xl mx-auto py-16 md:py-24">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-textdark">Words From The Cloud</h2>
      <p className="text-xs text-textgray text-right w-full mb-12 max-w-4xl ml-auto hidden md:block">
        Hear from our customers about how our<br /> seating has transformed their living spaces.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Image Side */}
        <div className="w-full h-[500px] md:h-[600px] rounded-3xl overflow-hidden relative">
          <img 
            src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1000&auto=format&fit=crop" 
            alt="Sarah J Customer" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text Side */}
        <div className="flex flex-col justify-center px-4 md:px-12 h-full">
           <div className="mb-8">
             {/* Quote Icon Graphic */}
             <div className="flex gap-2 mb-8 opacity-30">
               <div className="w-4 h-12 bg-textdark skew-x-[-15deg]"></div>
               <div className="w-4 h-12 bg-textdark skew-x-[-15deg]"></div>
             </div>
             
             <blockquote className="text-2xl md:text-4xl font-medium leading-snug tracking-tight text-textdark mb-10">
               I was initially drawn to the unique design, but it's the comfort that truly sold me. Sinking into this sofa feels like a warm hug. The craftsmanship is exceptional, and I can tell it's built to last.
             </blockquote>

             <div className="flex items-end justify-between">
                <div>
                   <h4 className="text-xl font-bold text-textdark">Sarah J</h4>
                   <p className="text-sm text-textgray mb-4">Homeowner</p>
                   {/* Dots */}
                   <div className="flex gap-2">
                     <div className="w-6 h-2 bg-textgray rounded-full"></div>
                     <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                     <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                   </div>
                </div>

                <div className="flex gap-3">
                   <button className="w-12 h-12 rounded-full bg-beige flex items-center justify-center hover:bg-gray-300 transition-colors">
                     <ArrowLeft size={20} className="text-textdark opacity-60" />
                   </button>
                   <button className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white hover:bg-gray-800 transition-colors">
                     <ArrowRight size={20} />
                   </button>
                </div>
             </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;