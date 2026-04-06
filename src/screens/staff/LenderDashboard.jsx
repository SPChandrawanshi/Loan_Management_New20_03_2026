import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, Globe, Activity, AlertTriangle, ShieldCheck, 
  DollarSign, ChevronRight, Zap, Target, Search, RefreshCw, BarChart
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useConfig } from '../../context/ConfigContext';
import { mockLoans } from '../../data/mockData';
import { StatusBadge, StatCard } from '../../components/UI';

export default function LenderDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [syncing, setSyncing] = useState(false);

  const totalAmount = mockLoans.reduce((sum, l) => sum + l.amount, 0);

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      alert('Network Authority Synchronized: 24,000+ nodes verified.');
    }, 1500);
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-6 pb-20 animate-in fade-in duration-700 px-4 pt-4">
      
      {/* Hero Section - Miniaturized & Highly Interactive */}
      <div className="bg-[#020617] rounded-[32px] p-5 md:p-8 text-white relative overflow-hidden shadow-2xl border border-white/5">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500/5 blur-[80px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
           <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-2">
                 <div className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full backdrop-blur-md flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></div>
                    <p className="text-[9px] font-bold text-blue-400 uppercase tracking-wider">Lender Portal • Node v2.4</p>
                 </div>
              </div>
              <h1 className="text-xl md:text-2xl font-bold text-white uppercase tracking-tight mb-2">Management Center</h1>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider opacity-70">Hello {user?.name}, manage your secure lending network here.</p>
           </div>

           <div className="flex flex-wrap items-center gap-3">
              <button 
                onClick={handleSync}
                disabled={syncing}
                className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-bold text-[10px] uppercase tracking-wider transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
              >
                 <RefreshCw size={14} className={syncing ? 'animate-spin' : ''} /> 
                 {syncing ? 'Syncing...' : 'Total Sync'}
              </button>
              <button 
                onClick={() => navigate('/staff/search')}
                className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-bold text-[10px] uppercase tracking-wider transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
              >
                 <Search size={14} /> Global Search
              </button>
              <button 
                onClick={() => navigate('/staff/loans')}
                className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold text-[11px] uppercase tracking-wider shadow-lg shadow-blue-600/20 transition-all flex items-center gap-3 active:scale-95 cursor-pointer group"
              >
                 <Plus size={18} className="group-hover:rotate-90 transition-transform" /> 
                 Give a Loan
              </button>
           </div>
        </div>
      </div>

      {/* Authority Stats Header */}
      <div className="bg-white rounded-[28px] p-5 border border-slate-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
         <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-inner border border-blue-100">
               <ShieldCheck size={24} />
            </div>
            <div>
               <h4 className="text-[13px] font-bold text-slate-900 uppercase tracking-tight">System Authority</h4>
               <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Level 1 Clearance</p>
            </div>
         </div>
         
         <div className="flex items-center gap-8">
            <div className="text-center sm:text-right">
               <p className="text-lg font-bold text-slate-950 leading-none">K{(totalAmount/1000).toFixed(0)}k</p>
               <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-1">Managed Capital</p>
            </div>
            <button 
              onClick={() => alert('Security Audit: All systems optimal. Node synchronized with core registry.')}
              className="px-6 py-3 bg-[#020617] text-white rounded-xl text-[10px] font-bold uppercase tracking-wider hover:bg-blue-600 transition-all shadow-md active:scale-95 cursor-pointer"
            >
              Check Status
            </button>
         </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Loan Portfolio" value={`K${(totalAmount/1000).toFixed(0)}k`} color="#ffffff" icon={Globe} trend="+12% MoM" />
        <StatCard label="Active Loans" value={mockLoans.filter(l => l.status === 'active').length} color="#2563eb" icon={Activity} trend="On Track" />
        <StatCard label="Overdue Items" value={mockLoans.filter(l => l.status === 'overdue').length} color="#ef4444" icon={AlertTriangle} trend="-5 today" />
        <StatCard label="Agent Growth" value="2,400+" color="#10b981" icon={BarChart} trend="Global" />
      </div>

      <div className="space-y-4 pt-4">
          <div className="flex items-center justify-between px-2">
             <div className="flex items-center gap-3">
                <Target size={16} className="text-blue-600" />
                <h3 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider">Recent Disbursemnts</h3>
             </div>
             <button onClick={() => navigate('/staff/loans')} className="text-[10px] font-bold text-blue-600 uppercase tracking-wider hover:underline cursor-pointer">
                View Ledger
             </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
             {mockLoans.slice(0, 4).map((loan) => (
                <div 
                   key={loan.id} 
                   className="p-5 bg-white rounded-[32px] border border-slate-100 flex items-center justify-between hover:border-blue-500 hover:shadow-xl transition-all cursor-pointer group shadow-sm gap-4"
                   onClick={() => navigate('/staff/loans')}
                >
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-50 text-slate-300 group-hover:bg-[#020617] group-hover:text-blue-400 transition-all flex items-center justify-center border border-slate-100 shadow-inner">
                         <DollarSign size={22} />
                      </div>
                      <div className="min-w-0">
                         <h4 className="text-[14px] font-bold text-slate-900 group-hover:text-blue-600 transition-colors uppercase truncate mb-1">{loan.borrowerName}</h4>
                         <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">ID: {loan.id}</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-6">
                      <div className="text-right hidden sm:block">
                         <p className="text-lg font-bold text-[#020617] group-hover:text-blue-600 transition-colors">K{loan.amount}</p>
                         <p className="text-[8px] font-bold text-slate-300 uppercase tracking-wider">Disbursed</p>
                      </div>
                      <StatusBadge status={loan.status} />
                      <ChevronRight size={18} className="text-slate-200 group-hover:text-blue-600" />
                   </div>
                </div>
             ))}
          </div>
      </div>
    </div>
  );
}
