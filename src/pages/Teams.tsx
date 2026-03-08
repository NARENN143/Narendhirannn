import { Link } from 'react-router-dom';
import { IPL_TEAMS } from '../constants';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

export default function Teams() {
  return (
    <div className="min-h-screen bg-black py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-emerald-500 text-[10px] font-black uppercase tracking-[0.3em]">The Roster</span>
          <h1 className="text-5xl md:text-8xl font-black text-white italic mt-2 uppercase tracking-tighter">SELECT YOUR <br /> <span className="text-emerald-500">ALLIANCE</span></h1>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto font-medium">
            Choose your favorite IPL team to explore their exclusive 2026 collection. 
            From match jerseys to premium fan-wear.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {IPL_TEAMS.map((team, idx) => (
            <motion.div
              key={team.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Link 
                to={`/teams/${team.id}`}
                className="group relative block aspect-[16/9] rounded-3xl overflow-hidden bg-zinc-900 border border-white/5 hover:border-white/20 transition-all"
              >
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-8">
                  <img 
                    src={team.logo} 
                    alt={team.name} 
                    className="w-24 h-24 object-contain mb-6 transform group-hover:scale-110 transition-transform duration-500" 
                    referrerPolicy="no-referrer"
                  />
                  <h3 className="text-white font-black text-xl uppercase tracking-tighter text-center leading-tight">
                    {team.name}
                  </h3>
                  <div className="mt-6 flex items-center space-x-2 text-xs font-bold text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>EXPLORE COLLECTION</span>
                    <ChevronRight size={14} />
                  </div>
                </div>
                
                {/* Background Accent */}
                <div 
                  className="absolute inset-0 opacity-5 group-hover:opacity-15 transition-opacity"
                  style={{ backgroundColor: team.primaryColor }}
                ></div>
                
                {/* Hover Glow */}
                <div 
                  className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full blur-[100px] opacity-0 group-hover:opacity-20 transition-opacity"
                  style={{ backgroundColor: team.primaryColor }}
                ></div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
