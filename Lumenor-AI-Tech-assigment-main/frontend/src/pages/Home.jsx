import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Headphones, 
  Watch, 
  TrendingUp, 
  Heart,
  Star,
  ShoppingBag,
  Mail,
  Globe
} from 'lucide-react';
import { productAPI, cartAPI } from '../services/api';
import { useAuth } from '../hooks/useContext';
import { useCart } from '../hooks/useContext';
import { toast } from 'react-toastify';

export default function Home() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { fetchCart } = useCart();
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await productAPI.getAll({ limit: 4 });
        if (res.data.success) {
          setTrendingProducts(res.data.data);
        }
      } catch (err) {
        console.error('Error loading home products:', err);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const handleQuickAdd = async (e, productId) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.error('Please sign in to add items to your cart.');
      navigate('/login');
      return;
    }

    try {
      const response = await cartAPI.add({ product_id: productId, quantity: 1 });
      if (response.data.success) {
        toast.success('Added to cart!');
        if (fetchCart) fetchCart();
      }
    } catch (err) {
      toast.error('Failed to add item');
    }
  };

  const categories = [
    { name: 'Audio', icon: <Headphones size={22} />, id: 1 },
    { name: 'Wearables', icon: <Watch size={22} />, id: 2 },
    { name: 'Footwear', icon: <TrendingUp size={22} />, id: 3 },
  ];

  return (
    <div className="space-y-20 -mt-8 pb-12 overflow-x-hidden">
      
      {/* Hero Banner Section */}
      <section className="relative w-full min-h-[600px] flex items-center bg-slate-900 rounded-3xl overflow-hidden shadow-2xl shadow-slate-950/20">
        
        {/* Animated ambient background glows */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-[30%] -right-[10%] w-[70%] h-[80%] rounded-full bg-blue-600/20 blur-[120px] animate-pulse"></div>
          <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[70%] rounded-full bg-indigo-600/10 blur-[100px]"></div>
          
          {/* Subtle Grid Pattern Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 sm:px-12 py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10 w-full">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-6 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-blue-400 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
              <Sparkles size={12} className="animate-spin-slow" />
              <span>Premium Collection 2026</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
              Timeless Design. <br />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                Hyper-Modern Tech.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-md leading-relaxed">
              Discover a curated gallery of high-end accessories, apparel, and gadgets meticulously optimized for style, speed, and premium durability.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link 
                to="/products" 
                className="btn-premium-accent px-8 py-3.5 text-base flex items-center gap-2 group hover:scale-[1.02] transition-transform"
              >
                <span>Explore Catalog</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/products?category=1" 
                className="btn-premium-secondary bg-white/5 border-white/10 text-white hover:bg-white/10 px-6 py-3.5 text-base"
              >
                Audio Gear
              </Link>
            </div>
          </motion.div>

          {/* Interactive Floating Product Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-blue-500/20 to-purple-500/20 flex items-center justify-center p-8 backdrop-blur-sm border border-white/5 shadow-inner">
              <motion.img 
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
                alt="Featured Product"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-[85%] h-[85%] object-contain rounded-2xl shadow-2xl rotate-6 hover:rotate-0 transition-transform duration-500"
              />
              
              {/* Overlay glass tag */}
              <div className="absolute -bottom-4 -left-4 glassmorphism-dark p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-white/10">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <Star size={18} fill="currentColor" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">Trending Item</p>
                  <p className="text-sm font-bold text-white">Ultra Wireless</p>
                  <p className="text-xs text-blue-400 font-semibold">₹9,999</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Brand Value Propositions Section */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="card-premium p-8 flex items-start gap-5 hover:border-slate-200 transition-colors group">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
            <Truck size={24} />
          </div>
          <div className="text-left space-y-1">
            <h3 className="font-bold text-lg text-slate-900">Express Delivery</h3>
            <p className="text-sm text-slate-500 leading-relaxed">Free premium shipping to your doorstep with tracking on every package.</p>
          </div>
        </div>
        <div className="card-premium p-8 flex items-start gap-5 hover:border-slate-200 transition-colors group">
          <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center flex-shrink-0 group-hover:bg-green-600 group-hover:text-white transition-all duration-300">
            <ShieldCheck size={24} />
          </div>
          <div className="text-left space-y-1">
            <h3 className="font-bold text-lg text-slate-900">Secure Processing</h3>
            <p className="text-sm text-slate-500 leading-relaxed">State-of-the-art encrypted transactions backed by secure stateful engines.</p>
          </div>
        </div>
        <div className="card-premium p-8 flex items-start gap-5 hover:border-slate-200 transition-colors group">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
            <RotateCcw size={24} />
          </div>
          <div className="text-left space-y-1">
            <h3 className="font-bold text-lg text-slate-900">Extended Returns</h3>
            <p className="text-sm text-slate-500 leading-relaxed">Unsatisfied with your luxurious purchase? Enjoy hassle-free 30-day returns.</p>
          </div>
        </div>
      </section>

      {/* Category Pills Slider */}
      <section className="max-w-7xl mx-auto px-4 text-center space-y-6">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-widest font-semibold text-blue-600">Curated Categories</p>
          <h2 className="text-3xl font-bold text-slate-900">Shop by department</h2>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-4">
          {categories.map((cat) => (
            <Link 
              key={cat.id} 
              to={`/products?category=${cat.id}`}
              className="px-6 py-4 rounded-2xl bg-white border border-slate-100 flex items-center gap-3 font-semibold text-slate-800 hover:text-blue-600 hover:border-slate-300 shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
            >
              <div className="text-slate-500 group-hover:text-blue-600">
                {cat.icon}
              </div>
              <span>{cat.name}</span>
            </Link>
          ))}
          <Link 
            to="/products"
            className="px-6 py-4 rounded-2xl bg-slate-900 font-semibold text-white hover:bg-slate-800 shadow-md shadow-slate-900/10 transition-all flex items-center gap-2"
          >
            <span>View All Catalog</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Trending Products Dynamic Section */}
      <section className="max-w-7xl mx-auto px-4 text-center space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between text-left gap-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest font-semibold text-blue-600">Top Choices</p>
            <h2 className="text-3xl font-black text-slate-900">Trending Now</h2>
          </div>
          <Link to="/products" className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1.5 group">
            <span>View all products</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="card-premium h-[380px] p-4 flex flex-col justify-between">
                <div className="w-full h-48 skeleton-pulse rounded-xl"></div>
                <div className="space-y-3">
                  <div className="h-6 w-3/4 skeleton-pulse rounded"></div>
                  <div className="h-4 w-1/4 skeleton-pulse rounded"></div>
                  <div className="h-10 w-full skeleton-pulse rounded-xl"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trendingProducts.map((product) => (
              <Link 
                to={`/products/${product.id}`} 
                key={product.id} 
                className="group relative card-premium flex flex-col h-full bg-white premium-shadow-hover border border-slate-100"
              >
                
                {/* Image Gallery view container */}
                <div className="relative bg-slate-50 h-56 flex items-center justify-center overflow-hidden p-6">
                  {product.image_url ? (
                    <img 
                      src={product.image_url} 
                      alt={product.name} 
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="text-slate-400 font-medium">No Image</div>
                  )}

                  {/* Absolute Badge tags */}
                  <div className="absolute top-4 left-4 glassmorphism px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1">
                    <span>★ {product.rating || 4.5}</span>
                  </div>

                  <button 
                    className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-white text-slate-400 hover:text-red-500 rounded-full border border-slate-100 shadow-sm transition-all duration-300"
                    title="Add to Wishlist"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toast.success('Saved to wishlist!');
                    }}
                  >
                    <Heart size={16} />
                  </button>
                </div>

                {/* Card Details and Actions */}
                <div className="p-5 flex-grow flex flex-col justify-between text-left space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Department {product.category_id}</span>
                    <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xl font-extrabold text-slate-900">₹{product.price.toLocaleString()}</span>
                    
                    {/* Minimal add to cart trigger */}
                    <button 
                      onClick={(e) => handleQuickAdd(e, product.id)}
                      className="p-2.5 rounded-xl bg-slate-950 hover:bg-blue-600 text-white transition-all shadow-md active:scale-95"
                      title="Add to Cart"
                    >
                      <ShoppingBag size={16} />
                    </button>
                  </div>
                </div>

              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Nike/Stripe Inspired Promo Section */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Banner Card 1 */}
        <div className="relative rounded-3xl bg-slate-900 text-white p-12 overflow-hidden shadow-xl min-h-[350px] flex flex-col justify-between text-left group">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-blue-500/20 blur-[80px] group-hover:bg-blue-500/30 transition-all"></div>
          <div className="space-y-4 z-10 max-w-sm">
            <span className="text-blue-400 text-xs font-bold uppercase tracking-widest">Active Wear</span>
            <h2 className="text-3xl font-black leading-tight">Elevate <br />Your Athletics</h2>
            <p className="text-slate-400 text-sm leading-relaxed">Experience ultimate ventilation, flexible cushioning, and waterproof technology built for precision movement.</p>
          </div>
          <Link 
            to="/products?category=3" 
            className="inline-flex items-center gap-2 text-white font-bold text-sm hover:text-blue-400 group/link transition-colors z-10 mt-6"
          >
            <span>Shop Premium Footwear</span>
            <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Banner Card 2 */}
        <div className="relative rounded-3xl bg-gradient-to-tr from-indigo-900 to-indigo-950 text-white p-12 overflow-hidden shadow-xl min-h-[350px] flex flex-col justify-between text-left group">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-purple-500/20 blur-[80px] group-hover:bg-purple-500/30 transition-all"></div>
          <div className="space-y-4 z-10 max-w-sm">
            <span className="text-purple-400 text-xs font-bold uppercase tracking-widest">Smart Devices</span>
            <h2 className="text-3xl font-black leading-tight">Connected <br />Intelligence</h2>
            <p className="text-slate-400 text-sm leading-relaxed">Harness tracking parameters, dynamic pulse measurements, and extended backup power housed in a titanium casing.</p>
          </div>
          <Link 
            to="/products?category=2" 
            className="inline-flex items-center gap-2 text-white font-bold text-sm hover:text-purple-400 group/link transition-colors z-10 mt-6"
          >
            <span>Shop Wearables</span>
            <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>

      </section>

      {/* Newsletter Section */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-8 bg-slate-50 border border-slate-100 rounded-3xl py-12 px-6 sm:px-12">
        <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto shadow-sm">
          <Mail size={22} />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Subscribe to our newsletter</h2>
          <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
            Get instant alerts about luxury collections, members-only price cuts, and high-end technical breakdowns.
          </p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); toast.success('Subscribed successfully!'); }} className="max-w-md mx-auto flex flex-col sm:flex-row items-center gap-3">
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="input-premium py-2.5"
            required
          />
          <button type="submit" className="btn-premium-primary py-2.5 w-full sm:w-auto flex-shrink-0">
            Subscribe
          </button>
        </form>
      </section>

      {/* Corporate Premium Multi-Column Footer */}
      <footer className="border-t border-slate-200/80 pt-16 pb-8 bg-white w-full">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10 text-left">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5 font-bold text-xl text-slate-900 tracking-tight">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md">
                <ShoppingBag size={16} />
              </div>
              <span className="font-semibold text-lg tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                LUXE<span className="font-extrabold text-blue-600">CART</span>
              </span>
            </Link>
            <p className="text-xs text-slate-500 leading-relaxed">
              Curated department of luxury accessories, state-of-the-art audio equipment, and wearable intelligence.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="p-2 bg-slate-50 hover:bg-blue-50 text-slate-500 hover:text-blue-600 rounded-lg transition-colors" title="Instagram">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01"/></svg>
              </a>
              <a href="#" className="p-2 bg-slate-50 hover:bg-blue-50 text-slate-500 hover:text-blue-600 rounded-lg transition-colors" title="Facebook">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/></svg>
              </a>
              <a href="#" className="p-2 bg-slate-50 hover:bg-blue-50 text-slate-500 hover:text-blue-600 rounded-lg transition-colors" title="Twitter X">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>

          {/* Departments Col */}
          <div className="space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-800">Departments</h4>
            <ul className="space-y-2 text-xs text-slate-500 font-medium">
              <li><Link to="/products?category=1" className="hover:text-blue-600 transition-colors">Premium Audio Gear</Link></li>
              <li><Link to="/products?category=2" className="hover:text-blue-600 transition-colors">Wearable Intelligence</Link></li>
              <li><Link to="/products?category=3" className="hover:text-blue-600 transition-colors">Athletic Footwear</Link></li>
            </ul>
          </div>

          {/* Company Col */}
          <div className="space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-800">Company</h4>
            <ul className="space-y-2 text-xs text-slate-500 font-medium">
              <li><a href="#" className="hover:text-blue-600 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Sustainability Policies</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-800">Support Center</h4>
            <ul className="space-y-2 text-xs text-slate-500 font-medium">
              <li><a href="#" className="hover:text-blue-600 transition-colors">Help Desk</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Order Tracking</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Refund & Return Policies</a></li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-medium">
          <p>© 2026 LuxeCart Premium Store. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <Globe size={12} />
            <span>English (US)</span>
            <span className="mx-1.5">•</span>
            <span>₹ INR</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
