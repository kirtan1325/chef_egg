import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, Phone } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const { user, login, register } = useAuth();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  // Toggle form
  const [isLogin, setIsLogin] = useState(true);

  // Form inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('customer'); // customer, admin
  
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // If already logged in, redirect
  useEffect(() => {
    if (user) {
      navigate(redirect);
    }
  }, [user, navigate, redirect]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    if (isLogin) {
      const res = await login(email, password);
      if (!res.success) {
        setError(res.message);
      }
    } else {
      const res = await register(name, email, password, phone, role);
      if (!res.success) {
        setError(res.message);
      }
    }
    setSubmitting(false);
  };


  return (
    <div className="bg-dark-obsidian min-h-screen py-16 flex items-center justify-center px-4">
      <div className="glass-panel max-w-md w-full rounded-3xl p-6 sm:p-8 border border-yellow-500/10 shadow-2xl space-y-6">
        
        {/* Toggle tabs */}
        <div className="flex border-b border-white/5 pb-2 text-center text-sm">
          <button
            onClick={() => {
              setIsLogin(true);
              setError('');
            }}
            className={`flex-1 pb-3 font-extrabold uppercase tracking-wide focus:outline-none ${
              isLogin ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-500'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => {
              setIsLogin(false);
              setError('');
            }}
            className={`flex-1 pb-3 font-extrabold uppercase tracking-wide focus:outline-none ${
              !isLogin ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-500'
            }`}
          >
            Register
          </button>
        </div>

        {/* Title */}
        <div className="text-center">
          <h2 className="text-xl font-extrabold text-white font-display">
            {isLogin ? 'Welcome back to Chef Egg' : 'Create Customer Profile'}
          </h2>
          <p className="text-gray-500 text-xs mt-1">
            {isLogin ? 'Enter credentials or use fast credentials' : 'Register to earn reward points'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Name (Register Only) */}
          {!isLogin && (
            <div className="space-y-1.5">
              <label className="text-xs text-gray-400 font-semibold block">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="Enter full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs text-gray-400 font-semibold block">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" />
              <input
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3.5 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Phone (Register Only) */}
          {!isLogin && (
            <div className="space-y-1.5">
              <label className="text-xs text-gray-400 font-semibold block">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                <input
                  type="tel"
                  placeholder="Mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-xs text-gray-400 font-semibold block">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3.5 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Role Selection (Register Only) */}
          {!isLogin && (
            <div className="space-y-1.5">
              <label className="text-xs text-gray-400 font-semibold block">Account Role</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setRole('customer')}
                  className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold border transition-all ${
                    role === 'customer'
                      ? 'bg-yellow-400 text-black border-yellow-400'
                      : 'bg-white/5 text-gray-400 border-white/10'
                  }`}
                >
                  Customer
                </button>
                <button
                  type="button"
                  onClick={() => setRole('admin')}
                  className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold border transition-all ${
                    role === 'admin'
                      ? 'bg-red-500/20 text-red-400 border-red-500/30'
                      : 'bg-white/5 text-gray-400 border-white/10'
                  }`}
                >
                  Administrator
                </button>
              </div>
            </div>
          )}

          {error && (
            <p className="text-red-400 text-xs font-bold text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-700 disabled:text-gray-500 text-black font-extrabold text-xs py-3.5 rounded-xl transition-all hover:scale-102 mt-2"
          >
            {submitting ? 'Authenticating...' : isLogin ? 'Sign In' : 'Register Profile'}
          </button>

        </form>


      </div>
    </div>
  );
};

export default Login;
