import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Tag, 
  Clock, 
  Copy, 
  Check, 
  Gift, 
  Flame, 
  ArrowRight,
  ShoppingBag,
  Percent
} from 'lucide-react';
import { productAPI, cartAPI } from '../services/api';
import { useAuth, useCart } from '../hooks/useContext';

export default function Offers() {
  const [copiedCode, setCopiedCode] = useState(null);
  const [dealProducts, setDealProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { isAuthenticated } = useAuth();
  const { fetchCart } = useCart();
  const [addingStates, setAddingStates] = useState({}); // { [productId]: 'adding' | 'added' }

  // Active promo codes
  const coupons = [
    { code: 'LUXESAVE20', discount: '20% OFF', desc: 'Valid sitewide on all electronics, wearables, and fashion.', minSpend: 'None' },
    { code: 'FREESHIP', discount: 'FREE SHIPPING', desc: 'Complimentary premium shipping on all checkout carts.', minSpend: '₹15,000' },
    { code: 'LUXE10', discount: '10% OFF', desc: 'Welcome bonus code for newly registered shoppers.', minSpend: '₹5,000' }
  ];

  // Active flash timer clock countdown simulator
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 34, seconds: 51 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 4, minutes: 34, seconds: 51 }; // restart loop
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const loadDealProducts = async () => {
      try {
        setIsLoading(true);
        const res = await productAPI.getAll();
        // Take a few items for flash deals
        if (res.data.success && res.data.data) {
          const selected = res.data.data.slice(0, 3).map((p, idx) => {
            const discounts = [0.25, 0.15, 0.20]; // 25%, 15%, 20%
            const originalPrice = p.price / (1 - discounts[idx]);
            return {
              ...p,
              originalPrice: originalPrice.toFixed(2),
              discountPercent: Math.round(discounts[idx] * 100)
            };
          });
          setDealProducts(selected);
        }
      } catch (err) {
        console.error('Failed to load deals products', err);
      } finally {
        setIsLoading(false);
      }
    };
    loadDealProducts();
  }, []);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    toast.success(`Coupon "${code}" copied to clipboard!`);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleAddToCart = async (product) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to add items to cart.');
      return;
    }

    setAddingStates(prev => ({ ...prev, [product.id]: 'adding' }));

    try {
      // Direct post to cart
      const cartRes = await cartAPI.add({ product_id: product.id, quantity: 1 });
      if (cartRes.data.success) {
        toast.success(`Added ${product.name} to cart!`);
        if (fetchCart) fetchCart();
        setAddingStates(prev => ({ ...prev, [product.id]: 'added' }));
        setTimeout(() => {
          setAddingStates(prev => ({ ...prev, [product.id]: null }));
        }, 2000);
      } else {
        setAddingStates(prev => ({ ...prev, [product.id]: null }));
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add item.');
      setAddingStates(prev => ({ ...prev, [product.id]: null }));
    }
  };

  return (
    <div className="space-y-12 pb-12">
      
      {/* Dynamic Animated Offers Header Banner */}
      <div className="relative rounded-3xl bg-slate-950 text-white overflow-hidden py-16 px-8 sm:px-12 premium-shadow border border-slate-900">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-blue-500/10 blur-[90px]"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-amber-500/10 blur-[90px]"></div>
        </div>

        <div className="relative z-10 max-w-2xl text-left space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-xs font-bold text-amber-400">
            <Flame size={12} className="animate-bounce" />
            <span>Summer Clearance Exclusives</span>
          </span>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Premium Savings.<br />
              <span className="bg-gradient-to-r from-amber-400 via-amber-200 to-blue-400 bg-clip-text text-transparent">Zero Compromises.</span>
            </h1>
            <p className="text-slate-400 text-sm sm:text-base max-w-lg leading-relaxed">
              Explore limited-time active promotional keys, copy coupon triggers, and discover premium markdowns on high-end tech, accessories, and designs.
            </p>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <a href="#active-coupons" className="px-5 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-all hover:shadow-lg hover:shadow-amber-500/10 active:scale-95">
              Browse Active Coupons
            </a>
            <a href="#flash-deals" className="px-5 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl font-semibold text-xs sm:text-sm tracking-wide transition-all">
              View Flash Deals
            </a>
          </div>
        </div>
      </div>

      {/* Coupons Section */}
      <div id="active-coupons" className="space-y-6 text-left scroll-mt-24">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Tag size={22} className="text-blue-600 animate-pulse" />
            <span>Active Promotion Codes</span>
          </h2>
          <p className="text-xs text-slate-500">Apply these verified keys during secure cart checkout for immediate deductions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coupons.map((coupon) => (
            <div 
              key={coupon.code}
              className="bg-white border border-slate-100 rounded-2xl p-6 premium-shadow relative flex flex-col justify-between overflow-hidden group hover:border-blue-200/60 hover:-translate-y-1 transition-all"
            >
              {/* Light corner detail */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50/50 rounded-bl-[100px] pointer-events-none transition-colors group-hover:bg-blue-100/30"></div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-md text-[10px] font-extrabold uppercase tracking-wider border border-blue-100">
                      Active Code
                    </span>
                    <h3 className="text-xl font-black text-slate-900 pt-1">{coupon.discount}</h3>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Percent size={14} />
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600">
                  <p className="leading-relaxed">{coupon.desc}</p>
                  <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider pt-1">
                    Min Spend: <span className="text-slate-700">{coupon.minSpend}</span>
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-3 mt-4">
                <code className="px-3 py-1.5 bg-slate-50 border border-slate-200/80 rounded-lg text-xs font-bold text-slate-800 tracking-wider select-all">
                  {coupon.code}
                </code>
                
                <button
                  onClick={() => handleCopy(coupon.code)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-widest transition-all flex items-center gap-1.5 ${
                    copiedCode === coupon.code
                      ? 'bg-green-50 text-green-700 border border-green-200'
                      : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
                  }`}
                >
                  {copiedCode === coupon.code ? (
                    <>
                      <Check size={10} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={10} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Flash Deals Section */}
      <div id="flash-deals" className="space-y-6 text-left scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <Clock size={22} className="text-amber-500 animate-spin" style={{ animationDuration: '20s' }} />
              <span>Limited-Time Flash Deals</span>
            </h2>
            <p className="text-xs text-slate-500">Premium items marked down for the next few hours only. Grab them before stock depletes.</p>
          </div>

          {/* Clock timer display */}
          <div className="inline-flex items-center gap-2 bg-slate-950 text-white px-4 py-2 rounded-2xl shadow-sm border border-slate-900 select-none">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500">Ends in:</span>
            <div className="flex items-center gap-1 font-mono text-sm font-black text-amber-400">
              <span>{String(timeLeft.hours).padStart(2, '0')}</span>
              <span className="animate-pulse text-white">:</span>
              <span>{String(timeLeft.minutes).padStart(2, '0')}</span>
              <span className="animate-pulse text-white">:</span>
              <span>{String(timeLeft.seconds).padStart(2, '0')}</span>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-80 rounded-2xl border border-slate-100 skeleton-pulse bg-slate-100"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dealProducts.map((p) => (
              <div 
                key={p.id}
                className="bg-white border border-slate-100 rounded-2xl overflow-hidden premium-shadow group hover:border-amber-200/60 transition-all flex flex-col justify-between"
              >
                {/* Image box with relative percentage off tags */}
                <div className="relative h-48 bg-slate-50 overflow-hidden">
                  <img 
                    src={p.image_url} 
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-amber-500 text-slate-950 font-black text-[10px] px-2.5 py-1 rounded-lg uppercase tracking-wider shadow">
                    Save {p.discountPercent}%
                  </div>
                  
                  {/* Stock countdown alert */}
                  <div className="absolute bottom-3 left-3 bg-slate-950/70 backdrop-blur text-white text-[9px] px-2 py-0.5 rounded-md font-bold">
                    Only {p.stock} units left!
                  </div>
                </div>

                {/* Details info */}
                <div className="p-5 text-left flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-bold text-slate-900 text-base leading-tight truncate">{p.name}</h3>
                    <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed">{p.description}</p>
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-black text-slate-950">₹{parseFloat(p.price).toLocaleString('en-IN')}</span>
                      <span className="text-xs text-slate-400 line-through">₹{parseFloat(p.originalPrice).toLocaleString('en-IN')}</span>
                    </div>

                    <button
                      onClick={() => handleAddToCart(p)}
                      disabled={addingStates[p.id] === 'adding'}
                      className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow transition-all active:scale-95 ${
                        addingStates[p.id] === 'added'
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          : 'btn-premium-primary'
                      }`}
                    >
                      {addingStates[p.id] === 'adding' ? (
                        <>
                          <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                          <span>Adding...</span>
                        </>
                      ) : addingStates[p.id] === 'added' ? (
                        <>
                          <Check size={14} className="text-white animate-bounce" />
                          <span>Added to Bag</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={14} />
                          <span>Grab Flash Deal</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      {/* Corporate Exclusive Bundles */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 relative overflow-hidden text-left premium-shadow border border-slate-800">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-blue-500/10 blur-[80px]"></div>
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="px-2.5 py-1 bg-amber-500/15 border border-amber-500/20 text-amber-400 rounded-lg text-[9px] font-extrabold uppercase tracking-widest">
              Limited-Time Bundle Offers
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              The Digital Executive Suite
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Consolidate your workspaces. Elevate your performance. Get our **Walnut Adjustable Standing Desk** combined with the **Ultra 4K Gaming Monitor** at a dedicated luxury bundle savings of over ₹25,000 off!
            </p>
            <div className="pt-2">
              <Link 
                to="/products/8" 
                className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-400 hover:text-amber-300 transition-colors"
              >
                <span>View Bundle Specifications</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Pricing widget */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 text-center sm:text-left flex flex-col justify-between relative">
            <div className="absolute top-3 right-3 bg-blue-600 text-white text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md shadow">
              Save 20%
            </div>
            
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Premium Bundle Price</span>
              <div className="flex items-baseline justify-center sm:justify-start gap-2">
                <span className="text-3xl font-black text-white">₹719.00</span>
                <span className="text-sm text-slate-500 line-through">₹898.00</span>
              </div>
            </div>

            <button
              onClick={() => handleAddToCart({ id: 'bundle', name: 'Digital Executive Suite Bundle' })}
              disabled={addingStates['bundle'] === 'adding'}
              className={`w-full py-3 rounded-xl font-bold text-xs tracking-wider uppercase transition-all shadow-md active:scale-95 flex items-center justify-center gap-1.5 ${
                addingStates['bundle'] === 'added'
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-amber-500/5'
              }`}
            >
              {addingStates['bundle'] === 'adding' ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>Securing Bundle...</span>
                </>
              ) : addingStates['bundle'] === 'added' ? (
                <>
                  <Check size={13} className="text-white animate-bounce" />
                  <span>Bundle Claimed!</span>
                </>
              ) : (
                <>
                  <Gift size={13} />
                  <span>Claim Bundle Savings</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
