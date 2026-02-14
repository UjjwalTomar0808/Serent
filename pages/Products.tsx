import React, { useState } from 'react';
import { products } from '../data/products';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Products: React.FC = () => {
  const { addToCart } = useCart();
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', ...new Set(products.map(p => p.category || 'Other'))];
  const filteredProducts = filter === 'All' ? products : products.filter(p => p.category === filter);

  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-10 py-16">
      <div className="mb-16">
        <h1 className="text-5xl md:text-6xl font-black text-textdark tracking-tight mb-8">Collection</h1>
        <div className="flex flex-wrap gap-4">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${filter === cat ? 'bg-black text-white' : 'bg-white text-textdark hover:bg-gray-100'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-3xl p-6 pb-8 shadow-sm hover:shadow-luxury transition-all duration-300 group">
            <Link to={`/products/${product.id}`} className="block">
              <div className="w-full aspect-square rounded-2xl overflow-hidden mb-6 bg-gray-100 relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Link>
            <div className="flex justify-between items-start">
              <div>
                 <Link to={`/products/${product.id}`}>
                    <h3 className="text-xl font-bold text-textdark mb-2 hover:text-gray-600">{product.name}</h3>
                 </Link>
                 <span className="text-sm font-medium text-textgray block mb-4">{product.price}</span>
              </div>
              <button 
                onClick={() => addToCart(product)}
                className="w-10 h-10 rounded-full bg-cream hover:bg-black hover:text-white text-black flex items-center justify-center transition-colors"
              >
                <Plus size={20} />
              </button>
            </div>
            <p className="text-xs text-textlight leading-relaxed line-clamp-2">
              {product.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;