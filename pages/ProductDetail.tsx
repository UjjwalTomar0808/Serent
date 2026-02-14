import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ArrowLeft, Check, Plus } from 'lucide-react';
import { Product } from '../types';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const found = products.find((p) => p.id === id);
    setProduct(found);
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="w-full h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <Link to="/products" className="text-textgray border-b border-black pb-1">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-10 py-8 md:py-16">
      <Link to="/products" className="inline-flex items-center gap-2 text-textgray hover:text-black mb-8 transition-colors">
        <ArrowLeft size={16} /> Back to Collection
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        {/* Images */}
        <div className="space-y-4">
          <div className="w-full aspect-square rounded-[2.5rem] overflow-hidden bg-white shadow-sm">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
          {/* Thumbnails simulated */}
          <div className="grid grid-cols-4 gap-4">
             {[1,2,3,4].map((i) => (
                <div key={i} className={`aspect-square rounded-2xl overflow-hidden cursor-pointer border-2 ${i===1 ? 'border-black' : 'border-transparent'}`}>
                    <img src={product.image} className="w-full h-full object-cover" alt="" />
                </div>
             ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center">
          <span className="text-textgray uppercase tracking-widest text-sm font-semibold mb-4">{product.category || 'Furniture'}</span>
          <h1 className="text-4xl md:text-6xl font-black text-textdark mb-6 leading-tight">{product.name}</h1>
          <p className="text-2xl font-bold text-textdark mb-8">{product.price}</p>
          
          <div className="prose prose-lg text-textgray mb-10 leading-relaxed">
            <p>{product.description}</p>
            <p className="mt-4 text-sm">
              Designed with our signature CloudComfort™ technology, this piece offers the perfect balance of softness and support. The kiln-dried hardwood frame ensures longevity, while the premium upholstery invites you to linger.
            </p>
          </div>

          <div className="flex gap-4 mb-12">
             <button 
                onClick={() => addToCart(product)}
                className="flex-1 bg-black text-white rounded-full py-4 text-lg font-bold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
             >
                <Plus size={20} /> Add to Cart
             </button>
             <button className="w-16 h-16 rounded-full border border-gray-300 flex items-center justify-center hover:border-black transition-colors">
                <HeartIcon />
             </button>
          </div>

          <div className="border-t border-gray-200 pt-8 space-y-4">
             <div className="flex items-center gap-3 text-sm font-medium">
                <Check size={18} className="text-green-600" /> In stock and ready to ship
             </div>
             <div className="flex items-center gap-3 text-sm font-medium">
                <Check size={18} className="text-green-600" /> Free white-glove delivery
             </div>
             <div className="flex items-center gap-3 text-sm font-medium">
                <Check size={18} className="text-green-600" /> 10-year frame warranty
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const HeartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
)

export default ProductDetail;