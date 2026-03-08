import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Product } from '../types';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group bg-zinc-900 rounded-2xl overflow-hidden border border-white/5 hover:border-emerald-500/50 transition-all duration-500"
    >
      <Link to={`/product/${product.id}`} className="block relative aspect-[4/5] overflow-hidden">
        <img 
          src={product.images[0] || `https://picsum.photos/seed/${product.team}/800/1000`} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {product.isLimited && (
          <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
            Limited Edition
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
          <button className="w-full bg-white text-black font-bold py-3 rounded-full flex items-center justify-center space-x-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <ShoppingCart size={18} />
            <span>QUICK ADD</span>
          </button>
        </div>
      </Link>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-emerald-500 text-[10px] font-bold uppercase tracking-widest mb-1">{product.team}</p>
            <h3 className="text-white font-bold text-lg leading-tight group-hover:text-emerald-400 transition-colors">{product.name}</h3>
          </div>
          <span className="text-white font-black text-xl italic">₹{product.price}</span>
        </div>
        <p className="text-gray-500 text-xs line-clamp-1">{product.category} • {product.materialOptions[0]}</p>
      </div>
    </motion.div>
  );
}
