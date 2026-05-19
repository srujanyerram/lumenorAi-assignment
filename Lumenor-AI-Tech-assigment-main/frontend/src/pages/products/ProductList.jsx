import React from 'react';
import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  productAPI, 
  cartAPI 
} from '../../services/api';
import { useAuth } from '../../hooks/useContext';
import { useCart } from '../../hooks/useContext';
import { 
  Search, 
  SlidersHorizontal, 
  Heart, 
  Star, 
  ShoppingBag,
  Grid3X3,
  ListFilter,
  PackageX,
  Check
} from 'lucide-react';

const ProductCard = ({ product, onQuickAdd }) => {
  const { id, name, price, image_url, rating, category_id } = product;
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addingState, setAddingState] = useState(null); // null | 'adding' | 'added'

  const toggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist!');
  };

  const handleQuickAddClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAddingState('adding');
    const success = await onQuickAdd(e, id);
    if (success) {
      setAddingState('added');
      setTimeout(() => setAddingState(null), 2000);
    } else {
      setAddingState(null);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <Link 
        to={`/products/${id}`}
        className="group relative card-premium flex flex-col h-full bg-white premium-shadow-hover border border-slate-100/60"
      >
        {/* Product Image Container */}
        <div className="relative bg-slate-50 h-64 flex items-center justify-center overflow-hidden p-6">
          {image_url ? (
            <img
              src={image_url}
              alt={name}
              className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="text-slate-400 font-medium">No Image Available</div>
          )}

          {/* Absolute Tags */}
          <div className="absolute top-4 left-4 glassmorphism px-2.5 py-1 rounded-xl text-[10px] font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1">
            <Star size={10} fill="currentColor" className="text-yellow-500 border-none" />
            <span>{rating || 4.5}</span>
          </div>

          <button
            onClick={toggleWishlist}
            className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-white text-slate-400 hover:text-red-500 rounded-full border border-slate-100 shadow-sm transition-all duration-300 active:scale-90"
            title="Save to Wishlist"
          >
            <Heart 
              size={15} 
              fill={isWishlisted ? 'currentColor' : 'none'} 
              className={isWishlisted ? 'text-red-500' : 'text-slate-400'} 
            />
          </button>
        </div>

        {/* Card Details */}
        <div className="p-5 flex-grow flex flex-col justify-between text-left space-y-4">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Dept. {category_id}</span>
            <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 min-h-[40px] leading-snug">
              {name}
            </h3>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xl font-extrabold text-slate-900">₹{price.toLocaleString()}</span>
            
            {/* Quick add action button */}
            <button
              onClick={handleQuickAddClick}
              disabled={addingState === 'adding'}
              className={`p-2.5 rounded-xl transition-all shadow-md active:scale-95 flex items-center gap-1.5 text-xs font-semibold ${
                addingState === 'added'
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-slate-950 hover:bg-blue-600 text-white'
              }`}
              title="Quick Add"
            >
              {addingState === 'adding' ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>Adding...</span>
                </>
              ) : addingState === 'added' ? (
                <>
                  <Check size={14} className="text-white animate-bounce" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag size={14} />
                  <span>Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { fetchCart } = useCart();
  
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [isLoading, setIsLoading] = useState(true);

  // Sync state with URL params
  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || '');
    setSearch(searchParams.get('search') || '');
  }, [searchParams]);

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, [selectedCategory, search]);

  const fetchCategories = async () => {
    try {
      const response = await productAPI.getCategories();
      if (response.data.success) {
        setCategories(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const params = {
        limit: 40,
        offset: 0,
      };
      if (selectedCategory) params.category = selectedCategory;
      if (search) params.search = search;

      const response = await productAPI.getAll(params);
      if (response.data.success) {
        setProducts(response.data.data);
      }
    } catch (error) {
      toast.error('Error fetching products');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCategoryClick = (catId) => {
    const newParams = new URLSearchParams(searchParams);
    if (catId) {
      newParams.set('category', catId);
      setSelectedCategory(catId);
    } else {
      newParams.delete('category');
      setSelectedCategory('');
    }
    setSearchParams(newParams);
  };

  const handleSearchChange = (val) => {
    setSearch(val);
    const newParams = new URLSearchParams(searchParams);
    if (val) {
      newParams.set('search', val);
    } else {
      newParams.delete('search');
    }
    setSearchParams(newParams);
  };

  const handleQuickAdd = async (e, productId) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.error('Please sign in to add items to your cart.');
      navigate('/login');
      return false;
    }

    try {
      const response = await cartAPI.add({ product_id: productId, quantity: 1 });
      if (response.data.success) {
        toast.success('Product added to cart!');
        if (fetchCart) fetchCart();
        return true;
      }
      return false;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add item');
      return false;
    }
  };

  return (
    <div className="space-y-10 py-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
      
      {/* Title Header with Grid layout */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 pb-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Product Catalog</h1>
          <p className="text-sm text-slate-500">Explore premium, high-integrity collections optimized for comfort and speed.</p>
        </div>

        {/* Search Input Box with Icon */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search catalog..."
            className="input-premium pl-11 py-2.5 text-sm"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
          <Search className="absolute left-4 top-3 text-slate-400" size={16} />
        </div>
      </div>

      {/* Modern Pill-Shaped Categories list */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={() => handleCategoryClick('')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all select-none ${
              selectedCategory === ''
                ? 'bg-slate-900 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200/80 shadow-sm'
            }`}
          >
            All Products
          </button>
          
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id.toString())}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all select-none ${
                selectedCategory === cat.id.toString()
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200/80 shadow-sm'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid Section */}
      <AnimatePresence mode="popLayout">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="card-premium h-[380px] p-4 flex flex-col justify-between">
                <div className="w-full h-52 skeleton-pulse rounded-2xl"></div>
                <div className="space-y-3 pt-4">
                  <div className="h-6 w-3/4 skeleton-pulse rounded-lg"></div>
                  <div className="h-4 w-1/4 skeleton-pulse rounded-lg"></div>
                  <div className="h-10 w-full skeleton-pulse rounded-xl"></div>
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 bg-slate-50 border border-slate-100 rounded-3xl max-w-xl mx-auto space-y-4"
          >
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
              <PackageX size={28} />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-lg text-slate-800">No items matched your filter</h3>
              <p className="text-sm text-slate-400 max-w-xs mx-auto">Try refining your search text or select another department above.</p>
            </div>
            <button
              onClick={() => { setSearch(''); handleCategoryClick(''); }}
              className="btn-premium-secondary py-2 text-xs mx-auto"
            >
              Reset All Filters
            </button>
          </motion.div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {products.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onQuickAdd={handleQuickAdd}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
