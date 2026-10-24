import React, { useState } from 'react';
import { 
  X, 
  Lock, 
  Mail, 
  User, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  ArrowLeft,
  Phone,
  AlertCircle
} from 'lucide-react';
import mascotBg from '../assets/mascot bg.png';
import { apiClient } from '../api/apiClient';

export default function AuthModal({ isOpen, onClose, onAuthSuccess, showToast, authNotice = '' }) {
  const [mode, setMode] = useState('signin'); // 'signin' or 'signup'
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      if (mode === 'signin') {
        const res = await apiClient.login({
          email: formData.email,
          password: formData.password
        });
        if (res.success && res.data) {
          localStorage.setItem('brandadda_token', res.data.token);
          localStorage.setItem('brandadda_user', JSON.stringify(res.data.user));
          if (res.data.user.role === 'admin') {
            showToast?.(`Authorized as Master Admin! Welcome back ✨`);
          } else {
            showToast?.(`Welcome back, ${res.data.user.name}! 🚀`);
          }
          onAuthSuccess?.(res.data.user, res.data.token);
          onClose();
        } else {
          setErrorMessage(res.message || 'Invalid email or password');
        }
      } else {
        // Sign Up
        if (!formData.name || !formData.email || !formData.password) {
          setErrorMessage('Please fill in all required fields');
          setLoading(false);
          return;
        }
        const res = await apiClient.register({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone
        });
        if (res.success && res.data) {
          localStorage.setItem('brandadda_token', res.data.token);
          localStorage.setItem('brandadda_user', JSON.stringify(res.data.user));
          showToast?.(`Account created successfully! Welcome ${res.data.user.name} ✨`);
          onAuthSuccess?.(res.data.user, res.data.token);
          onClose();
        } else {
          setErrorMessage(res.message || 'Registration failed');
        }
      }
    } catch (err) {
      setErrorMessage(err.message || 'Connection error. Ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-fadeIn">
      
      {/* Background ambient bokeh glow */}
      <div className="absolute w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none -top-20 -left-20" />
      <div className="absolute w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl pointer-events-none -bottom-20 -right-20" />

      {/* Main Auth Modal Window */}
      <div className="relative w-full max-w-md bg-[#0A0B10]/95 border border-white/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col z-10 apple-curved-canvas animate-fadeInScale">
        
        {/* Mascot bokeh background banner with Back Button */}
        <div className="relative h-28 w-full overflow-hidden bg-gradient-to-b from-purple-950/40 to-[#0A0B10]">
          <img 
            src={mascotBg} 
            alt="Mascot Atmosphere" 
            className="w-full h-full object-cover object-center opacity-30 filter blur-xs scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0B10]/80 to-[#0A0B10]" />

          {/* Top Left: BACK BUTTON */}
          <button 
            onClick={onClose}
            className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold transition-all hover:scale-105 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#C084FC]" />
            <span>Back</span>
          </button>

          {/* Top Right: Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header Brand Title */}
          <div className="absolute bottom-2 left-6 flex items-center gap-2">
            <div className="flex items-center">
              <span className="font-display text-lg font-black tracking-tight text-white">BRAND</span>
              <span className="font-display text-lg font-black tracking-tight text-[#C084FC] ml-1">ADDA</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4] ml-0.5 inline-block" />
            </div>
            <span className="text-[10px] font-bold text-gray-400 bg-white/10 px-2 py-0.5 rounded-full border border-white/10">
              JWT Secure Portal
            </span>
          </div>
        </div>

        {/* Inner Content */}
        <div className="p-6 sm:p-7 space-y-4">

          {/* Explicit Notice when user tried Cart/Wishlist without login */}
          {authNotice && (
            <div className="p-3.5 rounded-2xl bg-amber-500/15 border border-amber-500/35 text-amber-200 text-xs flex items-start gap-2.5 animate-fadeIn">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="font-black text-amber-300 block">Sign In Required</span>
                <p className="leading-snug text-amber-200/90">{authNotice}</p>
              </div>
            </div>
          )}
          
          {/* Mode Tabs with Smooth Transition */}
          <div className="grid grid-cols-2 p-1 bg-white/[0.06] rounded-xl border border-white/10">
            <button
              type="button"
              onClick={() => { setMode('signin'); setErrorMessage(''); }}
              className={`py-2 text-xs font-black rounded-lg transition-all duration-200 ${
                mode === 'signin' 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setMode('signup'); setErrorMessage(''); }}
              className={`py-2 text-xs font-black rounded-lg transition-all duration-200 ${
                mode === 'signup' 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Error message banner */}
          {errorMessage && (
            <div className="p-3 bg-red-950/50 border border-red-500/40 rounded-xl text-xs text-red-200 flex items-center gap-2 animate-shake">
              <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5 animate-crossFade">
            
            {mode === 'signup' && (
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Rohan Sharma"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="name@domain.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
            </div>

            {mode === 'signup' && (
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                  Phone Number (Optional)
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  required
                  placeholder="Minimum 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-10 pr-10 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 mt-3 rounded-xl bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 hover:opacity-95 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-purple-900/40 transition-all hover:scale-102 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>{mode === 'signin' ? 'Sign In to Brand Adda' : 'Create Free Account'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>

          {/* Security badge footer */}
          <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-500 font-medium pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>256-bit JWT Encryption • Direct Email Authorization</span>
          </div>

        </div>

      </div>
    </div>
  );
}
