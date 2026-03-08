import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { IPL_TEAMS } from '../constants';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import { motion } from 'motion/react';
import { ChevronLeft, Trophy, Users, Star } from 'lucide-react';

export default function TeamPage() {
  const { teamId } = useParams();
  const team = IPL_TEAMS.find(t => t.id === teamId);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Mock products for the team
    const teamProducts: Product[] = [
      {
        id: `${teamId}-1`,
        name: `${team?.name} Premium Jersey`,
        team: team?.name || '',
        price: 1999,
        materialOptions: ['Dry Fit'],
        images: [`https://picsum.photos/seed/${teamId}1/800/1000`],
        stock: 50,
        description: 'Official match grade jersey.',
        category: 'Jersey',
        isLimited: true
      },
      {
        id: `${teamId}-2`,
        name: `${team?.name} Fan Hoodie`,
        team: team?.name || '',
        price: 2499,
        materialOptions: ['Premium Cotton'],
        images: [`https://picsum.photos/seed/${teamId}2/800/1000`],
        stock: 30,
        description: 'Warm and stylish fan wear.',
        category: 'Hoodie',
        isLimited: false
      },
      {
        id: `${teamId}-3`,
        name: `${team?.name} Training Tee`,
        team: team?.name || '',
        price: 999,
        materialOptions: ['Polyester'],
        images: [`https://picsum.photos/seed/${teamId}3/800/1000`],
        stock: 100,
        description: 'Breathable training gear.',
        category: 'Tshirt',
        isLimited: false
      }
    ];
    setProducts(teamProducts);
  }, [teamId]);

  if (!team) return <div className="min-h-screen flex items-center justify-center text-white">Team not found</div>;

  return (
    <div className="min-h-screen bg-black">
      {/* Team Hero */}
      <section className="relative h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent z-10"></div>
          <div 
            className="absolute inset-0 opacity-30"
            style={{ backgroundColor: team.primaryColor }}
          ></div>
          <img 
            src={`https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=2000`} 
            className="w-full h-full object-cover grayscale"
            alt="Stadium"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link to="/teams" className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-8 group">
              <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-xs font-bold uppercase tracking-widest">Back to all teams</span>
            </Link>
            
            <div className="flex items-center space-x-6 mb-6">
              <img src={team.logo} alt={team.name} className="w-24 h-24 object-contain" referrerPolicy="no-referrer" />
              <div>
                <h1 className="text-5xl md:text-8xl font-black text-white italic tracking-tighter leading-none uppercase">
                  {team.name.split(' ').slice(0, -1).join(' ')} <br />
                  <span style={{ color: team.primaryColor }}>{team.name.split(' ').pop()}</span>
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 mt-10">
              <div className="flex items-center space-x-3 bg-white/5 backdrop-blur-md border border-white/10 px-6 py-3 rounded-2xl">
                <Trophy size={20} className="text-yellow-500" />
                <span className="text-xs font-bold text-white uppercase tracking-widest">5X CHAMPIONS</span>
              </div>
              <div className="flex items-center space-x-3 bg-white/5 backdrop-blur-md border border-white/10 px-6 py-3 rounded-2xl">
                <Users size={20} className="text-emerald-500" />
                <span className="text-xs font-bold text-white uppercase tracking-widest">10M+ FANS</span>
              </div>
              <div className="flex items-center space-x-3 bg-white/5 backdrop-blur-md border border-white/10 px-6 py-3 rounded-2xl">
                <Star size={20} className="text-blue-500" />
                <span className="text-xs font-bold text-white uppercase tracking-widest">PREMIUM GEAR</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-emerald-500 text-[10px] font-black uppercase tracking-[0.3em]">Collection</span>
            <h2 className="text-4xl font-black text-white italic mt-2">FAN MERCHANDISE</h2>
          </div>
          <div className="flex space-x-4">
            <select className="bg-zinc-900 border border-white/10 rounded-full px-6 py-2 text-xs font-bold text-white focus:outline-none focus:border-emerald-500">
              <option>NEWEST FIRST</option>
              <option>PRICE: LOW TO HIGH</option>
              <option>PRICE: HIGH TO LOW</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Team Spirit Banner */}
      <section className="py-24 bg-zinc-950 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl md:text-5xl font-black text-white italic mb-8">WHATEVER IT TAKES.</h3>
          <p className="text-gray-400 max-w-2xl mx-auto mb-12 font-medium">
            Join the pride. Wear the colors of {team.name} and show your support for the 2026 season. 
            Limited edition drops available for a short time only.
          </p>
          <Link 
            to="/customizer" 
            className="inline-block bg-white text-black px-12 py-5 rounded-full font-black text-sm tracking-widest hover:bg-emerald-500 transition-all"
          >
            CUSTOMIZE YOUR {team.name.split(' ').pop()?.toUpperCase()} JERSEY
          </Link>
        </div>
      </section>
    </div>
  );
}
