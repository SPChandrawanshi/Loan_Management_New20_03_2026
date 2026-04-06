import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Clock, DollarSign, TrendingUp, ArrowUpRight } from 'lucide-react';
import { StatusBadge, StatCard } from '../../components/UI';

export default function AgentDashboard() {
  const navigate = useNavigate();
  const [recentClients, setRecentClients] = React.useState([
    { name: 'John Doe', status: 'Active', loan: 'K5,000', commission: 'K50' },
    { name: 'Jane Smith', status: 'Pending', loan: 'K2,000', commission: 'K20' },
    { name: 'Robert Johnson', status: 'Paid', loan: 'K1,500', commission: 'K15' },
  ]);

  const toggleStatus = (idx) => {
    setRecentClients(prev => prev.map((c, i) => {
      if (i !== idx) return c;
      const states = ['Active', 'Pending', 'Paid'];
      const next = states[(states.indexOf(c.status) + 1) % states.length];
      return { ...c, status: next };
    }));
  };

  const stats = [
    { label: 'Network Portfolio', value: '42', icon: Users, color: '#020617', trend: '+4 this week' },
    { label: 'Active Pipeline', value: '18', icon: Clock, color: '#7c3aed', trend: 'High Velocity' },
    { label: 'Commission Capital', value: 'K1,240', icon: DollarSign, color: '#10b981', trend: 'Ready for payout' },
    { label: 'Performance Index', value: '24%', icon: TrendingUp, color: '#f59e0b', trend: 'Top 5% Agent' },
  ];

  return (
    <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in duration-700 pb-20">
      {/* Hero Banner */}
      <div className="bg-[#020617] rounded-3xl md:rounded-[40px] p-6 md:p-12 text-white relative overflow-hidden shadow-2xl group">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/20 blur-[100px] rounded-full group-hover:bg-blue-600/30 transition-all duration-1000" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500/10 blur-[80px] rounded-full" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
             <div className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full backdrop-blur-md">
                <p className="text-[9px] font-bold text-blue-400 uppercase tracking-wider">Partner Ecosystem • Verified</p>
             </div>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight uppercase leading-tight mb-2">Agent Performance</h1>
          <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider opacity-80">LOANAPP Loyalty & Commission Center</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <StatCard key={i} label={s.label} value={s.value} icon={s.icon} color={s.color} trend={s.trend} />
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Referral Activity */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between px-2">
             <h2 className="text-[10px] md:text-[11px] font-bold text-slate-400 uppercase tracking-wider">Client Stream</h2>
             <button onClick={() => navigate('/agent/clients')} className="flex items-center gap-2 text-[9px] md:text-[10px] font-bold text-blue-600 uppercase tracking-wider hover:underline group">
               Full Portfolio <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
             </button>
          </div>
          
          <div className="bg-white rounded-[32px] md:rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left min-w-[600px] md:min-w-0">
                <thead>
                  <tr className="bg-slate-50/50">
                    <th className="px-6 md:px-8 py-4 md:py-5 text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-wider">Partner Name</th>
                    <th className="px-6 md:px-8 py-4 md:py-5 text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-wider">Capital</th>
                    <th className="px-6 md:px-8 py-4 md:py-5 text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 md:px-8 py-4 md:py-5 text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-wider">Asset Earnt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {recentClients.map((c, i) => (
                    <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <p className="text-[13px] font-bold text-slate-900 uppercase">{c.name}</p>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-[13px] font-bold text-slate-900 tracking-tight">{c.loan}</p>
                      </td>
                      <td className="px-8 py-6">
                        <StatusBadge status={c.status} onClick={() => toggleStatus(i)} />
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-[13px] font-bold text-blue-600">{c.commission}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {recentClients.length === 0 && (
              <div className="py-20 flex flex-col items-center justify-center text-center">
                 <div className="w-16 h-16 rounded-2xl bg-slate-50 text-slate-200 flex items-center justify-center mb-4">
                    <Users size={32} />
                 </div>
                 <p className="text-sm font-bold text-slate-900 uppercase">No Active Partners</p>
              </div>
            )}
          </div>
        </div>

        {/* Commission Breakdown */}
        <div className="space-y-6">
           <div className="bg-[#020617] p-8 md:p-10 rounded-3xl md:rounded-[48px] text-white relative overflow-hidden shadow-2xl flex flex-col h-full">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-[60px] rounded-full" />
              <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center mb-4 shadow-xl shadow-blue-600/30">
                 <TrendingUp size={32} />
              </div>
              <h2 className="text-xl font-bold text-white uppercase tracking-tight mb-4">Profit Structure</h2>
              <div className="space-y-4 mb-4">
                <div className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                   <p className="text-[9px] font-bold text-blue-400 uppercase tracking-wider mb-2">Standard Yield</p>
                   <p className="text-3xl font-bold text-white">1.0%</p>
                   <p className="text-[10px] text-slate-500 font-bold mt-2 uppercase tracking-wider leading-relaxed">Commission calculated on monthly interest yield</p>
                </div>
              </div>
              
              <div className="mt-auto space-y-4">
                 <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Your Private Node</p>
                 <div className="flex items-center gap-3">
                    <input readOnly value="loanapp.com/ref/AG001" className="bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-[11px] font-bold text-white/50 w-full outline-none focus:border-blue-500 transition-colors" />
                    <button className="bg-blue-600 text-white p-4 rounded-xl hover:bg-white hover:text-blue-600 transition-all active:scale-95 shadow-lg">
                       <ArrowUpRight size={18} />
                    </button>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
