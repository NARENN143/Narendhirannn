import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Zap, Shield, Truck, ChevronRight } from 'lucide-react';
import { IPL_TEAMS } from '../constants';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { db, collection, getDocs, query, limit } from '../firebase';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const q = query(collection(db, 'products'), limit(4));
      const snapshot = await getDocs(q);
      const products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
      setFeaturedProducts(products);
    };
    // fetchProducts(); // Uncomment when data exists
  }, []);

  // Mock data for initial look
  const mockProducts: Product[] = [
    {
      id: '1',
      name: 'CSK Premium Jersey 2026',
      team: 'Chennai Super Kings',
      price: 1999,
      materialOptions: ['Dry Fit'],
      images: ['https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800'],
      stock: 50,
      description: 'Official limited edition jersey.',
      category: 'Jersey',
      isLimited: true
    },
    {
      id: '2',
      name: 'MI Streetwear Hoodie',
      team: 'Mumbai Indians',
      price: 2499,
      materialOptions: ['Premium Cotton'],
      images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800'],
      stock: 30,
      description: 'Comfortable streetwear for fans.',
      category: 'Hoodie',
      isLimited: false
    },
    {
      id: '3',
      name: 'RCB Fan Tee',
      team: 'Royal Challengers Bangalore',
      price: 999,
      materialOptions: ['Cotton'],
      images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800'],
      stock: 100,
      description: 'Classic fan t-shirt.',
      category: 'Tshirt',
      isLimited: false
    },
    {
      id: '4',
      name: 'KKR Oversized Jersey',
      team: 'Kolkata Knight Riders',
      price: 1799,
      materialOptions: ['Polyester'],
      images: ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=800'],
      stock: 45,
      description: 'Modern oversized fit.',
      category: 'Oversized Tshirt',
      isLimited: true
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540747913346-19e3ad6466b9?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-40 scale-105"
            alt="Cricket Stadium"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-emerald-500 text-black text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.4em] mb-6 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
              IPL 2026 LIMITED EDITION
            </span>
            <h1 className="text-5xl md:text-9xl font-black tracking-tighter text-white italic mb-6 leading-[0.85]">
              DAIZO <br /> <span className="text-emerald-500">SPORTSWEAR</span>
            </h1>
            <p className="text-base md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
              Choose your team. Design your jersey. Wear the game. <br className="hidden md:block" />
              The most advanced fan-wear customization platform.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link 
                to="/teams" 
                className="group bg-white text-black px-10 py-5 rounded-full font-black text-sm tracking-widest flex items-center space-x-3 hover:bg-emerald-500 transition-all active:scale-95 shadow-xl"
              >
                <span>SHOP BY TEAM</span>
                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link 
                to="/customizer" 
                className="group bg-zinc-900 text-white border border-white/20 px-10 py-5 rounded-full font-black text-sm tracking-widest flex items-center space-x-3 hover:bg-white hover:text-black transition-all active:scale-95"
              >
                <span>DESIGN YOUR JERSEY</span>
                <Zap size={18} className="text-emerald-500 group-hover:animate-pulse" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-12 left-0 right-0 hidden md:flex justify-center gap-20">
          <div className="text-center">
            <p className="text-3xl font-black text-white italic">10+</p>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">IPL TEAMS</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-black text-white italic">100%</p>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">CUSTOMIZABLE</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-black text-white italic">24H</p>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">DISPATCH</p>
          </div>
        </div>
      </section>

      {/* Featured Teams Grid */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-emerald-500 text-[10px] font-black uppercase tracking-[0.3em]">The Lineup</span>
              <h2 className="text-4xl md:text-6xl font-black text-white italic mt-2">FEATURED TEAMS</h2>
            </div>
            <Link to="/teams" className="hidden md:flex items-center space-x-2 text-sm font-bold text-gray-400 hover:text-white transition-colors">
              <span>VIEW ALL TEAMS</span>
              <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {IPL_TEAMS.slice(0, 5).map((team) => (
              <Link 
                key={team.id} 
                to={`/teams/${team.id}`}
                className="group relative aspect-square rounded-3xl overflow-hidden bg-zinc-900 border border-white/5 hover:border-white/20 transition-all"
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                  <img src={team.logo} alt={team.name} className="w-20 h-20 object-contain mb-4 transform group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                  <h3 className="text-white font-black text-sm uppercase tracking-tighter leading-tight">{team.name}</h3>
                </div>
                <div 
                  className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity"
                  style={{ backgroundColor: team.primaryColor }}
                ></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Limited Drops */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 text-center md:text-left">
            <div className="mb-8 md:mb-0">
              <span className="text-red-500 text-[10px] font-black uppercase tracking-[0.3em]">Limited Edition</span>
              <h2 className="text-4xl md:text-6xl font-black text-white italic mt-2">TRENDING DROPS</h2>
            </div>
            <div className="flex items-center space-x-4 bg-zinc-900 px-6 py-3 rounded-full border border-white/10">
              <span className="text-xs font-bold text-gray-400">NEXT DROP IN:</span>
              <span className="text-white font-black italic tracking-widest">12:45:08</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {mockProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="py-16 bg-emerald-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex items-center space-x-6 text-black">
              <div className="bg-black/10 p-4 rounded-2xl"><Zap size={32} /></div>
              <div>
                <h4 className="font-black text-lg italic">FASTEST DELIVERY</h4>
                <p className="text-black/70 text-sm font-medium">Pan-India shipping in 48 hours.</p>
              </div>
            </div>
            <div className="flex items-center space-x-6 text-black">
              <div className="bg-black/10 p-4 rounded-2xl"><Shield size={32} /></div>
              <div>
                <h4 className="font-black text-lg italic">PREMIUM QUALITY</h4>
                <p className="text-black/70 text-sm font-medium">Official grade materials only.</p>
              </div>
            </div>
            <div className="flex items-center space-x-6 text-black">
              <div className="bg-black/10 p-4 rounded-2xl"><Truck size={32} /></div>
              <div>
                <h4 className="font-black text-lg italic">EASY RETURNS</h4>
                <p className="text-black/70 text-sm font-medium">No questions asked 7-day policy.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fan Gallery */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-500 text-[10px] font-black uppercase tracking-[0.3em]">Community</span>
            <h2 className="text-4xl md:text-6xl font-black text-white italic mt-2">FAN GALLERY</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="relative aspect-square rounded-2xl overflow-hidden group">
                <img 
                  src={`https://picsum.photos/seed/fan${i}/600/600`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  alt="Fan Photo"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-bold text-xs">@DAIZO_FAN_{i}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
