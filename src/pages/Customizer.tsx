import { useState } from 'react';
import { motion } from 'motion/react';
import { IPL_TEAMS, MATERIALS, CLOTHING_TYPES, WHATSAPP_NUMBER } from '../constants';
import { CustomDesign } from '../types';
import Jersey2D from '../components/Jersey2D';
import { Zap, Send, Info, ChevronRight, Check, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Customizer() {
  const { addToCart } = useCart();
  const [design, setDesign] = useState<CustomDesign>({
    team: 'csk',
    clothingType: 'Jersey',
    material: 'Breathable Dry Fit',
    playerName: '',
    playerNumber: '',
    colors: {
      primary: '#FFFF00',
      secondary: '#0000FF'
    }
  });

  const handleTeamChange = (teamId: string) => {
    const team = IPL_TEAMS.find(t => t.id === teamId);
    if (team) {
      setDesign({
        ...design,
        team: teamId,
        colors: {
          primary: team.primaryColor,
          secondary: team.secondaryColor
        }
      });
    }
  };

  const handleAddToCart = () => {
    addToCart({
      customDesign: design,
      quantity: 1,
      size: 'M'
    });
    alert('Custom design added to cart!');
  };

  const handleWhatsAppOrder = () => {
    const message = `Hello DAIZO Team 👋\n\nI would like to order a Custom Design:\n\nTeam: ${IPL_TEAMS.find(t => t.id === design.team)?.name}\nType: ${design.clothingType}\nMaterial: ${design.material}\nName: ${design.playerName || 'N/A'}\nNumber: ${design.playerNumber || 'N/A'}\nColors: Primary ${design.colors.primary}, Secondary ${design.colors.secondary}\n\nPlease confirm payment details.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-black pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Left: 2D Preview */}
          <div className="lg:w-1/2 lg:sticky lg:top-32 h-fit">
            <div className="mb-8">
              <h1 className="text-4xl md:text-6xl font-black text-white italic leading-tight">DESIGN YOUR <br /> <span className="text-emerald-500 text-6xl md:text-8xl">LEGACY</span></h1>
              <p className="text-gray-400 mt-4 font-medium text-sm md:text-base">Every detail matters. Create a jersey that reflects your passion for the game.</p>
            </div>
            
            <Jersey2D design={design} />
            
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-zinc-900 p-4 rounded-2xl border border-white/5">
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Estimated Price</p>
                <p className="text-2xl font-black text-white italic">₹2,499</p>
              </div>
              <div className="bg-zinc-900 p-4 rounded-2xl border border-white/5">
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Shipping</p>
                <p className="text-2xl font-black text-emerald-500 italic">FREE</p>
              </div>
            </div>
          </div>

          {/* Right: Controls */}
          <div className="lg:w-1/2 space-y-10">
            {/* Step 1: Select Team */}
            <section>
              <div className="flex items-center space-x-3 mb-6">
                <span className="bg-emerald-500 text-black w-6 h-6 rounded-full flex items-center justify-center text-xs font-black italic">01</span>
                <h3 className="text-xl font-black text-white italic uppercase tracking-wider">Select Your Team</h3>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {IPL_TEAMS.map((team) => (
                  <button
                    key={team.id}
                    onClick={() => handleTeamChange(team.id)}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      design.team === team.id ? 'border-emerald-500 scale-105' : 'border-white/5 grayscale hover:grayscale-0'
                    }`}
                  >
                    <img src={team.logo} alt={team.name} className="w-full h-full object-contain p-2" referrerPolicy="no-referrer" />
                    {design.team === team.id && (
                      <div className="absolute top-1 right-1 bg-emerald-500 rounded-full p-0.5">
                        <Check size={10} className="text-black" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </section>

            {/* Step 2: Colors */}
            <section>
              <div className="flex items-center space-x-3 mb-6">
                <span className="bg-emerald-500 text-black w-6 h-6 rounded-full flex items-center justify-center text-xs font-black italic">02</span>
                <h3 className="text-xl font-black text-white italic uppercase tracking-wider">Custom Colors</h3>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-2">Primary Color</label>
                  <div className="flex items-center space-x-4 bg-zinc-900 p-4 rounded-xl border border-white/5">
                    <input 
                      type="color" 
                      value={design.colors.primary}
                      onChange={(e) => setDesign({ ...design, colors: { ...design.colors, primary: e.target.value } })}
                      className="w-10 h-10 rounded-full border-none bg-transparent cursor-pointer"
                    />
                    <span className="text-white font-mono text-xs uppercase">{design.colors.primary}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-2">Secondary Color</label>
                  <div className="flex items-center space-x-4 bg-zinc-900 p-4 rounded-xl border border-white/5">
                    <input 
                      type="color" 
                      value={design.colors.secondary}
                      onChange={(e) => setDesign({ ...design, colors: { ...design.colors, secondary: e.target.value } })}
                      className="w-10 h-10 rounded-full border-none bg-transparent cursor-pointer"
                    />
                    <span className="text-white font-mono text-xs uppercase">{design.colors.secondary}</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Step 3: Clothing Type & Material */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <span className="bg-emerald-500 text-black w-6 h-6 rounded-full flex items-center justify-center text-xs font-black italic">03</span>
                  <h3 className="text-xl font-black text-white italic uppercase tracking-wider">Apparel Type</h3>
                </div>
                <div className="space-y-3">
                  {CLOTHING_TYPES.map((type) => (
                    <button
                      key={type}
                      onClick={() => setDesign({ ...design, clothingType: type as any })}
                      className={`w-full px-6 py-4 rounded-xl text-left font-bold text-sm transition-all border ${
                        design.clothingType === type ? 'bg-white text-black border-white' : 'bg-zinc-900 text-gray-400 border-white/5 hover:border-white/20'
                      }`}
                    >
                      {type.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <span className="bg-emerald-500 text-black w-6 h-6 rounded-full flex items-center justify-center text-xs font-black italic">04</span>
                  <h3 className="text-xl font-black text-white italic uppercase tracking-wider">Material</h3>
                </div>
                <div className="space-y-3">
                  {MATERIALS.map((mat) => (
                    <button
                      key={mat}
                      onClick={() => setDesign({ ...design, material: mat })}
                      className={`w-full px-6 py-4 rounded-xl text-left font-bold text-sm transition-all border ${
                        design.material === mat ? 'bg-white text-black border-white' : 'bg-zinc-900 text-gray-400 border-white/5 hover:border-white/20'
                      }`}
                    >
                      {mat.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Step 4: Personalization */}
            <section>
              <div className="flex items-center space-x-3 mb-6">
                <span className="bg-emerald-500 text-black w-6 h-6 rounded-full flex items-center justify-center text-xs font-black italic">05</span>
                <h3 className="text-xl font-black text-white italic uppercase tracking-wider">Personalize</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-2">Player Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter Name"
                    maxLength={12}
                    value={design.playerName}
                    onChange={(e) => setDesign({ ...design, playerName: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/5 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-emerald-500 font-bold tracking-widest"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-2">Jersey Number</label>
                  <input 
                    type="text" 
                    placeholder="00"
                    maxLength={2}
                    value={design.playerNumber}
                    onChange={(e) => setDesign({ ...design, playerNumber: e.target.value.replace(/\D/g, '') })}
                    className="w-full bg-zinc-900 border border-white/5 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-emerald-500 font-bold text-center text-2xl"
                  />
                </div>
              </div>
            </section>

            {/* Checkout Button */}
            <div className="pt-10 space-y-4">
              <button 
                onClick={handleAddToCart}
                className="w-full group bg-white text-black py-6 rounded-2xl font-black text-lg tracking-widest flex items-center justify-center space-x-4 hover:bg-emerald-500 transition-all active:scale-[0.98]"
              >
                <ShoppingBag size={24} />
                <span>ADD TO CART</span>
              </button>
              <button 
                onClick={handleWhatsAppOrder}
                className="w-full group bg-emerald-500 text-black py-6 rounded-2xl font-black text-lg tracking-widest flex items-center justify-center space-x-4 hover:bg-emerald-400 transition-all active:scale-[0.98] shadow-[0_20px_40px_rgba(16,185,129,0.2)]"
              >
                <span>ORDER VIA WHATSAPP</span>
                <Send size={24} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
              </button>
              <p className="text-center text-gray-500 text-xs mt-6 flex items-center justify-center space-x-2">
                <Info size={14} />
                <span>Secure checkout via WhatsApp Business</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
