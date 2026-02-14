import React from 'react';
import { products } from '../data/products';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductsSection: React.FC = () => {
  const { addToCart } = useCart();

  return (
    <section className="w-full px-4 md:px-10 max-w-screen-2xl mx-auto py-16 md:py-24">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16">
        <div className="max-w-xl">
           <span className="text-sm font-bold text-textdark uppercase mb-2 block">Our Products</span>
           <h2 className="text-3xl md:text-5xl font-bold text-textdark tracking-tight leading-tight">
             Discover cozy sofas perfect for snuggling and oversized armchairs.
           </h2>
        </div>
        <Link to="/products" className="hidden md:block bg-black text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
          Explore all
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-3xl p-4 pb-8 md:p-6 md:pb-10 shadow-sm hover:shadow-luxury transition-all duration-300 group relative">
            
            <Link to={`/products/${product.id}`} className="block">
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-gray-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Link>

            <div className="px-2 md:px-4 flex justify-between items-start">
              <Link to={`/products/${product.id}`} className="block flex-1">
                <h3 className="text-2xl font-bold text-textdark mb-3 hover:text-gray-600 transition-colors">{product.name}</h3>
                <p className="text-xs text-textgray leading-relaxed mb-6 max-w-md line-clamp-2">
                  {product.description}
                </p>
                <span className="text-sm font-bold text-textdark">{product.price}</span>
              </Link>

              <button 
                onClick={(e) => {
                  e.preventDefault();
                  addToCart(product);
                }}
                className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
                title="Add to Cart"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
       <div className="mt-12 text-center md:hidden">
          <Link to="/products" className="bg-black text-white px-8 py-3 rounded-full text-sm font-medium inline-block">
             Explore all
          </Link>
       </div>
    </section>
  );
};

export default ProductsSection;