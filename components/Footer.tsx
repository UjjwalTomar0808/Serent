import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full px-4 md:px-10 max-w-screen-2xl mx-auto pb-10">
      <div className="bg-darkbrown rounded-[2.5rem] text-cream px-8 py-16 md:px-16 md:py-20">
        <div className="flex flex-col lg:flex-row justify-between items-start mb-20 lg:mb-32">
          
          {/* Logo */}
          <div className="mb-12 lg:mb-0">
             <div className="flex items-center gap-2">
                <span className="text-5xl md:text-6xl font-semibold tracking-tight">serent</span>
                <div className="w-6 h-6 bg-beige rounded-md mt-2"></div>
             </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-24 w-full lg:w-auto">
             <div className="flex flex-col gap-6">
                <a href="#" className="hover:text-white transition-colors text-lg">About</a>
                <a href="#" className="hover:text-white transition-colors text-lg">Product</a>
                <a href="#" className="hover:text-white transition-colors text-lg">Feature</a>
                <a href="#" className="hover:text-white transition-colors text-lg">Contact</a>
             </div>
             
             {/* Socials - occupying 2 cols on mobile effectively by just listing them */}
             <div className="flex flex-col gap-6 col-span-1 md:col-span-2 lg:col-span-2 lg:w-64">
                {['Facebook', 'Instagram', 'Twitter', 'LinkedIn'].map((social) => (
                    <a key={social} href="#" className="flex items-center justify-between group border-b border-cream/10 pb-2">
                        <span className="group-hover:text-white transition-colors">{social}</span>
                        <div className="w-6 h-6 bg-white/10 rounded flex items-center justify-center group-hover:bg-white/20 transition-colors">
                            <ArrowUpRight size={12} />
                        </div>
                    </a>
                ))}
             </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-cream/60 gap-4 border-t border-cream/10 pt-8">
           <div className="flex gap-8">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms & Conditions</a>
              <a href="#" className="hover:text-white">Shipping & Returns</a>
           </div>
           <p>© 2024 Serent Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;