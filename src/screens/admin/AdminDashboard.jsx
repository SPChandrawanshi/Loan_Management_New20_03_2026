import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Globe, UserCheck, BarChart3, Lock, Users, CreditCard, Zap,
  Briefcase, History, ArrowUpRight, ShieldCheck
} from 'lucide-react';
import { mockLenders, mockLoans, mockAuditLogs } from '../../data/mockData';
import { StatCard, StatusBadge } from '../../components/UI';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [collateralEnabled, setCollateralEnabled] = useState(true);

  // Stats from mock data
  const totalLenders = mockLenders.length;
  const freeLenders = mockLenders.filter(l => l.plan === 'free').length;
  const premiumLenders = mockLenders.filter(l => l.plan === 'paid').length;
  const totalCapital = (mockLoans.length * 5.2).toFixed(1);

  const metrics = [
    { label: 'Total Balance', value: `K${totalCapital}M`, icon: Globe, color: '#ffffff', trend: 'Global Pool' },
    { label: 'Active Lenders', value: totalLenders, icon: UserCheck, color: '#10b981', trend: '+2 this month' },
    { label: 'Premium Members', value: premiumLenders, icon: BarChart3, color: '#7c3aed', trend: '65% Growth' },
    { label: 'Standard Members', value: freeLenders, icon: Lock, color: '#f59e0b', trend: 'Free Tier' },
  ];

  const quickActions = [
    { label: 'Staff Accounts', path: '/admin/staff', icon: UserCheck, desc: 'Manage and verify lenders' },
    { label: 'Borrower List', path: '/admin/borrowers', icon: Users, desc: 'View all borrowers and history' },
    { label: 'All Loans', path: '/admin/loans', icon: CreditCard, desc: 'Monitor active and past loans' },
    { label: 'Defaulted Loans', path: '/admin/defaults', icon: Zap, desc: 'View non-paying accounts' },
    { label: 'Agent Settings', path: '/admin/agents', icon: Briefcase, desc: 'Manage agents and commissions' },
    { label: 'System Settings', path: '/admin/settings', icon: History, desc: 'Configure system and view logs' },
  ];

  return (
    <div className="max-w-[1400px] mx-auto space-y-6 md:space-y-8 animate-in fade-in duration-700 pb-20 px-1">
      <div className="bg-[#020617] rounded-3xl md:rounded-[48px] p-6 md:py-8 md:px-12 text-white relative overflow-hidden shadow-2xl group border border-white/5">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/20 blur-[100px] rounded-full group-hover:bg-blue-600/30 transition-all duration-1000" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500/10 blur-[80px] rounded-full" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full backdrop-blur-md">
                <p className="text-[9px] font-bold text-blue-400 uppercase tracking-wider">System Health: Optimal</p>
              </div>
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            </div>
            <h1 className="text-lg md:text-xl font-bold text-white uppercase leading-tight mb-2">Authority <span className="text-blue-500">Center</span></h1>
            <p className="text-slate-400 text-[10px] md:text-[11px] font-bold uppercase tracking-wider opacity-80">Loan Operations & System Management</p>
          </div>
          <div className="hidden md:block text-right">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Server Region</p>
            <p className="text-sm font-bold text-white uppercase">Central Africa / Lusaka</p>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m, i) => (
          <StatCard key={i} label={m.label} value={m.value} icon={m.icon} color={m.color} trend={m.trend} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Quick Actions Matrix */}
        <div className="xl:col-span-8 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Management Menu</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quickActions.map((item, i) => (
              <button
                key={i}
                onClick={() => navigate(item.path)}
                className="bg-white p-3 md:p-4 rounded-3xl md:rounded-[40px] border border-slate-100 shadow-sm hover:border-blue-500 hover:shadow-xl transition-all text-left group flex items-center gap-4 md:gap-6"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-slate-50 text-slate-400 group-hover:bg-[#020617] group-hover:text-white transition-all flex items-center justify-center shadow-inner flex-shrink-0">
                  <item.icon size={20} className="md:w-6 md:h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[12px] md:text-[13px] font-bold text-slate-900 tracking-tight uppercase mb-0.5 md:mb-1 group-hover:text-blue-600 truncate">{item.label}</h4>
                  <p className="text-[9px] md:text-[10px] text-slate-400 font-bold uppercase tracking-tight leading-tight opacity-70 group-hover:opacity-100 truncate">{item.desc}</p>
                </div>
                <ArrowUpRight size={16} className="text-slate-200 group-hover:text-blue-600 flex-shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            ))}
          </div>
        </div>

        {/* Intelligence Sidecard */}
        <div className="xl:col-span-4 flex flex-col gap-8">
          {/* System Controls Section */}
          <div className="bg-white rounded-[40px] p-10 border border-slate-100 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Governance</h3>
              <ShieldCheck size={20} className="text-blue-500" />
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-6 bg-slate-50 rounded-[28px] border border-slate-100 group hover:border-blue-200 transition-colors">
                <div className="min-w-0 pr-4">
                  <p className="text-[12px] font-bold text-slate-900 uppercase tracking-tight truncate">Collateral Engine</p>
                  <p className="text-[9px] text-blue-600 font-bold uppercase mt-1 tracking-wider">{collateralEnabled ? 'RUNNING' : 'DISABLED'}</p>
                </div>
                <div
                  onClick={() => setCollateralEnabled(!collateralEnabled)}
                  className={`w-14 h-8 rounded-full relative cursor-pointer transition-all duration-500 flex-shrink-0 ${collateralEnabled ? 'bg-blue-600' : 'bg-slate-300'}`}
                >
                  <div className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg transition-all duration-500 ${collateralEnabled ? 'right-1' : 'left-1'}`}></div>
                </div>
              </div>
              <div className="flex items-center justify-between p-6 bg-slate-50/50 rounded-[28px] border border-slate-100 opacity-60">
                <div>
                  <p className="text-[12px] font-bold text-slate-900 uppercase tracking-tight">AI Risk Scoring</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase mt-1 tracking-wider">ENTERPRISE ONLY</p>
                </div>
                <Lock size={16} className="text-slate-400" />
              </div>
            </div>

            <div className="mt-10 p-6 bg-[#020617] rounded-[32px] text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-20 h-20 bg-blue-600/20 blur-[40px] rounded-full" />
              <h4 className="text-[11px] font-bold uppercase tracking-wider mb-4 text-blue-400">Audit Stream</h4>
              <div className="space-y-4">
                {mockAuditLogs.slice(0, 3).map((log, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold text-white uppercase truncate">{log.action}</p>
                      <p className="text-[8px] text-slate-500 font-bold uppercase mt-0.5">{log.performedBy}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => navigate('/admin/settings')} className="w-full mt-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-[9px] font-bold text-white uppercase tracking-wider hover:bg-white hover:text-[#020617] transition-all">
                View Registry
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
