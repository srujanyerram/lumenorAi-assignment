import React from 'react';
import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { cartAPI } from '../../services/api';
import { useCart } from '../../hooks/useContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trash2, 
  Minus, 
  Plus, 
  ShoppingBag, 
  ArrowRight, 
  Lock, 
  Tag, 
  Percent, 
  ChevronRight,
  ShieldAlert
} from 'lucide-react';

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const navigate = useNavigate();
  const { fetchCart } = useCart();

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    setIsLoading(true);
    try {
      const response = await cartAPI.get();
      if (response.data.success) {
        setCartItems(response.data.data);
      }
    } catch (error) {
      toast.error('Error fetching cart');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateQuantity = async (itemId, quantity) => {
    if (quantity < 1) return;
    try {
      await cartAPI.update(itemId, { quantity });
      // Update local state directly for speedy feedback
      setCartItems(prev => prev.map(item => item.id === itemId ? { ...item, quantity } : item));
      if (fetchCart) fetchCart();
    } catch (error) {
      toast.error('Error updating quantity');
      loadCart();
    }
  };

  const handleRemove = async (itemId) => {
    try {
      await cartAPI.remove(itemId);
      setCartItems(prev => prev.filter(item => item.id !== itemId));
      toast.success('Removed from cart');
      if (fetchCart) fetchCart();
    } catch (error) {
      toast.error('Error removing from cart');
    }
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'LUXESAVE20') {
      setDiscount(0.20);
      toast.success('Coupon LUXESAVE20 (20% Off) applied successfully!');
    } else {
      toast.error('Invalid coupon code. Try LUXESAVE20');
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = subtotal * discount;
  const shippingCharge = subtotal > 15000 ? 0 : 499;
  const total = subtotal - discountAmount + shippingCharge;
  const freeShippingThreshold = 15000;
  const freeShippingProgress = Math.min((subtotal / freeShippingThreshold) * 100, 100);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left space-y-8">
        <div className="h-8 w-48 skeleton-pulse rounded"></div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="h-32 skeleton-pulse rounded-2xl"></div>
            <div className="h-32 skeleton-pulse rounded-2xl"></div>
          </div>
          <div className="h-80 skeleton-pulse rounded-2xl"></div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-md mx-auto py-20 px-4 text-center space-y-6">
        <div className="w-20 h-20 bg-slate-50 border border-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
          <ShoppingBag size={32} />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-slate-800">Your shopping cart is empty</h2>
          <p className="text-sm text-slate-400">Add beautiful luxury items from our premium catalog to start checking out.</p>
        </div>
        <button
          onClick={() => navigate('/products')}
          className="btn-premium-primary py-3 w-full"
        >
          Explore Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-left space-y-10">
      
      {/* Title Header */}
      <div className="border-b border-slate-100 pb-6">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Shopping Bag</h1>
        <p className="text-sm text-slate-500 mt-1">Review the luxury items selected for secure stateful checkout.</p>
      </div>

      {/* Cart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Col: Cart Items rows list */}
        <div className="lg:col-span-8 space-y-4">
          <AnimatePresence mode="popLayout">
            {cartItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3 }}
                className="card-premium p-5 flex flex-col sm:flex-row items-center gap-6 relative"
              >
                {/* Product Thumbnail */}
                <div className="w-24 h-24 bg-slate-50 rounded-2xl border border-slate-100 flex-shrink-0 flex items-center justify-center p-3 select-none">
                  {item.image_url ? (
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <div className="text-slate-400 text-xs">No Image</div>
                  )}
                </div>

                {/* Mid Details */}
                <div className="flex-grow text-center sm:text-left space-y-3 w-full">
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Category {item.category_id}</span>
                    <h3 className="font-bold text-slate-900 text-base leading-snug line-clamp-1">
                      {item.name}
                    </h3>
                  </div>

                  {/* Quantity Stepper & Remove */}
                  <div className="flex items-center justify-between sm:justify-start gap-4">
                    {/* Stepper control block */}
                    <div className="flex items-center justify-between border border-slate-200 rounded-lg px-1.5 py-0.5 bg-white shadow-sm w-24">
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="p-1 text-slate-400 hover:text-slate-800 disabled:opacity-30 active:scale-95 transition-all"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="font-bold text-slate-800 text-xs">{item.quantity}</span>
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-1 text-slate-400 hover:text-slate-800 active:scale-95 transition-all"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    {/* Trash Delete button */}
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="p-2 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Right Col: Prices */}
                <div className="text-right flex sm:flex-col justify-between sm:justify-start items-center sm:items-end w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100 flex-shrink-0">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-0.5 sm:hidden">Total price</span>
                  <p className="text-lg font-black text-slate-900">
                    ₹{(item.price * item.quantity).toLocaleString()}
                  </p>
                  <p className="text-[10px] text-slate-400 font-semibold hidden sm:block">
                    ₹{item.price.toLocaleString()} each
                  </p>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Right Col: Checkout summary and Shipping meter */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Shipping Meter Progress Bar */}
          <div className="card-premium p-6 space-y-4">
            <h3 className="font-bold text-slate-800 text-sm text-left">Shipping Progress</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-500">
                {subtotal >= freeShippingThreshold ? (
                  <span className="font-bold text-green-600">✓ You qualified for Free Shipping!</span>
                ) : (
                  <span>Add <span className="font-bold text-slate-900">₹{(freeShippingThreshold - subtotal).toLocaleString()}</span> more for free delivery</span>
                )}
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-600 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${freeShippingProgress}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Pricing Summary Card */}
          <div className="card-premium p-6 space-y-6 sticky top-24">
            <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>
            
            <div className="space-y-3.5 border-b border-slate-100 pb-4 text-sm font-medium">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal:</span>
                <span className="text-slate-800 font-bold">₹{subtotal.toLocaleString()}</span>
              </div>
              
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span className="flex items-center gap-1">
                    <Percent size={14} />
                    <span>Discount (20%):</span>
                  </span>
                  <span className="font-bold">-₹{discountAmount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-500">
                <span>Estimated Shipping:</span>
                <span className="text-slate-800 font-bold">
                  {shippingCharge === 0 ? 'Free' : `₹${shippingCharge}`}
                </span>
              </div>
              
              <div className="flex justify-between text-slate-500">
                <span>Estimated Tax:</span>
                <span className="text-slate-800 font-bold">Included</span>
              </div>
            </div>

            <div className="flex justify-between items-baseline">
              <span className="font-extrabold text-slate-950 text-base">Grand Total:</span>
              <span className="text-2xl font-black text-slate-900">₹{total.toLocaleString()}</span>
            </div>

            {/* Promotional Code input */}
            <form onSubmit={handleApplyCoupon} className="space-y-2">
              <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest text-left">Promotional Coupon</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Enter code (LUXESAVE20)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="input-premium py-2 text-xs"
                />
                <button
                  type="submit"
                  className="btn-premium-secondary py-2 text-xs flex-shrink-0 px-4"
                >
                  Apply
                </button>
              </div>
            </form>

            {/* Check out buttons */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => navigate('/checkout')}
                className="w-full btn-premium-primary py-3 flex items-center justify-center gap-2 font-bold text-sm"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} />
              </button>
              
              <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 font-semibold select-none">
                <Lock size={12} />
                <span>Transactions are fully encrypted</span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
