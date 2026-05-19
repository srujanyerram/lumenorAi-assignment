import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  productAPI, 
  cartAPI 
} from '../../services/api';
import { useAuth } from '../../hooks/useContext';
import { useCart } from '../../hooks/useContext';
import { 
  Heart, 
  Star, 
  Truck, 
  RotateCcw, 
  ShieldCheck, 
  ShoppingBag, 
  Minus, 
  Plus,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { fetchCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    fetchProduct();
    setQuantity(1);
  }, [id]);

  const fetchProduct = async () => {
    setIsLoading(true);
    try {
      const response = await productAPI.getById(id);
      if (response.data.success) {
        const prod = response.data.data;
        setProduct(prod);
        
        // Fetch related products in the same category
        if (prod.category_id) {
          const relRes = await productAPI.getAll({ category: prod.category_id, limit: 5 });
          if (relRes.data.success) {
            // Filter out current product
            const filtered = relRes.data.data.filter(p => p.id !== prod.id).slice(0, 4);
            setRelatedProducts(filtered);
          }
        }
      }
    } catch (error) {
      toast.error('Error fetching product details');
      navigate('/products');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to add items to cart.');
      navigate('/login');
      return;
    }

    try {
      await cartAPI.add({
        product_id: product.id,
        quantity: parseInt(quantity),
      });
      toast.success('Product added to cart!');
      if (fetchCart) fetchCart();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add to cart');
    }
  };

  const handleIncrement = () => {
    if (quantity < product.stock) setQuantity(prev => prev + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) setQuantity(prev => prev - 1);
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left space-y-12">
        <div className="h-6 w-48 skeleton-pulse rounded"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="h-96 skeleton-pulse rounded-2xl"></div>
          <div className="space-y-6">
            <div className="h-10 w-3/4 skeleton-pulse rounded-lg"></div>
            <div className="h-6 w-1/4 skeleton-pulse rounded-lg"></div>
            <div className="h-20 w-full skeleton-pulse rounded-xl"></div>
            <div className="h-12 w-1/2 skeleton-pulse rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return <div className="text-center py-20 text-slate-500 font-medium">Product details could not be retrieved.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-left space-y-16">
      
      {/* Breadcrumb Path Links */}
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
        <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <ChevronRight size={12} />
        <Link to="/products" className="hover:text-blue-600 transition-colors">Catalog</Link>
        <ChevronRight size={12} />
        <span className="text-slate-600 line-clamp-1">{product.name}</span>
      </div>

      {/* Main Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Col: High-End Product Image View */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 flex items-center justify-center relative overflow-hidden group select-none min-h-[450px]">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="max-h-[350px] object-contain group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="text-slate-400">No Image Available</div>
            )}
            
            {/* Wishlist Hearts */}
            <button
              onClick={() => {
                setIsWishlisted(!isWishlisted);
                toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!');
              }}
              className="absolute top-6 right-6 p-3 bg-white hover:bg-slate-50 text-slate-400 hover:text-red-500 rounded-full border border-slate-100 shadow-md transition-all duration-300"
              title="Add to Wishlist"
            >
              <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} className={isWishlisted ? 'text-red-500' : 'text-slate-400'} />
            </button>
          </div>
        </div>

        {/* Right Col: High-End Product Description panel */}
        <div className="lg:col-span-6 space-y-8">
          
          {/* Header Info */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-blue-600 text-[10px] font-bold uppercase tracking-wider">
              <Sparkles size={10} />
              <span>State-of-the-Art Gear</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              {product.name}
            </h1>

            {/* Ratings & Reviews */}
            <div className="flex items-center gap-3 pt-1">
              <div className="flex items-center text-yellow-500">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={15} fill={s <= Math.round(product.rating || 4.5) ? 'currentColor' : 'none'} />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded-md">{product.rating || 4.5}</span>
              <span className="h-3 w-[1px] bg-slate-200"></span>
              <span className="text-xs text-slate-400 font-semibold">142 reviews</span>
            </div>
          </div>

          {/* Pricing & Stock Details */}
          <div className="flex items-end justify-between border-t border-b border-slate-100 py-6">
            <div className="space-y-1">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">LuxePrice</span>
              <p className="text-4xl font-black text-slate-900">₹{product.price.toLocaleString()}</p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">Availability</span>
              <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                product.stock > 0 
                  ? 'bg-green-50 text-green-700' 
                  : 'bg-red-50 text-red-700'
              }`}>
                {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
              </span>
            </div>
          </div>

          {/* Dynamic Tabs (Description / Shipping) */}
          <div className="space-y-4 text-left">
            <div className="flex gap-4 border-b border-slate-100">
              {['description', 'features', 'specifications'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 text-xs font-bold uppercase tracking-widest border-b-2 transition-all -mb-px capitalize ${
                    activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="text-sm text-slate-600 leading-relaxed font-normal">
              {activeTab === 'description' && (
                <p>{product.description}</p>
              )}
              {activeTab === 'features' && (
                <ul className="list-disc pl-5 space-y-1 text-slate-500">
                  <li>Constructed with resilient high-integrity polymers.</li>
                  <li>Fully custom-calibrated for maximum premium response.</li>
                  <li>Intricate tactile surfaces optimized for ease of use.</li>
                </ul>
              )}
              {activeTab === 'specifications' && (
                <table className="w-full text-xs border-collapse">
                  <tbody>
                    <tr className="border-b border-slate-50"><td className="py-2 font-bold text-slate-400 uppercase">Weight</td><td className="py-2 text-slate-600">340 grams</td></tr>
                    <tr className="border-b border-slate-50"><td className="py-2 font-bold text-slate-400 uppercase">Origin</td><td className="py-2 text-slate-600">Premium Imported</td></tr>
                    <tr className="border-b border-slate-50"><td className="py-2 font-bold text-slate-400 uppercase">Warranty</td><td className="py-2 text-slate-600">2-Year Full Protection</td></tr>
                  </tbody>
                </table>
              )}
            </div>
          </div>

          {/* Stepper Quantity and Add to Cart Section */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              
              {/* Custom Quantity Stepper Pill */}
              <div className="flex items-center justify-between border border-slate-200 rounded-xl px-2 py-1 bg-white shadow-sm w-full sm:w-32 h-12">
                <button 
                  onClick={handleDecrement}
                  disabled={quantity <= 1 || product.stock === 0}
                  className="p-2 text-slate-400 hover:text-slate-800 disabled:opacity-30 active:scale-95 transition-all"
                >
                  <Minus size={14} />
                </button>
                <span className="font-bold text-slate-800 text-sm">{quantity}</span>
                <button 
                  onClick={handleIncrement}
                  disabled={quantity >= product.stock || product.stock === 0}
                  className="p-2 text-slate-400 hover:text-slate-800 disabled:opacity-30 active:scale-95 transition-all"
                >
                  <Plus size={14} />
                </button>
              </div>

              {/* Add to Cart button */}
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="w-full btn-premium-primary h-12 flex items-center justify-center gap-2"
              >
                <ShoppingBag size={18} />
                <span>{product.stock === 0 ? 'Out of Stock' : 'Add to Shopping Cart'}</span>
              </button>
            </div>
          </div>

          {/* Secure Badging Section */}
          <div className="grid grid-cols-3 gap-4 bg-slate-50/50 border border-slate-100 rounded-2xl p-4">
            <div className="text-center space-y-1">
              <div className="text-blue-600 flex justify-center"><Truck size={18} /></div>
              <p className="text-[10px] font-bold text-slate-800">Express Delivery</p>
              <p className="text-[9px] text-slate-400">Guaranteed 2-day</p>
            </div>
            <div className="text-center space-y-1">
              <div className="text-blue-600 flex justify-center"><RotateCcw size={18} /></div>
              <p className="text-[10px] font-bold text-slate-800">30-Day Policy</p>
              <p className="text-[9px] text-slate-400">Hassle-free returns</p>
            </div>
            <div className="text-center space-y-1">
              <div className="text-blue-600 flex justify-center"><ShieldCheck size={18} /></div>
              <p className="text-[10px] font-bold text-slate-800">Full Coverage</p>
              <p className="text-[9px] text-slate-400">Secure transactions</p>
            </div>
          </div>

        </div>

      </div>

      {/* Dynamic Related Products Grid */}
      {relatedProducts.length > 0 && (
        <section className="space-y-8 pt-8 border-t border-slate-100">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest font-semibold text-blue-600">Similiar items</p>
            <h2 className="text-2xl font-black text-slate-900">People also looked at</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((p) => (
              <Link 
                to={`/products/${p.id}`} 
                key={p.id} 
                className="group card-premium flex flex-col h-full bg-white premium-shadow-hover border border-slate-100"
              >
                <div className="relative bg-slate-50 h-48 flex items-center justify-center overflow-hidden p-6">
                  {p.image_url ? (
                    <img 
                      src={p.image_url} 
                      alt={p.name} 
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="text-slate-400">No Image</div>
                  )}
                </div>
                <div className="p-4 text-left space-y-2 flex-grow flex flex-col justify-between">
                  <h3 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors line-clamp-1 text-sm">
                    {p.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-base">₹{p.price.toLocaleString()}</span>
                    <span className="text-xs text-yellow-500 flex items-center gap-0.5">★ {p.rating || 4.5}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
