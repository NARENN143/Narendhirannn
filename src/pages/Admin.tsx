import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { auth, db, collection, addDoc, getDocs, deleteDoc, doc } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { Product } from '../types';
import { IPL_TEAMS, MATERIALS, CLOTHING_TYPES } from '../constants';
import { Plus, Trash2, Package, TrendingUp, Users, DollarSign } from 'lucide-react';

export default function Admin() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    team: IPL_TEAMS[0].id,
    price: 0,
    materialOptions: [MATERIALS[0]],
    images: [''],
    stock: 0,
    description: '',
    category: 'Jersey',
    isLimited: false
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && user.email === 'cnpproductionofficial@gmail.com') {
        setIsAdmin(true);
        fetchProducts();
      } else {
        setIsAdmin(false);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const fetchProducts = async () => {
    const snapshot = await getDocs(collection(db, 'products'));
    setProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product)));
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'products'), newProduct);
      setNewProduct({
        name: '',
        team: IPL_TEAMS[0].id,
        price: 0,
        materialOptions: [MATERIALS[0]],
        images: [''],
        stock: 0,
        description: '',
        category: 'Jersey',
        isLimited: false
      });
      fetchProducts();
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteDoc(doc(db, 'products', id));
        fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-white">Loading...</div>;
  if (!isAdmin) return <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white p-4 text-center">
    <h1 className="text-4xl font-black italic mb-4">ACCESS DENIED</h1>
    <p className="text-gray-400">Only authorized administrators can access this dashboard.</p>
  </div>;

  return (
    <div className="min-h-screen bg-black pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span className="text-emerald-500 text-[10px] font-black uppercase tracking-[0.3em]">Control Center</span>
            <h1 className="text-4xl md:text-6xl font-black text-white italic mt-2">ADMIN DASHBOARD</h1>
          </div>
          <div className="flex gap-4">
            <div className="bg-zinc-900 border border-white/5 p-4 rounded-2xl flex items-center space-x-4">
              <div className="bg-emerald-500/10 p-2 rounded-lg text-emerald-500"><Package size={20} /></div>
              <div>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Total Products</p>
                <p className="text-xl font-black text-white italic">{products.length}</p>
              </div>
            </div>
            <div className="bg-zinc-900 border border-white/5 p-4 rounded-2xl flex items-center space-x-4">
              <div className="bg-blue-500/10 p-2 rounded-lg text-blue-500"><DollarSign size={20} /></div>
              <div>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Revenue</p>
                <p className="text-xl font-black text-white italic">₹45.2K</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Add Product Form */}
          <div className="lg:col-span-1">
            <div className="bg-zinc-900 rounded-3xl p-8 border border-white/5">
              <h3 className="text-xl font-black text-white italic uppercase tracking-wider mb-8 flex items-center space-x-3">
                <Plus size={20} className="text-emerald-500" />
                <span>Add New Product</span>
              </h3>
              
              <form onSubmit={handleAddProduct} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-2">Product Name</label>
                  <input 
                    type="text" 
                    required
                    value={newProduct.name}
                    onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-2">Team</label>
                    <select 
                      value={newProduct.team}
                      onChange={e => setNewProduct({...newProduct, team: e.target.value})}
                      className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                    >
                      {IPL_TEAMS.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-2">Category</label>
                    <select 
                      value={newProduct.category}
                      onChange={e => setNewProduct({...newProduct, category: e.target.value as any})}
                      className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                    >
                      {CLOTHING_TYPES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-2">Price (₹)</label>
                    <input 
                      type="number" 
                      required
                      value={newProduct.price}
                      onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})}
                      className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-2">Stock</label>
                    <input 
                      type="number" 
                      required
                      value={newProduct.stock}
                      onChange={e => setNewProduct({...newProduct, stock: Number(e.target.value)})}
                      className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-2">Image URL</label>
                  <input 
                    type="text" 
                    value={newProduct.images?.[0]}
                    onChange={e => setNewProduct({...newProduct, images: [e.target.value]})}
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="flex items-center space-x-3">
                  <input 
                    type="checkbox" 
                    id="limited"
                    checked={newProduct.isLimited}
                    onChange={e => setNewProduct({...newProduct, isLimited: e.target.checked})}
                    className="w-4 h-4 accent-emerald-500"
                  />
                  <label htmlFor="limited" className="text-xs font-bold text-white uppercase tracking-widest">Limited Edition Drop</label>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-emerald-500 text-black py-4 rounded-xl font-black text-sm tracking-widest hover:bg-emerald-400 transition-all"
                >
                  CREATE PRODUCT
                </button>
              </form>
            </div>
          </div>

          {/* Product List */}
          <div className="lg:col-span-2">
            <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-white/5">
              <div className="p-8 border-b border-white/5 flex justify-between items-center">
                <h3 className="text-xl font-black text-white italic uppercase tracking-wider">Inventory</h3>
                <span className="text-xs font-bold text-gray-500">{products.length} Items</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] border-b border-white/5">
                      <th className="px-8 py-4">Product</th>
                      <th className="px-8 py-4">Team</th>
                      <th className="px-8 py-4">Price</th>
                      <th className="px-8 py-4">Stock</th>
                      <th className="px-8 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-8 py-6">
                          <div className="flex items-center space-x-4">
                            <img src={p.images[0]} className="w-12 h-12 rounded-lg object-cover" alt="" referrerPolicy="no-referrer" />
                            <span className="font-bold text-white text-sm">{p.name}</span>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{p.team}</span>
                        </td>
                        <td className="px-8 py-6 font-black text-white italic">₹{p.price}</td>
                        <td className="px-8 py-6">
                          <span className={`text-xs font-bold px-3 py-1 rounded-full ${p.stock < 10 ? 'bg-red-500/10 text-red-500' : 'bg-emerald-500/10 text-emerald-500'}`}>
                            {p.stock} units
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <button 
                            onClick={() => p.id && handleDeleteProduct(p.id)}
                            className="text-gray-500 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
