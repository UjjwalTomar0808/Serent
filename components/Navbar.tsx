import React, { useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const { cart } = useCart();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path ? 'text-black font-semibold' : 'text-textgray hover:text-black';
  };

  return (
    <nav className="w-full py-6 px-6 md:px-10 flex items-center justify-between max-w-screen-2xl mx-auto relative z-50">
      <Link to="/" className="flex items-center gap-1 group">
        <span className="text-2xl font-bold tracking-tight text-textdark group-hover:opacity-80 transition-opacity">serent</span>
        <div className="w-3 h-3 bg-textdark rounded-sm mt-1"></div>
      </Link>
      
      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-8">
        <Link to="/" className={`${isActive('/')} transition-colors text-sm`}>Home</Link>
        <Link to="/about" className={`${isActive('/about')} transition-colors text-sm`}>About</Link>
        <Link to="/products" className={`${isActive('/products')} transition-colors text-sm`}>Products</Link>
        <Link to="/feature" className={`${isActive('/feature')} transition-colors text-sm`}>Feature</Link>
        <Link to="/contact" className={`${isActive('/contact')} transition-colors text-sm`}>Contact</Link>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <button className="w-10 h-10 flex items-center justify-center bg-transparent border border-gray-300 rounded-full hover:bg-white transition-colors">
              <ShoppingBag size={18} className="text-textdark" />
          </button>
          {cart.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-cream">
              {cart.length}
            </span>
          )}
        </div>
        
        <Link to="/products" className="hidden md:block bg-black text-white px-6 py-2 rounded-full text-sm font-medium hover:opacity-80 transition-opacity">
          Get Now
        </Link>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden w-10 h-10 flex items-center justify-center text-textdark"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-cream shadow-luxury p-6 flex flex-col gap-4 md:hidden rounded-b-3xl">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-textdark py-2 border-b border-black/5">Home</Link>
          <Link to="/about" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-textdark py-2 border-b border-black/5">About</Link>
          <Link to="/products" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-textdark py-2 border-b border-black/5">Products</Link>
          <Link to="/feature" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-textdark py-2 border-b border-black/5">Feature</Link>
          <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-textdark py-2">Contact</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;