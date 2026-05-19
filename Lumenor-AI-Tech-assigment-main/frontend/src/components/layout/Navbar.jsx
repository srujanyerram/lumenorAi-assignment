import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useContext';
import { useCart } from '../../hooks/useContext';
import { 
  ShoppingBag, 
  User, 
  LogOut, 
  LayoutDashboard, 
  Search, 
  Menu, 
  X,
  ClipboardList
} from 'lucide-react';
import { useState } from 'react';

export const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2.5 font-bold text-xl text-slate-900 tracking-tight group">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/10 group-hover:bg-blue-700 transition-colors">
                <ShoppingBag size={18} />
              </div>
              <span className="font-semibold text-lg tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                LUXE<span className="font-extrabold text-blue-600">CART</span>
              </span>
            </Link>

            {/* Desktop Center Navigation links */}
            {!isAdmin && (
              <div className="hidden md:flex items-center gap-6">
                <Link 
                  to="/products" 
                  className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                    location.pathname === '/products' ? 'text-blue-600' : 'text-slate-600'
                  }`}
                >
                  Catalog
                </Link>
                <Link 
                  to="/offers" 
                  className={`text-sm font-medium transition-colors hover:text-blue-600 flex items-center gap-1.5 ${
                    location.pathname === '/offers' ? 'text-blue-600' : 'text-slate-600'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
                  <span>Offers</span>
                </Link>
              </div>
            )}
          </div>

          {/* Search Bar - Desktop */}
          {!isAdmin && (
            <div className="hidden md:block flex-1 max-w-md mx-8">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="Search products, brands, categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-slate-50/50 hover:bg-slate-50 transition-all placeholder:text-slate-400"
                />
                <Search className="absolute left-3.5 top-2.5 text-slate-400" size={16} />
              </form>
            </div>
          )}

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Cart Icon */}
            {!isAdmin && (
              <Link 
                to="/cart" 
                className="relative p-2 text-slate-600 hover:text-blue-600 rounded-xl hover:bg-slate-50 transition-all"
              >
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center ring-2 ring-white animate-pulse">
                    {itemCount}
                  </span>
                )}
              </Link>
            )}

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                {/* Orders Button */}
                {!isAdmin && (
                  <Link 
                    to="/my-orders" 
                    className="p-2 text-slate-600 hover:text-blue-600 rounded-xl hover:bg-slate-50 transition-all flex items-center gap-1.5 text-sm font-medium"
                  >
                    <ClipboardList size={18} />
                    <span>Orders</span>
                  </Link>
                )}

                {/* Admin dashboard if applicable */}
                {isAdmin && (
                  <Link 
                    to="/admin/dashboard" 
                    className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-all flex items-center gap-1.5 text-sm font-semibold"
                  >
                    <LayoutDashboard size={18} />
                    <span>Admin</span>
                  </Link>
                )}

                {/* Profile Widget */}
                <div className="h-6 w-[1px] bg-slate-200 mx-1"></div>
                <div className="flex items-center gap-3 pl-1">
                  <div className="flex flex-col text-right">
                    <span className="text-xs font-semibold text-slate-800">{user?.name}</span>
                    <span className="text-[10px] text-slate-400 capitalize">{isAdmin ? 'Admin' : 'Customer'}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-slate-400 hover:text-red-500 rounded-xl hover:bg-red-50 transition-all"
                    title="Logout"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-center">
                  <Link 
                    to="/admin/login" 
                    className="px-3.5 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm hover:shadow active:scale-95"
                    title="Admin Account: admin@ecommerce.com / admin123"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
                    <span>Admin Portal</span>
                  </Link>
                  <span className="text-[8px] text-amber-600/70 font-bold tracking-wider select-all mt-0.5">
                    admin@ecommerce.com / admin123
                  </span>
                </div>

                <div className="h-6 w-[1px] bg-slate-200 mx-1"></div>

                <Link to="/login" className="btn-premium-secondary py-2 text-sm">
                  Sign In
                </Link>
                <Link to="/register" className="btn-premium-primary py-2 text-sm">
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-3">
            {!isAdmin && (
              <Link to="/cart" className="relative p-2 text-slate-600 hover:text-blue-600 rounded-xl hover:bg-slate-50 transition-all">
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center ring-2 ring-white">
                    {itemCount}
                  </span>
                )}
              </Link>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-blue-600 rounded-xl hover:bg-slate-50 transition-all"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 px-4 py-3 space-y-3">
          {!isAdmin && (
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                type="text"
                placeholder="Search catalog..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-slate-50/50"
              />
              <Search className="absolute left-3.5 top-2.5 text-slate-400" size={16} />
            </form>
          )}

          <div className="flex flex-col gap-2 pt-2">
            {!isAdmin && (
              <>
                <Link 
                  to="/products" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Catalog
                </Link>
                <Link 
                  to="/offers" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
                  <span>Offers & Deals</span>
                </Link>
              </>
            )}

            {isAuthenticated ? (
              <>
                {!isAdmin && (
                  <Link 
                    to="/my-orders" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <ClipboardList size={16} />
                    <span>My Orders</span>
                  </Link>
                )}

                {isAdmin && (
                  <Link 
                    to="/admin/dashboard" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-xl text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 flex items-center gap-2"
                  >
                    <LayoutDashboard size={16} />
                    <span>Admin Dashboard</span>
                  </Link>
                )}

                <div className="h-[1px] bg-slate-100 my-1"></div>
                
                <div className="flex items-center justify-between px-3 py-2">
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-slate-800">{user?.name}</span>
                    <span className="text-[10px] text-slate-400 capitalize">{user?.email}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="btn-premium bg-red-50 hover:bg-red-100 text-red-600 py-1.5 px-3 rounded-lg text-xs font-semibold"
                  >
                    Sign Out
                  </button>
                </div>
              </>
            ) : (
              <div className="flex flex-col gap-3 pt-2">
                <div className="grid grid-cols-2 gap-2">
                  <Link 
                    to="/login" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn-premium-secondary py-2 text-center text-sm"
                  >
                    Sign In
                  </Link>
                  <Link 
                    to="/register" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn-premium-primary py-2 text-center text-sm"
                  >
                    Register
                  </Link>
                </div>

                <div className="flex flex-col items-center pt-2.5 border-t border-slate-100">
                  <Link 
                    to="/admin/login" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
                    <span>Admin Portal Login</span>
                  </Link>
                  <span className="text-[9px] text-amber-600/70 font-bold tracking-wider select-all mt-1">
                    admin@ecommerce.com / admin123
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
