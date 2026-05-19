import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { authAPI } from '../../services/api';
import { motion } from 'framer-motion';
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  User, 
  Phone, 
  ShoppingBag, 
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setIsLoading(true);

    try {
      const response = await authAPI.register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
      });

      if (response.data.success) {
        toast.success('Registration successful! Please sign in.');
        navigate('/login');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-8 px-4">
      <div className="max-w-4xl w-full bg-white rounded-3xl premium-shadow overflow-hidden grid grid-cols-1 md:grid-cols-2 min-h-[600px] border border-slate-100/80">
        
        {/* Left Side: Premium Billboard */}
        <div className="relative bg-slate-900 text-white p-8 sm:p-12 hidden md:flex flex-col justify-between overflow-hidden">
          
          {/* Animated Ambient background */}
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

          {/* Content */}
          <div className="relative z-10 space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-blue-400 text-[10px] font-bold uppercase tracking-wider">
              <Sparkles size={10} />
              <span>Create Free Account</span>
            </div>
            
            <h2 className="text-3xl font-black leading-tight tracking-tight">
              Begin your luxury <br />
              <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">Shopping Quest</span>
            </h2>

            <p className="text-slate-400 text-xs leading-relaxed max-w-xs font-normal">
              Register a secure profile to track orders, save transaction addresses, and toggle custom catalog choices.
            </p>
          </div>

          {/* Compliance */}
          <div className="relative z-10 flex items-center gap-1.5 text-[10px] text-slate-500 font-semibold select-none">
            <ShieldCheck size={14} className="text-blue-500" />
            <span>Fully compliant with secure SSL benchmarks.</span>
          </div>

        </div>

        {/* Right Side: Register Form */}
        <div className="p-8 sm:p-12 flex flex-col justify-center text-left">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Secure Registration</h3>
              <p className="text-xs text-slate-400">Fill in the fields below to register.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              
              {/* Name */}
              <div className="space-y-1">
                <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Full Name</label>
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    className="input-premium pl-10 py-2.5 text-sm"
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <User className="absolute left-3.5 top-3 text-slate-400" size={16} />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    className="input-premium pl-10 py-2.5 text-sm"
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <Mail className="absolute left-3.5 top-3 text-slate-400" size={16} />
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-1">
                <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Phone Number</label>
                <div className="relative">
                  <input
                    type="tel"
                    name="phone"
                    className="input-premium pl-10 py-2.5 text-sm"
                    placeholder="9876543210"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                  <Phone className="absolute left-3.5 top-3 text-slate-400" size={16} />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1">
                <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    className="input-premium pl-10 pr-10 py-2.5 text-sm"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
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

              {/* Confirm Password */}
              <div className="space-y-1">
                <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    className="input-premium pl-10 pr-10 py-2.5 text-sm"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                  <Lock className="absolute left-3.5 top-3 text-slate-400" size={16} />
                  
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-premium-primary py-3 flex items-center justify-center gap-2 font-bold text-sm h-12 mt-4"
              >
                <span>{isLoading ? 'Creating secure records...' : 'Register'}</span>
              </button>

            </form>

            <p className="text-center text-xs text-slate-400 font-medium">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-600 hover:underline font-bold">
                Sign In here
              </Link>
            </p>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
