import { motion } from 'motion/react';
import { CustomDesign } from '../types';
import { IPL_TEAMS } from '../constants';

interface Jersey2DProps {
  design: CustomDesign;
}

export default function Jersey2D({ design }: Jersey2DProps) {
  const team = IPL_TEAMS.find(t => t.id === design.team);

  // Material Texture Mapping
  const getMaterialTexture = () => {
    switch (design.material) {
      case 'Breathable Dry Fit':
        return 'https://www.transparenttextures.com/patterns/carbon-fibre.png';
      case 'Premium Cotton':
        return 'https://www.transparenttextures.com/patterns/fabric-of-squares.png';
      case 'Lightweight Mesh':
        return 'https://www.transparenttextures.com/patterns/diagmonds-light.png';
      default:
        return 'https://www.transparenttextures.com/patterns/carbon-fibre.png';
    }
  };

  return (
    <div className="w-full aspect-square bg-zinc-950 rounded-3xl overflow-hidden border border-white/10 relative group flex items-center justify-center p-8">
      <div className="absolute top-6 left-6 z-10">
        <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">{design.clothingType} Preview</span>
      </div>

      <div className="relative w-full h-full flex items-center justify-center">
        {/* Base Shape (SVG for perfect color control) */}
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <defs>
            <filter id="shadow">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.5" />
            </filter>
            <linearGradient id="jerseyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={design.colors.primary} />
              <stop offset="100%" stopColor={design.colors.primary} stopOpacity="0.8" />
            </linearGradient>
          </defs>
          
          {/* Render different shapes based on clothingType */}
          {design.clothingType === 'Jersey' && (
            <g>
              {/* Main Body */}
              <path d="M20,20 L80,20 L85,85 L15,85 Z" fill="url(#jerseyGradient)" className="transition-all duration-500" />
              {/* Sleeves */}
              <path d="M20,20 L5,35 L15,45 L20,35 Z" fill={design.colors.secondary} className="transition-all duration-500" />
              <path d="M80,20 L95,35 L85,45 L80,35 Z" fill={design.colors.secondary} className="transition-all duration-500" />
              {/* Collar */}
              <path d="M40,20 Q50,30 60,20 L50,25 Z" fill={design.colors.secondary} className="transition-all duration-500" />
            </g>
          )}

          {design.clothingType === 'Hoodie' && (
            <g>
              {/* Main Body */}
              <path d="M20,25 L80,25 L82,90 L18,90 Z" fill="url(#jerseyGradient)" className="transition-all duration-500" />
              {/* Long Sleeves */}
              <path d="M20,25 L5,50 L10,55 L20,35 Z" fill={design.colors.secondary} className="transition-all duration-500" />
              <path d="M80,25 L95,50 L90,55 L80,35 Z" fill={design.colors.secondary} className="transition-all duration-500" />
              {/* Hood */}
              <path d="M35,25 Q50,0 65,25 Z" fill={design.colors.secondary} className="transition-all duration-500" />
              {/* Pocket */}
              <path d="M35,65 L65,65 L62,80 L38,80 Z" fill={design.colors.secondary} opacity="0.4" className="transition-all duration-500" />
            </g>
          )}

          {(design.clothingType === 'Tshirt' || design.clothingType === 'Oversized Tshirt') && (
            <g>
              {/* Main Body */}
              <path d="M22,20 L78,20 L80,85 L20,85 Z" fill="url(#jerseyGradient)" className="transition-all duration-500" />
              {/* Short Sleeves */}
              <path d="M22,20 L10,30 L15,40 L22,30 Z" fill={design.colors.secondary} className="transition-all duration-500" />
              <path d="M78,20 L90,30 L85,40 L78,30 Z" fill={design.colors.secondary} className="transition-all duration-500" />
              {/* Crew Neck */}
              <circle cx="50" cy="20" r="10" fill={design.colors.secondary} className="transition-all duration-500" />
              <circle cx="50" cy="18" r="10" fill="black" />
            </g>
          )}

          {/* Side Panels (Shared) */}
          <path d="M20,40 L22,85 L18,85 Z" fill={design.colors.secondary} opacity="0.3" />
          <path d="M80,40 L78,85 L82,85 Z" fill={design.colors.secondary} opacity="0.3" />
        </svg>

        {/* Overlays */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          {/* Team Logo (Front) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            key={design.team}
            className={`mb-4 ${design.clothingType === 'Hoodie' ? 'mt-8' : ''}`}
          >
            {team && (
              <img 
                src={team.logo} 
                alt={team.name} 
                className="w-16 h-16 object-contain opacity-80 filter brightness-110" 
                referrerPolicy="no-referrer"
              />
            )}
          </motion.div>

          {/* Player Name */}
          <div className={`absolute ${design.clothingType === 'Hoodie' ? 'top-[40%]' : 'top-[35%]'} w-full text-center`}>
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={design.playerName}
              className="text-white font-black italic text-xl tracking-[0.2em] drop-shadow-lg uppercase"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {design.playerName || 'YOUR NAME'}
            </motion.span>
          </div>

          {/* Player Number */}
          <div className={`absolute ${design.clothingType === 'Hoodie' ? 'top-[50%]' : 'top-[45%]'} w-full text-center`}>
            <motion.span 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              key={design.playerNumber}
              className="text-white font-black italic text-8xl md:text-9xl leading-none drop-shadow-2xl"
              style={{ 
                WebkitTextStroke: `2px ${design.colors.secondary}`,
                textShadow: '0 10px 30px rgba(0,0,0,0.5)'
              }}
            >
              {design.playerNumber || '00'}
            </motion.span>
          </div>
        </div>

        {/* Realistic Texture Overlay - Dynamic based on material */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay transition-all duration-500"
          style={{ backgroundImage: `url('${getMaterialTexture()}')` }}
        ></div>
      </div>

      {/* Badge */}
      <div className="absolute bottom-6 right-6">
        <div className="bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full">
          <p className="text-[10px] font-black text-emerald-500 italic tracking-widest uppercase">{design.material}</p>
        </div>
      </div>
    </div>
  );
}
