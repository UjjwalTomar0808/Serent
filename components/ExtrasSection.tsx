import React from 'react';

const ExtrasSection: React.FC = () => {
  const cards = [
    {
      id: '01',
      title: 'Plush Picks',
      description: 'A curated selection of trending styles and must-have pieces.'
    },
    {
      id: '02',
      title: 'Plush Guide',
      description: 'A blog with tips on creating a cozy living room, choosing the right fabrics, and caring for your plush furniture.'
    },
    {
      id: '03',
      title: 'Personalize Your Plush',
      description: 'Offer customization options like fabric choices, leg finishes, and cushion fillings.'
    }
  ];

  return (
    <section className="w-full px-4 md:px-10 max-w-screen-2xl mx-auto py-16">
      <div className="relative w-full rounded-[2.5rem] overflow-hidden min-h-[600px] md:min-h-[700px]">
        {/* Background Image */}
        <img 
          src="https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?q=80&w=2600&auto=format&fit=crop" 
          alt="Modern luxury living room" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Dark overlay gradient from bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>

        {/* Cards container - positioned bottom */}
        <div className="absolute bottom-0 left-0 w-full p-4 md:p-10 flex flex-col md:flex-row gap-4 items-end md:items-stretch overflow-x-auto no-scrollbar snap-x">
          {cards.map((card) => (
            <div key={card.id} className="bg-white rounded-[2rem] p-8 min-w-[300px] md:flex-1 shadow-lg snap-center">
              <span className="inline-block px-3 py-1 rounded-full bg-gray-100 text-xs font-medium mb-12">
                {card.id}
              </span>
              <h3 className="text-xl font-bold text-textdark mb-3">{card.title}</h3>
              <p className="text-xs text-textgray leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExtrasSection;