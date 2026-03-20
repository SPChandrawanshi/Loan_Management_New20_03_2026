import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Eye, EyeOff, Shield, Fingerprint, Lock, ArrowUpRight, CheckCircle, Globe, 
  ChevronRight, ShieldCheck, Building2, User, Zap 
} from 'lucide-react';
import logo from '../assets/finance_logo.png';
import { useAuth } from '../context/AuthContext';
import { DEMO_CREDENTIALS } from '../theme';

const ROLE_ICONS = {
  admin: <ShieldCheck size={24} />,
  staff: <Building2 size={22} />,
  borrower: <User size={24} />,
  agent: <Zap size={22} />
};

export default function LoginScreen() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    return () => { document.body.style.overflow = 'unset'; };
  }, []);

  const handleLogin = (e, directCreds = null) => {
    if (e) e.preventDefault();
    setError('');
    setLoading(true);

    const id = directCreds ? (directCreds.phone || directCreds.email) : identifier.trim();
    const pass = directCreds ? directCreds.password : password;

    setTimeout(() => {
      const result = login(id, pass);
      setLoading(false);
      if (result.success) {
        if (result.role === 'admin') navigate('/admin/dashboard');
        else if (result.role === 'staff') navigate('/staff/dashboard');
        else if (result.role === 'agent') navigate('/agent/dashboard');
        else navigate('/borrower/dashboard');
      } else {
        setError('Verification failed. Use the quick access nodes below.');
      }
    }, 800);
  };

  const handleQuickLogin = (cred) => {
    setIdentifier(cred.phone || cred.email);
    setPassword(cred.password);
    handleLogin(null, cred);
  };

  return (
    <div className="h-screen w-full bg-[#0d1117] flex flex-col lg:flex-row font-sans selection:bg-blue-600 selection:text-white overflow-hidden">

      {/* MOBILE BRANDING HEADER (Hidden on Desktop) */}
      <div className="lg:hidden w-full bg-[#020617] p-6 pb-8 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[300px] h-[300px] bg-blue-600/10 blur-[80px] rounded-full"></div>
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-2xl bg-transparent flex items-center justify-center mb-6 overflow-hidden transition-transform hover:scale-105">
            <img src={logo} alt="Logo" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight uppercase leading-none">GLOBAL<span className="text-blue-500"> LOAN</span></h1>
          <p className="text-[9px] text-blue-500 font-bold uppercase tracking-wider mt-2 opacity-80">Security Protocol</p>
        </div>
        <div className="absolute bottom-[-1px] left-0 right-0 h-10 bg-gradient-to-t from-white to-transparent"></div>
      </div>

      {/* LEFT SIDE: IMMERSIVE BRANDING (Desktop Only) */}
      <div className="hidden lg:flex lg:w-[45%] xl:w-[50%] relative overflow-hidden bg-[#020617] shadow-[20px_0_60px_rgba(0,0,0,0.1)] z-10 h-full">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0A0F1E] to-[#020617]"></div>
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: `radial-gradient(circle, white 1.5px, transparent 1.5px)`, backgroundSize: '40px 40px' }}></div>
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full animate-pulse"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-emerald-500/5 blur-[100px] rounded-full"></div>
        </div>

        <div className="relative z-10 w-full p-10 xl:p-16 flex flex-col justify-between text-white h-full overflow-hidden">
          <div className="flex items-center gap-3">
          <div className="w-16 h-16 rounded-2xl bg-transparent flex items-center justify-center overflow-hidden transition-transform hover:scale-105">
            <img src={logo} alt="Logo" className="w-full h-full object-contain" />
          </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight uppercase leading-none">GLOBAL<span className="text-blue-500"> LOAN</span></span>
              <span className="text-[9px] font-bold text-blue-500 uppercase tracking-wider mt-1 opacity-80">Financial Portal</span>
            </div>
          </div>

          <div className="max-w-md">
            <div className="mb-6 animate-in slide-in-from-left duration-1000">
              <p className="text-blue-500 font-bold text-[9px] uppercase tracking-[0.6em] mb-4">Infrastructure V2.4</p>
              <h2 className="text-3xl xl:text-5xl font-bold leading-[1.05] mb-6 tracking-tight uppercase text-white shadow-blue-600/10">
                Global <br />
                <span className="text-blue-600">money</span> <br />
                Network.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3 animate-in slide-in-from-left duration-1000 delay-200">
              {[
                { title: 'DASHBOARD ANALYTICS', desc: 'Real-time performance metrics.', icon: ShieldCheck },
                { title: 'INSTANT VERIFICATION', desc: 'Auto-scan NRC & Identity.', icon: Building2 },
                { title: 'FRAUD PREVENTION', desc: 'Shared cross-network blacklist.', icon: Shield }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-[24px] bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.05] hover:border-white/10 transition-all cursor-default group">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-600/20 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-lg">
                    <item.icon size={18} strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="font-bold text-[9px] uppercase tracking-wider text-white/90 leading-none mb-1.5">{item.title}</p>
                    <p className="text-slate-500 text-[9px] font-bold uppercase tracking-tight opacity-70 group-hover:opacity-100 transition-opacity">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 sm:items-center p-6 rounded-[28px] bg-white/[0.02] border border-white/[0.05] backdrop-blur-md animate-in fade-in duration-1000 delay-500 mt-6">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-[#020617] bg-slate-800 flex items-center justify-center text-[9px] font-bold shadow-xl">
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-[#020617] bg-blue-600 flex items-center justify-center text-[9px] font-bold shadow-xl">
                +2k
              </div>
            </div>
            <div>
              <p className="text-[9px] font-bold text-white/40 uppercase tracking-wider mb-0.5">Network Status</p>
              <p className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">2,400+ Active Nodes Registered</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: MINIMALIST FORM */}
      <div className="flex-1 bg-[#161b22] flex flex-col justify-center items-center p-6 sm:p-12 relative h-full overflow-hidden border-l border-[#30363d]">
        <div className="w-full max-w-[400px] animate-in fade-in slide-in-from-right-10 duration-1000">

          <div className="mb-8 lg:mb-10">
            <h2 className="text-3xl font-bold text-[#e6edf3] tracking-tight leading-none mb-2 uppercase">Access Node</h2>
            <p className="text-slate-500 font-bold text-[11px] uppercase tracking-wider">Enter your credentials to connect</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-rose-50 border border-rose-100 text-rose-600 rounded-2xl flex items-center gap-4 animate-shake">
              <span className="text-xl">⚠️</span>
              <p className="text-[10px] font-bold uppercase tracking-wider">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 sm:space-y-5">
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[11px] font-bold text-[#8b949e] uppercase tracking-wider">Identifier</label>
              </div>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Phone or Email"
                className="w-full px-5 py-4 bg-[#0d1117] border border-[#30363d] rounded-2xl text-[14px] font-bold text-[#e6edf3] placeholder:text-[#6e7681]
                  focus:outline-none focus:border-blue-600 focus:bg-[#161b22] focus:ring-[10px] focus:ring-blue-600/10 transition-all shadow-inner uppercase"
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[11px] font-bold text-[#8b949e] uppercase tracking-wider">Secure Key</label>
                <button type="button" className="text-[9px] font-bold text-blue-500 uppercase tracking-wider hover:underline">Reset</button>
              </div>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-5 py-4 bg-[#0d1117] border border-[#30363d] rounded-2xl text-[14px] font-bold text-[#e6edf3] placeholder:text-[#6e7681]
                     focus:outline-none focus:border-blue-600 focus:bg-[#161b22] focus:ring-[10px] focus:ring-blue-600/10 transition-all shadow-inner"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition-colors"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 rounded-2xl font-bold text-white text-[12px] tracking-wider uppercase
                bg-blue-600 hover:bg-[#020617] shadow-xl shadow-blue-600/20 hover:shadow-black/20
                transition-all active:scale-[0.95] flex items-center justify-center gap-3 mt-4"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Connect Port <ChevronRight size={18} /></>
              )}
            </button>
          </form>

          {/* Quick Access Grid */}
          <div className="mt-8 pt-8 border-t border-[#30363d]">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-6 text-center">Quick Access Nodes</p>
            <div className="grid grid-cols-4 gap-3">
              {DEMO_CREDENTIALS.map((cred) => (
                <button
                  key={cred.role}
                  type="button"
                  onClick={() => handleQuickLogin(cred)}
                  className="flex flex-col items-center group gap-2.5"
                >
                  <div className="w-12 h-12 bg-[#0d1117] border-2 border-[#30363d] rounded-xl flex items-center justify-center text-[#6e7681] group-hover:bg-[#1c2128] group-hover:text-white transition-all group-hover:border-[#3b82f6] group-hover:shadow-xl active:scale-90">
                    {ROLE_ICONS[cred.role]}
                  </div>
                  <span className="text-[8px] font-bold text-[#8b949e] uppercase tracking-wider group-hover:text-[#e6edf3] transition-colors">
                    {cred.role}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
        .animate-shake { animation: shake 0.3s ease-in-out; }
        ::-webkit-scrollbar { display: none; }
        * { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
