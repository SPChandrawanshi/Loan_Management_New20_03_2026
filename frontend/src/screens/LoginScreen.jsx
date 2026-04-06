import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { ShieldCheck, Users, UserPlus, User, Eye, EyeOff, ChevronRight } from 'lucide-react';
import logo from '../assets/finance_logo.webp';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { DEMO_PASSWORD, demoPasswordForRole, QUICK_ACCESS_BY_ROLE } from '../config/demoCredentials';

const ROLES = [
  { label: 'Admin', role: 'admin', icon: ShieldCheck, color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/20', activeBg: 'bg-rose-500' },
  { label: 'Staff', role: 'staff', icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', activeBg: 'bg-blue-500' },
  { label: 'Agent', role: 'agent', icon: UserPlus, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', activeBg: 'bg-emerald-500' },
  { label: 'Borrower', role: 'borrower', icon: User, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', activeBg: 'bg-amber-500' },
];

function redirectByRole(role) {
  const r = role?.toLowerCase();
  if (r === 'admin' || r === 'staff' || r === 'agent' || r === 'borrower') {
    return `/${r}/dashboard`;
  }
  return '/login';
}

export default function LoginScreen() {
  const navigate = useNavigate();
  const { user, loading: authLoading, login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeRole, setActiveRole] = useState(null);
  const [fetchingRole, setFetchingRole] = useState(null);

  // If already authenticated, redirect to dashboard
  if (!authLoading && user) {
    return <Navigate to={redirectByRole(user.role)} replace />;
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) { setError('Please enter email and password.'); return; }
    setError('');
    setLoading(true);
    try {
      const result = await login(email, password);
      if (result.success) {
        navigate(redirectByRole(result.role), { replace: true });
      } else {
        setError(result.message || 'Login failed.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAccess = async (role) => {
    setError('');
    const preset = QUICK_ACCESS_BY_ROLE[role];
    if (preset) {
      setEmail(preset.email);
      setPassword(demoPasswordForRole(role));
      setActiveRole(role);
    }
    setFetchingRole(role);
    try {
      const res = await api.get(`/auth/demo-credentials/${role}`);
      if (res.data?.success && res.data.email) {
        setEmail(res.data.email);
        setPassword(demoPasswordForRole(role));
        setActiveRole(role);
      }
    } catch {
      // Credentials already set from QUICK_ACCESS_BY_ROLE — no error toast if API/DB hiccups
    } finally {
      setFetchingRole(null);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#0d1117] flex items-center justify-center p-3">
      <div className="w-full max-w-[420px] bg-[#161b22] border border-[#30363d] rounded-2xl shadow-2xl">

        {/* Logo */}
        <div className="pt-6 pb-4 text-center">
          <div className="w-12 h-12 mx-auto rounded-xl bg-blue-600/10 border border-blue-600/20 flex items-center justify-center mb-3">
            <img src={logo} alt="" className="w-full h-full object-contain p-1.5" />
          </div>
          <h1 className="text-base font-bold text-white tracking-tight uppercase">
            GLOBAL<span className="text-blue-500"> LOAN</span>
          </h1>
          <p className="text-[9px] text-blue-400/60 font-bold uppercase tracking-[0.2em] mt-1">
            Loan Management System
          </p>
        </div>

        <div className="px-6 pb-6">
          {/* Quick Access */}
          <p className="text-[9px] text-slate-500 font-bold uppercase tracking-[0.15em] text-center mb-3">
            Quick Access
          </p>

          <div className="grid grid-cols-4 gap-2 mb-5">
            {ROLES.map((r) => {
              const Icon = r.icon;
              const isFetching = fetchingRole === r.role;
              const isActive = activeRole === r.role;
              return (
                <button
                  key={r.role}
                  type="button"
                  disabled={!!fetchingRole}
                  onClick={() => handleQuickAccess(r.role)}
                  className={`no-hover-border flex flex-col items-center gap-1.5 py-3.5 rounded-xl border transition-all active:scale-95 disabled:opacity-50
                    ${isActive ? `${r.activeBg} border-transparent text-white shadow-md` : `${r.bg} ${r.border} hover:border-white/20`}`}
                >
                  {isFetching
                    ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    : <Icon size={20} className={isActive ? 'text-white' : r.color} />}
                  <span className={`text-[9px] font-bold uppercase tracking-wide ${isActive ? 'text-white' : 'text-slate-400'}`}>
                    {r.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-[#30363d]" />
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-[0.15em]">Or Sign In</span>
            <div className="flex-1 h-px bg-[#30363d]" />
          </div>

          {error && (
            <div className="p-2.5 mb-4 bg-rose-500/10 border border-rose-500/20 rounded-lg text-center">
              <p className="text-[10px] font-bold text-rose-400 uppercase tracking-wide leading-tight">{error}</p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Email</label>
              <input
                type="email"
                placeholder="Tap Admin / Staff / Agent / Borrower above"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="no-hover-border w-full px-4 py-3 bg-[#0d1117] border border-[#30363d] rounded-xl text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="no-hover-border w-full px-4 py-3 pr-11 bg-[#0d1117] border border-[#30363d] rounded-xl text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="no-hover-border absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors border-none shadow-none bg-transparent p-0"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={loading}
              className="no-hover-border w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold text-xs uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <ChevronRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Register Link */}
          <p className="text-center mt-5 text-[10px] text-slate-500 font-bold uppercase tracking-wider">
            No Account?{' '}
            <span
              onClick={() => navigate('/register')}
              className="text-blue-400 hover:text-blue-300 cursor-pointer transition-colors"
            >
              Register
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
