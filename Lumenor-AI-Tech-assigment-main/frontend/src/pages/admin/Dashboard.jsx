import React from 'react';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import { userAPI, productAPI, orderAPI } from '../../services/api';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Package, 
  Users, 
  CreditCard, 
  TrendingUp, 
  Plus, 
  Trash2, 
  Eye, 
  Search, 
  X,
  ChevronRight,
  ShieldCheck,
  RefreshCw,
  LogOut
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useContext';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Create Product form state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category_id: '1',
    image_url: ''
  });

  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    fetchDashboardStats();
    fetchCategories();
  }, []);

  useEffect(() => {
    if (activeTab === 'dashboard') fetchDashboardStats();
    if (activeTab === 'products') fetchProducts();
    if (activeTab === 'orders') fetchOrders();
    if (activeTab === 'users') fetchUsers();
  }, [activeTab]);

  const fetchDashboardStats = async () => {
    setIsLoading(true);
    try {
      const response = await userAPI.getDashboardStats();
      if (response.data.success) {
        setStats(response.data.stats);
      }
    } catch (error) {
      toast.error('Error fetching stats');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await productAPI.getCategories();
      if (response.data.success) {
        setCategories(response.data.data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const response = await productAPI.getAll({ limit: 100 });
      if (response.data.success) {
        setProducts(response.data.data);
      }
    } catch (error) {
      toast.error('Error fetching products');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchOrders = async () => {
    setIsLoading(true);
    try {
      const response = await orderAPI.getAllOrders({ limit: 100 });
      if (response.data.success) {
        setOrders(response.data.data);
      }
    } catch (error) {
      toast.error('Error fetching orders');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const response = await userAPI.getAll({ limit: 100 });
      if (response.data.success) {
        setUsers(response.data.data);
      }
    } catch (error) {
      toast.error('Error fetching users');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.delete(id);
        toast.success('Product deleted successfully');
        fetchProducts();
      } catch (error) {
        toast.error('Error deleting product');
      }
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await orderAPI.updateStatus(orderId, { status: newStatus });
      toast.success('Order status updated successfully');
      fetchOrders();
    } catch (error) {
      toast.error('Error updating order');
    }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    try {
      const response = await productAPI.create({
        name: newProduct.name,
        description: newProduct.description,
        price: parseFloat(newProduct.price),
        stock: parseInt(newProduct.stock),
        category_id: parseInt(newProduct.category_id),
        image_url: newProduct.image_url
      });

      if (response.data.success) {
        toast.success('Product added successfully!');
        setShowAddModal(false);
        setNewProduct({
          name: '',
          description: '',
          price: '',
          stock: '',
          category_id: '1',
          image_url: ''
        });
        fetchProducts();
      }
    } catch (error) {
      toast.error('Error creating product');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[85vh] bg-[#f8fafc] -mx-4 sm:-mx-8 lg:-mx-12 -my-8 overflow-hidden select-none text-left">
      
      {/* Premium Left Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 text-white flex flex-col justify-between border-r border-slate-800 p-6 flex-shrink-0">
        
        {/* Navigation Items */}
        <div className="space-y-8">
          <div className="flex items-center gap-2.5 font-bold text-lg select-none">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <ShieldCheck size={18} />
            </div>
            <span className="tracking-wider">LUXE<span className="text-blue-500">ADMIN</span></span>
          </div>

          <nav className="flex flex-col gap-2">
            {[
              { id: 'dashboard', label: 'Overview', icon: <LayoutDashboard size={18} /> },
              { id: 'products', label: 'Products Inventory', icon: <Package size={18} /> },
              { id: 'orders', label: 'Purchase Orders', icon: <ShoppingBag size={18} /> },
              { id: 'users', label: 'Customer Accounts', icon: <Users size={18} /> },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === item.id 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Support logout */}
        <div className="border-t border-slate-800 pt-6 mt-6">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all w-full"
          >
            <LogOut size={18} />
            <span>Sign Out Admin</span>
          </button>
        </div>

      </aside>

      {/* Main Workspace */}
      <main className="flex-grow p-6 sm:p-8 space-y-8 overflow-y-auto max-h-[85vh]">
        
        {/* Title Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-200/80">
          <div className="space-y-1">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight capitalize">
              {activeTab} Management
            </h1>
            <p className="text-xs text-slate-500">Perform quick database writes, status overrides, and check analytical charts.</p>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => {
                if (activeTab === 'dashboard') fetchDashboardStats();
                if (activeTab === 'products') fetchProducts();
                if (activeTab === 'orders') fetchOrders();
                if (activeTab === 'users') fetchUsers();
                toast.success('Stats synced live!');
              }}
              className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-blue-600 shadow-sm active:scale-95 transition-all"
              title="Sync Statistics"
            >
              <RefreshCw size={15} />
            </button>
            
            {activeTab === 'products' && (
              <button 
                onClick={() => setShowAddModal(true)}
                className="btn-premium-accent py-2 px-4 text-xs h-10 flex items-center gap-1.5"
              >
                <Plus size={15} />
                <span>Create Product</span>
              </button>
            )}
          </div>
        </div>

        {/* Content Panels */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            
            {/* Overview Tab Content */}
            {activeTab === 'dashboard' && stats && (
              <div className="space-y-8">
                
                {/* 4 Metric cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  
                  {/* Revenue Card */}
                  <div className="card-premium p-6 flex items-center gap-5 hover:border-slate-200 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                      <CreditCard size={22} />
                    </div>
                    <div className="text-left space-y-0.5">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Total Revenue</span>
                      <p className="text-2xl font-black text-slate-900">₹{stats.totalRevenue?.toLocaleString()}</p>
                    </div>
                  </div>

                  {/* Orders Card */}
                  <div className="card-premium p-6 flex items-center gap-5 hover:border-slate-200 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
                      <ShoppingBag size={22} />
                    </div>
                    <div className="text-left space-y-0.5">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Purchases</span>
                      <p className="text-2xl font-black text-slate-900">{stats.totalOrders}</p>
                    </div>
                  </div>

                  {/* Products Card */}
                  <div className="card-premium p-6 flex items-center gap-5 hover:border-slate-200 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center flex-shrink-0">
                      <Package size={22} />
                    </div>
                    <div className="text-left space-y-0.5">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Catalog Items</span>
                      <p className="text-2xl font-black text-slate-900">{stats.totalProducts}</p>
                    </div>
                  </div>

                  {/* Users Card */}
                  <div className="card-premium p-6 flex items-center gap-5 hover:border-slate-200 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center flex-shrink-0">
                      <Users size={22} />
                    </div>
                    <div className="text-left space-y-0.5">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Active Clients</span>
                      <p className="text-2xl font-black text-slate-900">{stats.totalUsers}</p>
                    </div>
                  </div>

                </div>

                {/* Interactive pure CSS revenue chart */}
                <div className="card-premium p-6 sm:p-8 space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                    <div className="space-y-0.5">
                      <h3 className="font-bold text-slate-900 text-sm">Monthly Revenue Outflow</h3>
                      <p className="text-[10px] text-slate-400">Aggregated cash clearance trends.</p>
                    </div>
                    
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 border border-blue-100 rounded px-2 py-1">
                      +14% vs Last Month
                    </span>
                  </div>

                  {/* Visual CSS-based Bar Graph with dynamic tooltips */}
                  <div className="h-64 flex items-end justify-between gap-3 pt-6 border-b border-slate-200 px-4">
                    {[
                      { month: 'Jan', val: 30, amount: '₹1,20,000' },
                      { month: 'Feb', val: 45, amount: '₹1,80,000' },
                      { month: 'Mar', val: 35, amount: '₹1,40,000' },
                      { month: 'Apr', val: 65, amount: '₹2,60,000' },
                      { month: 'May', val: 85, amount: stats.totalRevenue ? `₹${stats.totalRevenue.toLocaleString()}` : '₹3,40,000' },
                    ].map((item, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer h-full justify-end relative">
                        {/* Tooltip */}
                        <div className="absolute -top-8 bg-slate-950 text-white text-[9px] font-bold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 whitespace-nowrap shadow-md">
                          {item.amount}
                        </div>
                        {/* Bar styled div */}
                        <div 
                          className={`w-full rounded-t-lg transition-all duration-500 ${
                            idx === 4 ? 'bg-blue-600 group-hover:bg-blue-700 shadow-md shadow-blue-600/10' : 'bg-slate-200 group-hover:bg-slate-300'
                          }`}
                          style={{ height: `${item.val}%` }}
                        ></div>
                        <span className="text-[10px] font-extrabold text-slate-400 select-none">{item.month}</span>
                      </div>
                    ))}
                  </div>

                </div>

              </div>
            )}

            {/* Products Tab Content */}
            {activeTab === 'products' && (
              <div className="card-premium overflow-x-auto border border-slate-100 bg-white shadow-sm rounded-2xl">
                <table className="w-full text-sm border-collapse text-left">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-[10px] font-extrabold uppercase tracking-widest select-none">
                      <th className="py-4 px-6">Product Details</th>
                      <th className="py-4 px-6">Pricing</th>
                      <th className="py-4 px-6">Inventory Stock</th>
                      <th className="py-4 px-6">Action Trigger</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-b border-slate-50 last:border-b-0 hover:bg-slate-50/50 transition-colors">
                        
                        {/* Name and Image */}
                        <td className="py-4 px-6 flex items-center gap-3.5">
                          <div className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center p-1.5 flex-shrink-0 select-none">
                            {product.image_url ? (
                              <img
                                src={product.image_url}
                                alt={product.name}
                                className="max-h-full max-w-full object-contain"
                              />
                            ) : (
                              <div className="text-[8px] text-slate-400">None</div>
                            )}
                          </div>
                          
                          <div className="text-left space-y-0.5">
                            <h4 className="font-extrabold text-slate-900 leading-snug line-clamp-1">{product.name}</h4>
                            <p className="text-[10px] text-slate-400">ID reference: #{product.id}</p>
                          </div>
                        </td>

                        {/* Price */}
                        <td className="py-4 px-6 font-extrabold text-slate-900 text-sm">
                          ₹{product.price.toLocaleString()}
                        </td>

                        {/* Stock */}
                        <td className="py-4 px-6">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider select-none ${
                            product.stock === 0 
                              ? 'bg-red-50 text-red-600' 
                              : product.stock < 10 
                              ? 'bg-yellow-50 text-yellow-600' 
                              : 'bg-green-50 text-green-600'
                          }`}>
                            {product.stock === 0 ? 'Out of stock' : `${product.stock} left`}
                          </span>
                        </td>

                        {/* Delete button */}
                        <td className="py-4 px-6">
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-2 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                            title="Remove Product"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Orders Tab Content */}
            {activeTab === 'orders' && (
              <div className="card-premium overflow-x-auto border border-slate-100 bg-white shadow-sm rounded-2xl">
                <table className="w-full text-sm border-collapse text-left">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-[10px] font-extrabold uppercase tracking-widest select-none">
                      <th className="py-4 px-6">Order ID</th>
                      <th className="py-4 px-6">Recipient Details</th>
                      <th className="py-4 px-6">Receipt Billing</th>
                      <th className="py-4 px-6">Lifecycle Status</th>
                      <th className="py-4 px-6">Placed Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b border-slate-50 last:border-b-0 hover:bg-slate-50/50 transition-colors">
                        
                        {/* Order ID */}
                        <td className="py-4 px-6 font-extrabold text-slate-800 text-sm">
                          #{order.id}
                        </td>

                        {/* Customer recipient details */}
                        <td className="py-4 px-6 text-left">
                          <h4 className="font-extrabold text-slate-900 leading-snug">{order.name}</h4>
                          <p className="text-[10px] text-slate-400">{order.email}</p>
                        </td>

                        {/* Total Amount */}
                        <td className="py-4 px-6 font-black text-slate-900 text-sm">
                          ₹{order.total_amount.toLocaleString()}
                        </td>

                        {/* Status override select badge */}
                        <td className="py-4 px-6">
                          <select
                            value={order.status}
                            onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                            className="bg-slate-50 hover:bg-slate-100 border border-slate-200/80 rounded-xl px-2.5 py-1 text-xs font-bold text-slate-700 focus:outline-none focus:ring-1 focus:ring-slate-400"
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>

                        {/* Placed Date */}
                        <td className="py-4 px-6 text-xs text-slate-500 font-semibold">
                          {new Date(order.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Users Tab Content */}
            {activeTab === 'users' && (
              <div className="card-premium overflow-x-auto border border-slate-100 bg-white shadow-sm rounded-2xl">
                <table className="w-full text-sm border-collapse text-left">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-[10px] font-extrabold uppercase tracking-widest select-none">
                      <th className="py-4 px-6">Client ID</th>
                      <th className="py-4 px-6">Customer Details</th>
                      <th className="py-4 px-6">Contact Number</th>
                      <th className="py-4 px-6">Joined Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b border-slate-50 last:border-b-0 hover:bg-slate-50/50 transition-colors">
                        
                        {/* User ID */}
                        <td className="py-4 px-6 font-extrabold text-slate-800 text-sm">
                          #{user.id}
                        </td>

                        {/* Name and Email */}
                        <td className="py-4 px-6 text-left">
                          <h4 className="font-extrabold text-slate-900 leading-snug">{user.name}</h4>
                          <p className="text-[10px] text-slate-400">{user.email}</p>
                        </td>

                        {/* Phone */}
                        <td className="py-4 px-6 text-xs text-slate-600 font-semibold">
                          {user.phone || '-'}
                        </td>

                        {/* Joined Date */}
                        <td className="py-4 px-6 text-xs text-slate-500 font-semibold">
                          {new Date(user.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </motion.div>
        </AnimatePresence>

      </main>

      {/* Stunning Create Product Sliding Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white rounded-3xl premium-shadow max-w-lg w-full overflow-hidden border border-slate-100"
          >
            
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-950">Add Catalog Product</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50"
              >
                <X size={16} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleCreateProduct} className="p-6 space-y-4 text-left">
              
              {/* Product Name */}
              <div className="space-y-1">
                <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Product Name</label>
                <input
                  type="text"
                  placeholder="e.g. Ultra Wireless Headphones"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  className="input-premium py-2 text-xs"
                  required
                />
              </div>

              {/* Price & Stock */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Price (INR)</label>
                  <input
                    type="number"
                    placeholder="9999"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    className="input-premium py-2 text-xs"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Inventory Stock</label>
                  <input
                    type="number"
                    placeholder="25"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                    className="input-premium py-2 text-xs"
                    required
                  />
                </div>
              </div>

              {/* Category selector */}
              <div className="space-y-1">
                <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Department Category</label>
                <select
                  value={newProduct.category_id}
                  onChange={(e) => setNewProduct({ ...newProduct, category_id: e.target.value })}
                  className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 w-full focus:outline-none focus:ring-1 focus:ring-slate-400"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              {/* Image URL */}
              <div className="space-y-1">
                <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Image Content URL</label>
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/photo-..."
                  value={newProduct.image_url}
                  onChange={(e) => setNewProduct({ ...newProduct, image_url: e.target.value })}
                  className="input-premium py-2 text-xs"
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Detailed Specifications</label>
                <textarea
                  placeholder="Provide luxury product descriptions..."
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  className="input-premium h-20 py-2 text-xs resize-none"
                  required
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="w-1/2 btn-premium-secondary py-2.5 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 btn-premium-primary py-2.5 text-xs"
                >
                  Save Product
                </button>
              </div>

            </form>

          </motion.div>
        </div>
      )}

    </div>
  );
}
