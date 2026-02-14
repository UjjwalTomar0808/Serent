import React from 'react';
import { ArrowRight, Leaf, ShieldCheck, Heart } from 'lucide-react';

const Feature: React.FC = () => {
  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-10 py-16">
      <div className="text-center max-w-3xl mx-auto mb-20">
         <h1 className="text-5xl font-black text-textdark mb-6">The Serent Difference</h1>
         <p className="text-lg text-textgray">
           We don't just build furniture; we engineer comfort. Our features are designed to enhance your daily life through thoughtful innovation and timeless design.
         </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
         <div className="bg-white p-10 rounded-[2.5rem] shadow-sm flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-beige rounded-full flex items-center justify-center mb-6">
               <Leaf size={32} className="text-textdark" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Eco-Conscious</h3>
            <p className="text-textgray">FSC-certified wood and recycled fabrics ensure your comfort doesn't cost the earth.</p>
         </div>
         <div className="bg-white p-10 rounded-[2.5rem] shadow-sm flex flex-col items-center text-center">
             <div className="w-16 h-16 bg-beige rounded-full flex items-center justify-center mb-6">
               <ShieldCheck size={32} className="text-textdark" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Built to Last</h3>
            <p className="text-textgray">Reinforced joinery and high-resilience foam meant to withstand decades of lounging.</p>
         </div>
         <div className="bg-white p-10 rounded-[2.5rem] shadow-sm flex flex-col items-center text-center">
             <div className="w-16 h-16 bg-beige rounded-full flex items-center justify-center mb-6">
               <Heart size={32} className="text-textdark" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Human Centric</h3>
            <p className="text-textgray">Ergonomically designed to support your body's natural contours for maximum relaxation.</p>
         </div>
      </div>

      <div className="bg-black text-cream rounded-[3rem] p-8 md:p-16 overflow-hidden relative">
         <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
               <h2 className="text-4xl md:text-5xl font-bold mb-6">Experience the Cloud Technology</h2>
               <p className="text-gray-400 text-lg mb-8">
                 Our proprietary CloudComfort™ cushioning adapts to your body temperature and weight, providing a bespoke seating experience that feels like floating.
               </p>
               <button className="flex items-center gap-2 text-white border-b border-white pb-1 hover:opacity-70 transition-opacity">
                 Learn more about our tech <ArrowRight size={16} />
               </button>
            </div>
            <div className="flex-1 w-full">
               <img 
                 src="https://images.unsplash.com/photo-1512212621149-107ffe572d2f?q=80&w=1500&auto=format&fit=crop" 
                 className="rounded-3xl w-full h-[400px] object-cover opacity-90"
                 alt="Comfort Technology" 
               />
            </div>
         </div>
      </div>
    </div>
  );
};

export default Feature;