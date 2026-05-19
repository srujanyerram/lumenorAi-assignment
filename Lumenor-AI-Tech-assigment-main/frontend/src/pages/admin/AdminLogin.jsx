import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { authAPI } from '../../services/api';
import { useAuth } from '../../hooks/useContext';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ArrowLeft,
  Sparkles,
  Database
} from 'lucide-react';

export default function AdminLogin() {
  const [email, setEmail] = useState('admin@ecommerce.com');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Always uses adminLogin endpoint
      const response = await authAPI.adminLogin({ email, password });

      if (response.data.success) {
        login(response.data.admin, response.data.token, true);
        toast.success('Admin authorized successfully!');
        navigate('/admin/dashboard');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Admin authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrefill = () => {
    setEmail('admin@ecommerce.com');
    setPassword('admin123');
    toast.success('Default admin credentials populated!');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-6 px-4">
      <div className="max-w-md w-full bg-slate-900 text-white rounded-3xl premium-shadow border border-slate-800 overflow-hidden relative p-8 sm:p-10">
        
        {/* Glow ambient background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -right-[15%] w-64 h-64 rounded-full bg-amber-500/10 blur-[80px]"></div>
          <div className="absolute -bottom-[20%] -left-[15%] w-64 h-64 rounded-full bg-blue-500/10 blur-[80px]"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-6 relative z-10 text-left"
        >
          {/* Back Link */}
          <Link 
            to="/" 
            className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={12} />
            <span>Store Front</span>
          </Link>

          {/* Branded Shield Header */}
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center shadow-lg shadow-amber-500/5">
              <ShieldAlert size={24} className="animate-pulse" />
            </div>
            
            <div className="space-y-1">
              <h2 className="text-2xl font-black tracking-tight">Admin Portal</h2>
              <p className="text-xs text-slate-400">Strictly authorized administrative clearance only.</p>
            </div>
          </div>

          {/* Credentials box */}
          <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-2xl space-y-2">
            <div className="flex items-center gap-1.5 text-amber-400 font-bold text-[10px] uppercase tracking-wider">
              <Sparkles size={10} />
              <span>Pre-Configured System Key</span>
            </div>
            
            <div className="text-xs font-semibold text-slate-300 space-y-1 select-all">
              <p className="flex justify-between">
                <span className="text-slate-500">Email:</span>
                <span>admin@ecommerce.com</span>
              </p>
              <p className="flex justify-between">
                <span className="text-slate-500">Password:</span>
                <span>admin123</span>
              </p>
            </div>

            <button
              type="button"
              onClick={handlePrefill}
              className="w-full text-center text-[10px] font-bold text-amber-500 hover:text-amber-400 transition-colors pt-1"
            >
              Reset to Default Key
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleAdminSubmit} className="space-y-4">
            
            {/* Email */}
            <div className="space-y-1">
              <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">System Email</label>
              <div className="relative">
                <input
                  type="email"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 focus:border-amber-500/50 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-amber-500/50 text-white placeholder-slate-600 transition-all font-semibold"
                  placeholder="admin@ecommerce.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <Mail className="absolute left-3.5 top-3 text-slate-500" size={16} />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Security Code</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="w-full pl-10 pr-10 py-2.5 bg-slate-950 border border-slate-800 focus:border-amber-500/50 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-amber-500/50 text-white placeholder-slate-600 transition-all font-semibold"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <Lock className="absolute left-3.5 top-3 text-slate-500" size={16} />
                
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl flex items-center justify-center gap-2 font-bold text-sm h-12 shadow-lg shadow-amber-500/10 active:scale-95 transition-all mt-6"
            >
              <span>{isLoading ? 'Decrypting Key...' : 'Authorize Login'}</span>
            </button>

          </form>

          {/* Audit Notice */}
          <div className="flex items-center gap-1.5 justify-center text-[9px] text-slate-500 font-semibold select-none border-t border-slate-800/80 pt-4">
            <Database size={11} className="text-slate-600" />
            <span>Connection secured. All system writes are fully audited.</span>
          </div>

        </motion.div>

      </div>
    </div>
  );
}
