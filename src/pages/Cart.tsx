import { useCart } from '../context/CartContext';
import { Trash2, ShoppingBag, Send, ArrowRight, Plus, Minus, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { WHATSAPP_NUMBER, IPL_TEAMS } from '../constants';

export default function Cart() {
  const { cart, removeFromCart, totalItems, totalPrice, clearCart } = useCart();

  const handleWhatsAppCheckout = () => {
    let message = `Hello DAIZO Team 👋\n\nI would like to place an order for the following items:\n\n`;
    
    cart.forEach((item, idx) => {
      if (item.product) {
        message += `${idx + 1}. ${item.product.name} (Size: ${item.size}, Qty: ${item.quantity}) - ₹${item.product.price * item.quantity}\n`;
      } else if (item.customDesign) {
        const team = IPL_TEAMS.find(t => t.id === item.customDesign?.team);
        message += `${idx + 1}. CUSTOM ${item.customDesign.clothingType} - ${team?.name}\n   Name: ${item.customDesign.playerName}, Number: ${item.customDesign.playerNumber}\n   Qty: ${item.quantity} - ₹${2499 * item.quantity}\n`;
      }
    });

    message += `\nTotal Amount: ₹${totalPrice}\n\nPlease confirm payment details.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <div className="bg-zinc-900 p-8 rounded-full mb-8">
          <ShoppingBag size={64} className="text-gray-600" />
        </div>
        <h2 className="text-4xl font-black text-white italic mb-4">YOUR CART IS EMPTY</h2>
        <p className="text-gray-400 mb-10 text-center max-w-md">Looks like you haven't added any gear yet. Start designing your legacy today.</p>
        <Link 
          to="/customizer" 
          className="bg-emerald-500 text-black px-10 py-4 rounded-full font-black text-sm tracking-widest hover:bg-emerald-400 transition-all shadow-xl"
        >
          START DESIGNING
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-emerald-500 text-[10px] font-black uppercase tracking-[0.3em]">Your Selection</span>
            <h1 className="text-4xl md:text-6xl font-black text-white italic mt-2">SHOPPING CART</h1>
          </div>
          <button onClick={clearCart} className="text-xs font-bold text-gray-500 hover:text-red-500 transition-colors">CLEAR ALL</button>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="lg:w-2/3 space-y-6">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-zinc-900 rounded-3xl p-6 border border-white/5 flex flex-col sm:flex-row items-center gap-6"
                >
                  <div className="w-24 h-24 sm:w-32 sm:h-32 bg-black rounded-2xl overflow-hidden flex-shrink-0">
                    {item.product ? (
                      <img src={item.product.images[0]} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-emerald-500/10">
                        <Zap size={24} className="text-emerald-500 sm:w-8 sm:h-8" />
                      </div>
                    )}
                  </div>

                  <div className="flex-grow text-center sm:text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                      <h3 className="text-xl font-black text-white italic uppercase tracking-wider">
                        {item.product ? item.product.name : `CUSTOM ${item.customDesign?.clothingType}`}
                      </h3>
                      <span className="text-xl font-black text-white italic">₹{item.product ? item.product.price : 2499}</span>
                    </div>
                    
                    <div className="flex flex-wrap justify-center sm:justify-start gap-4 mb-4">
                      {item.size && (
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-black px-3 py-1 rounded-full border border-white/5">
                          Size: {item.size}
                        </span>
                      )}
                      {item.customDesign && (
                        <>
                          <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full">
                            Team: {IPL_TEAMS.find(t => t.id === item.customDesign?.team)?.name}
                          </span>
                          <span className="text-[10px] font-bold text-white uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full">
                            Name: {item.customDesign.playerName} | #{item.customDesign.playerNumber}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="flex items-center justify-center sm:justify-start space-x-6">
                      <div className="flex items-center space-x-4 bg-black rounded-full px-4 py-2 border border-white/5">
                        <button className="text-gray-500 hover:text-white"><Minus size={14} /></button>
                        <span className="text-sm font-black text-white">{item.quantity}</span>
                        <button className="text-gray-500 hover:text-white"><Plus size={14} /></button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="lg:w-1/3">
            <div className="bg-zinc-900 rounded-3xl p-8 border border-white/5 sticky top-32">
              <h3 className="text-xl font-black text-white italic uppercase tracking-wider mb-8">ORDER SUMMARY</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-bold uppercase tracking-widest">Subtotal ({totalItems} items)</span>
                  <span className="text-white font-black italic">₹{totalPrice}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-bold uppercase tracking-widest">Shipping</span>
                  <span className="text-emerald-500 font-black italic uppercase tracking-widest">FREE</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-bold uppercase tracking-widest">Tax</span>
                  <span className="text-white font-black italic">₹0</span>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 mb-10">
                <div className="flex justify-between items-end">
                  <span className="text-lg font-black text-white italic uppercase tracking-wider">Total</span>
                  <span className="text-3xl font-black text-emerald-500 italic">₹{totalPrice}</span>
                </div>
              </div>

              <button 
                onClick={handleWhatsAppCheckout}
                className="w-full group bg-emerald-500 text-black py-6 rounded-2xl font-black text-lg tracking-widest flex items-center justify-center space-x-4 hover:bg-emerald-400 transition-all active:scale-[0.98] shadow-xl"
              >
                <span>CHECKOUT VIA WHATSAPP</span>
                <Send size={24} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
              </button>
              
              <Link 
                to="/teams" 
                className="w-full flex items-center justify-center space-x-2 text-xs font-bold text-gray-500 mt-6 hover:text-white transition-colors"
              >
                <span>CONTINUE SHOPPING</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
