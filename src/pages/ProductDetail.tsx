import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingCart, Send, Shield, Truck, RefreshCcw, Star, ChevronRight } from 'lucide-react';
import { Product } from '../types';
import { WHATSAPP_NUMBER } from '../constants';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { addToCart } = useCart();
  const { productId } = useParams();
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState('M');
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    // Mock product fetch
    const mockProduct: Product = {
      id: productId,
      name: 'Limited Edition Premium Jersey',
      team: 'Chennai Super Kings',
      price: 1999,
      materialOptions: ['Breathable Dry Fit', 'Premium Cotton'],
      images: [
        'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800'
      ],
      stock: 15,
      description: 'Engineered for performance and style. This limited edition jersey features the official 2026 team graphics with premium dry-fit technology to keep you cool under pressure.',
      category: 'Jersey',
      isLimited: true
    };
    setProduct(mockProduct);
  }, [productId]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart({
      product,
      quantity: 1,
      size: selectedSize
    });
    alert('Product added to cart!');
  };

  const handleWhatsAppOrder = () => {
    if (!product) return;
    const message = `Hello DAIZO Team 👋\n\nI would like to order:\n\nProduct: ${product.name}\nTeam: ${product.team}\nSize: ${selectedSize}\nPrice: ₹${product.price}\n\nPlease confirm payment details.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  if (!product) return null;

  return (
    <div className="min-h-screen bg-black pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          
          {/* Left: Images */}
          <div className="lg:w-3/5 space-y-4 md:space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.images.map((img, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="aspect-[4/5] rounded-3xl overflow-hidden bg-zinc-900 border border-white/5"
                >
                  <img src={img} className="w-full h-full object-cover" alt={product.name} referrerPolicy="no-referrer" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div className="lg:w-2/5">
            <div className="sticky top-32">
              <div className="mb-8">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="text-emerald-500 text-[10px] font-black uppercase tracking-[0.3em]">{product.team}</span>
                  {product.isLimited && (
                    <span className="bg-red-600 text-white text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-widest">Limited Drop</span>
                  )}
                </div>
                <h1 className="text-3xl md:text-5xl font-black text-white italic leading-tight mb-4">{product.name}</h1>
                <div className="flex items-center space-x-4 mb-6">
                  <span className="text-3xl font-black text-white italic">₹{product.price}</span>
                  <div className="flex items-center text-yellow-500">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                    <span className="text-gray-500 text-xs font-bold ml-2">(48 Reviews)</span>
                  </div>
                </div>
                <p className="text-gray-400 font-medium leading-relaxed">{product.description}</p>
              </div>

              {/* Size Selector */}
              <div className="mb-10">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xs font-black text-white uppercase tracking-widest">Select Size</h3>
                  <button className="text-[10px] font-bold text-emerald-500 hover:underline">SIZE GUIDE</button>
                </div>
                <div className="flex gap-3">
                  {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`flex-1 sm:w-14 h-14 rounded-2xl flex items-center justify-center font-black text-sm transition-all border ${
                        selectedSize === size ? 'bg-white text-black border-white' : 'bg-zinc-900 text-white border-white/5 hover:border-white/20'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4 mb-12">
                <button 
                  onClick={handleAddToCart}
                  className="w-full group bg-white text-black py-6 rounded-2xl font-black text-lg tracking-widest flex items-center justify-center space-x-4 hover:bg-emerald-500 transition-all active:scale-[0.98]"
                >
                  <ShoppingCart size={24} />
                  <span>ADD TO CART</span>
                </button>
                <button 
                  onClick={handleWhatsAppOrder}
                  className="w-full group bg-emerald-500 text-black py-6 rounded-2xl font-black text-lg tracking-widest flex items-center justify-center space-x-4 hover:bg-emerald-400 transition-all active:scale-[0.98] shadow-xl"
                >
                  <span>ORDER VIA WHATSAPP</span>
                  <Send size={24} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center space-x-4 p-4 bg-zinc-900/50 rounded-2xl border border-white/5">
                  <div className="text-emerald-500"><Shield size={20} /></div>
                  <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">Official Licensed Merchandise</span>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-zinc-900/50 rounded-2xl border border-white/5">
                  <div className="text-emerald-500"><Truck size={20} /></div>
                  <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">Free Pan-India Delivery</span>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-zinc-900/50 rounded-2xl border border-white/5">
                  <div className="text-emerald-500"><RefreshCcw size={20} /></div>
                  <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">Easy Returns & Exchanges</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
