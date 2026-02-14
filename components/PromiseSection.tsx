import React from 'react';
import { ArrowRight } from 'lucide-react';

const PromiseSection: React.FC = () => {
  const promises = [
    { title: 'Handcrafted Quality', desc: 'Each piece is meticulously crafted with attention to detail.' },
    { title: 'Sustainable Sourcing', desc: 'We prioritize eco-friendly materials and ethical manufacturing.' },
    { title: 'Unmatched Comfort', desc: 'Experience the difference of plush seating designed for relaxation.' },
    { title: 'Expert Guidance', desc: 'Our team is here to help you find the perfect pieces for your space.' },
  ];

  return (
    <section className="w-full px-4 md:px-10 max-w-screen-2xl mx-auto py-16">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-textdark">The Plush Promise</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {promises.map((item, idx) => (
          <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm flex flex-col justify-between min-h-[240px] hover:shadow-luxury transition-shadow duration-300 group">
            <div>
              <h3 className="text-lg font-bold mb-3">{item.title}</h3>
              <p className="text-xs text-textgray leading-relaxed pr-4">{item.desc}</p>
            </div>
            <div className="self-end mt-4">
               <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
                 <ArrowRight size={16} />
               </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PromiseSection;