import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { authAPI } from '../../services/api';
import { useAuth } from '../../hooks/useContext';
import { motion } from 'framer-motion';
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  ShoppingBag, 
  ShieldCheck, 
  Sparkles, 
  TrendingUp,
  LayoutDashboard
} from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await authAPI.login({ email, password });

      if (response.data.success) {
        const userData = response.data.user;
        login(userData, response.data.token, false);
        toast.success('Login successful!');
        navigate('/');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-6 px-4">
      <div className="max-w-4xl w-full bg-white rounded-3xl premium-shadow overflow-hidden grid grid-cols-1 md:grid-cols-2 min-h-[550px] border border-slate-100/80">
        
        {/* Left Side: Premium Brand Billboard */}
        <div className="relative bg-slate-900 text-white p-8 sm:p-12 hidden md:flex flex-col justify-between overflow-hidden">
          
          {/* Animated Glows */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-[20%] -right-[10%] w-72 h-72 rounded-full bg-blue-600/20 blur-[80px]"></div>
            <div className="absolute -bottom-[20%] -left-[10%] w-72 h-72 rounded-full bg-indigo-600/15 blur-[80px]"></div>
            
            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:16px_16px]"></div>
          </div>

          {/* Logo */}
          <Link to="/" className="relative z-10 flex items-center gap-2 font-bold text-lg tracking-tight select-none">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md">
              <ShoppingBag size={16} />
            </div>
            <span>LUXECART</span>
          </Link>

          {/* Core Content */}
          <div className="relative z-10 space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-blue-400 text-[10px] font-bold uppercase tracking-wider">
              <Sparkles size={10} />
              <span>Authentic Encryptions</span>
            </div>
            
            <h2 className="text-3xl font-black leading-tight tracking-tight">
              Welcome back to <br />
              <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">LUXECART</span>
            </h2>

            <p className="text-slate-400 text-xs leading-relaxed max-w-xs font-normal">
              Sign in to manage tracking details, explore luxury catalog collections, and retrieve saved checkout profiles.
            </p>
          </div>

          {/* Footnotes */}
          <div className="relative z-10 flex items-center gap-1.5 text-[10px] text-slate-500 font-semibold select-none">
            <ShieldCheck size={14} className="text-blue-500" />
            <span>Fully compliant with secure SSL benchmarks.</span>
          </div>

        </div>

        {/* Right Side: High-End Login Form */}
        <div className="p-8 sm:p-12 flex flex-col justify-center text-left">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Account Sign In</h3>
              <p className="text-xs text-slate-400">Provide credential details to proceed.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Email */}
              <div className="space-y-1">
                <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    className="input-premium pl-10 py-2.5 text-sm"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <Mail className="absolute left-3.5 top-3 text-slate-400" size={16} />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Password</label>
                  <a href="#" onClick={(e) => { e.preventDefault(); toast.info('Password reset is not enabled for mock database.'); }} className="text-[10px] text-blue-600 font-semibold hover:underline">Forgot?</a>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="input-premium pl-10 pr-10 py-2.5 text-sm"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <Lock className="absolute left-3.5 top-3 text-slate-400" size={16} />
                  
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>



              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-premium-primary py-3 flex items-center justify-center gap-2 font-bold text-sm h-12 mt-2"
              >
                <span>{isLoading ? 'Decrypting Credentials...' : 'Sign In'}</span>
              </button>

            </form>

            <p className="text-center text-xs text-slate-400 font-medium">
              Don't have a secure account?{' '}
              <Link to="/register" className="text-blue-600 hover:underline font-bold">
                Register here
              </Link>
            </p>
          </motion.div>

        </div>

      </div>
    </div>
  );
}

// Minimal check icon SVG
const CheckIcon = () => (
  <svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 4.5L3.5 7L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
