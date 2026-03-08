import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Search } from 'lucide-react';
import { auth, googleProvider, signInWithPopup, signOut } from '../firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-3xl font-black tracking-tighter text-white italic">DAIZO</span>
            <span className="bg-emerald-500 text-black text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-widest">IPL 2026</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium text-white hover:text-emerald-400 transition-colors">HOME</Link>
            <Link to="/customizer" className="text-sm font-medium text-white hover:text-emerald-400 transition-colors">DESIGN YOUR OWN</Link>
            <Link to="/teams" className="text-sm font-medium text-white hover:text-emerald-400 transition-colors">TEAMS</Link>
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <button className="text-white hover:text-emerald-400 transition-colors">
              <Search size={20} />
            </button>
            <Link to="/cart" className="text-white hover:text-emerald-400 transition-colors relative">
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-emerald-500 text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to="/admin" className="text-xs font-bold text-emerald-500 hover:underline">ADMIN</Link>
                <button onClick={handleLogout} className="text-white hover:text-red-400 transition-colors">
                  <User size={20} />
                </button>
              </div>
            ) : (
              <button 
                onClick={handleLogin}
                className="bg-white text-black text-xs font-bold px-6 py-2.5 rounded-full hover:bg-emerald-500 transition-all active:scale-95"
              >
                LOGIN
              </button>
            )}
          </div>

          {/* Mobile Menu Button & Cart */}
          <div className="md:hidden flex items-center space-x-4">
            <Link to="/cart" className="text-white relative">
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-emerald-500 text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-black border-b border-white/10 px-4 py-8 space-y-6"
          >
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="block text-2xl font-bold text-white">HOME</Link>
            <Link to="/customizer" onClick={() => setIsMenuOpen(false)} className="block text-2xl font-bold text-white">DESIGN YOUR OWN</Link>
            <Link to="/teams" onClick={() => setIsMenuOpen(false)} className="block text-2xl font-bold text-white">TEAMS</Link>
            <div className="pt-6 border-t border-white/10 flex justify-between items-center">
              {user ? (
                <button onClick={handleLogout} className="text-white font-bold">LOGOUT</button>
              ) : (
                <button onClick={handleLogin} className="bg-emerald-500 text-black font-bold px-8 py-3 rounded-full w-full">LOGIN</button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
