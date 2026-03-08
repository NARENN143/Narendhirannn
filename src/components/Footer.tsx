import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <span className="text-3xl font-black tracking-tighter text-white italic">DAIZO</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Premium sports fashion brand for the next generation of cricket fans. 
              Limited edition IPL 2026 gear, designed by you.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Youtube size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Shop</h4>
            <ul className="space-y-4">
              <li><Link to="/teams" className="text-gray-400 hover:text-white text-sm transition-colors">All Teams</Link></li>
              <li><Link to="/customizer" className="text-gray-400 hover:text-white text-sm transition-colors">Custom Jerseys</Link></li>
              <li><Link to="/teams/csk" className="text-gray-400 hover:text-white text-sm transition-colors">CSK Collection</Link></li>
              <li><Link to="/teams/mi" className="text-gray-400 hover:text-white text-sm transition-colors">MI Collection</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Support</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Size Guide</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Get notified about limited edition drops.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/5 border border-white/10 rounded-l-full px-4 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 w-full"
              />
              <button className="bg-emerald-500 text-black font-bold px-6 py-2 rounded-r-full text-sm hover:bg-emerald-400 transition-colors">
                JOIN
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-500 text-xs">© 2026 DAIZO SPORTSWEAR. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
