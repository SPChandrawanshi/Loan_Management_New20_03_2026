import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CreditCard, Activity, CheckCircle, Gift, ArrowRight, ShieldCheck, Zap, 
  Layers, Globe, Star, Info, ChevronRight, History, AlertTriangle, Database,
  PlusCircle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { mockBorrowers, mockLoans } from '../../data/mockData';
import { RiskBadge, StatusBadge, StatCard, Btn } from '../../components/UI';
import { THEME } from '../../theme';
import Modal from '../../components/Modal';

export default function BorrowerDashboard() {
  const { user }  = useAuth();
  const navigate  = useNavigate();
  const [isSecurityModalOpen, setSecurityModalOpen] = useState(false);

  // Find this borrower's data by NRC
  const borrowerData = mockBorrowers.find(b => b.nrc === user?.nrc);
  const myLoans      = mockLoans.filter(l => l.borrowerId === borrowerData?.id);
  const activeLoans  = myLoans.filter(l => l.status === 'active').length;
  const paidLoans    = myLoans.filter(l => l.status === 'paid').length;
  const defaults     = myLoans.filter(l => l.status === 'defaulted').length;
  const risk         = borrowerData?.risk || 'GREEN';
  const riskStyle    = THEME.risk[risk];

  return (
    <div className="max-w-[1400px] mx-auto space-y-10 pb-20 animate-in fade-in duration-700 px-2 lg:px-4">
      {/* Hero Banner - Compact & Professional */}
      <div className="bg-[#020617] rounded-[40px] p-4 md:p-5 text-white relative overflow-hidden shadow-md group active:scale-[0.98] transition-transform cursor-pointer" onClick={() => navigate('/borrower/profile')}>
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/20 blur-[100px] rounded-full group-hover:bg-blue-600/30 transition-all duration-1000" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-emerald-500/10 blur-[80px] rounded-full" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
           <div className="space-y-2">
              <p className="text-blue-400 text-[10px] font-bold tracking-wider uppercase opacity-80">Welcome back to LOANAPP Registry</p>
              <h2 className="text-lg md:text-xl font-bold text-white uppercase leading-tight">Hello, {user?.name?.split(' ')[0]} 👋</h2>
              <div className="flex flex-wrap items-center gap-4 mt-4">
                 <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
                    <p className="text-[9px] text-blue-400 font-bold uppercase tracking-wider mb-0.5 opacity-60">Node ID</p>
                    <p className="text-[11px] font-bold text-white tracking-wider uppercase">{user?.nrc || 'BW-001'}</p>
                 </div>
                 <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl backdrop-blur-md flex items-center gap-2">
                    <ShieldCheck size={14} className="text-emerald-400" />
                    <span className="text-[11px] font-bold text-white uppercase tracking-wider">Lv. 2 Secure</span>
                 </div>
              </div>
           </div>
           <div className="hidden md:flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-[24px] bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 shadow-2xl">
                 <Star size={32} strokeWidth={2.5} className="group-hover:scale-110 transition-transform" />
              </div>
              <p className="text-[10px] font-bold text-blue-300 uppercase tracking-wider mt-2 opacity-60">Elite Tier</p>
           </div>
        </div>
      </div>

      {/* Primary Action Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {/* Risk & Credit Health */}
         <div 
           className="md:col-span-2 lg:col-span-2 rounded-[40px] p-8 md:p-10 border border-[#30363d] shadow-sm relative overflow-hidden group hover:shadow-2xl transition-all cursor-pointer bg-[#161b22]"
           onClick={() => navigate('/borrower/loans')}
         >
           <div className="absolute top-0 right-0 w-48 h-48 opacity-[0.05] group-hover:scale-110 transition-transform duration-700" style={{ color: riskStyle.dot }}>
              <Activity size={192} strokeWidth={1} />
           </div>
           <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 h-full">
             <div className="flex-1">
               <p className="text-[11px] font-bold uppercase tracking-wider mb-3 opacity-60" style={{ color: riskStyle.dot }}>Account Status</p>
               <h3 className="text-3xl font-bold uppercase" style={{ color: riskStyle.dot }}>
                 {risk === 'GREEN' ? 'Premium Credit Path ✅' : risk === 'AMBER' ? 'Verification Alert ⚠️' : 'Incident Flagged 🔴'}
               </h3>
               <p className="text-[10px] mt-4 max-w-xl font-bold uppercase tracking-wider leading-loose opacity-60" style={{ color: riskStyle.dot }}>
                  Your risk-level profile is live. Maintain consistent repayments to stay in the premium tier.
               </p>
             </div>
             <div className="flex flex-col items-center gap-4">
                <RiskBadge risk={risk} />
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider opacity-60 hover:opacity-100 transition-opacity" style={{ color: riskStyle.dot }}>
                   Analyze Path <ArrowRight size={14} />
                </div>
             </div>
           </div>
         </div>

         {/* Loan Center - NEW CLEAR CTA */}
         <div 
           onClick={() => navigate('/borrower/apply')}
           className="bg-blue-600 rounded-[40px] p-8 md:p-10 text-white flex flex-col justify-between group hover:bg-[#020617] hover:shadow-2xl transition-all cursor-pointer relative overflow-hidden active:scale-95"
         >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-[60px] rounded-full group-hover:bg-blue-600/20 transition-all duration-700" />
            <div className="relative z-10 w-16 h-16 rounded-[24px] bg-white text-blue-600 flex items-center justify-center mb-4 shadow-xl">
               <PlusCircle size={32} strokeWidth={3} />
            </div>
            <div className="relative z-10">
               <p className="text-[10px] font-bold text-blue-200 uppercase tracking-wider mb-1 leading-none">Need money?</p>
               <h3 className="text-2xl font-bold uppercase">Apply Now</h3>
               <p className="text-[9px] mt-2 font-bold uppercase tracking-wider opacity-60">Instant Loan Record</p>
            </div>
         </div>

         {/* Referral Quick Action */}
         <div 
           onClick={() => navigate('/borrower/referrals')}
           className="bg-white rounded-[40px] p-8 md:p-10 border border-slate-100 flex flex-col items-center justify-center text-center group hover:border-blue-600 hover:shadow-2xl transition-all cursor-pointer relative overflow-hidden active:scale-95"
         >
            <div className="relative z-10 w-16 h-16 rounded-[24px] bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-[#020617] group-hover:text-white transition-all shadow-inner">
               <Gift size={32} strokeWidth={2.5} />
            </div>
            <div className="relative z-10">
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 leading-none">Referral Bounty</p>
               <p className="text-2xl font-bold text-[#020617]">K150.00</p>
            </div>
            <div className="absolute right-0 top-0 w-24 h-24 bg-blue-600/5 blur-[40px]" />
         </div>
      </div>

      {/* Fast Metrics Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button onClick={() => navigate('/borrower/loans')} className="bg-white p-2 rounded-[32px] border-none text-left cursor-pointer group">
          <StatCard label="Network Assets Managed" value={myLoans.length} color="#ffffff" icon={Layers} trend="+2 Verified" />
        </button>
        <button onClick={() => navigate('/borrower/loans')} className="bg-white p-2 rounded-[32px] border-none text-left cursor-pointer group">
           <StatCard label="Live All Loans" value={activeLoans} color="#2563eb" icon={Zap} trend="Secure Path" />
        </button>
        <button onClick={() => navigate('/borrower/loans')} className="bg-white p-2 rounded-[32px] border-none text-left cursor-pointer group">
           <StatCard label="Settled profiles" value={paidLoans} color="#10b981" icon={CheckCircle} trend="100% Repaid" />
        </button>
      </div>

      {/* Critical Alerts */}
      {defaults > 0 && (
        <div className="flex flex-col md:flex-row items-center gap-8 p-10 bg-rose-50/50 border-2 border-rose-100 rounded-[44px] animate-pulse group cursor-pointer" onClick={() => navigate('/borrower/loans')}>
          <div className="w-20 h-20 rounded-[32px] bg-rose-600 text-white flex items-center justify-center shadow-2xl shadow-rose-600/30 flex-shrink-0 group-hover:scale-110 transition-transform">
             <AlertTriangle size={40} strokeWidth={2.5} />
          </div>
          <div className="text-center md:text-left">
            <p className="text-2xl font-bold text-rose-900 uppercase tracking-tight leading-none mb-3">Critical Incident Detected ({defaults})</p>
            <p className="text-[11px] text-rose-600 font-bold uppercase tracking-wider opacity-80 leading-relaxed max-w-2xl">Your credit stream has flagged incidents. Access the loan matrix immediately to initiate recovery and preserve your score.</p>
          </div>
          <div className="ml-auto flex items-center gap-3 text-rose-600 font-bold text-[10px] uppercase tracking-wider">
             Resolution File <ChevronRight size={18} />
          </div>
        </div>
      )}

      {/* Data Matrix Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
         {/* Recent Streams Feed */}
         <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between px-6">
               <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-4">
                  <Database size={16} className="text-blue-600" /> All Loans Matrix
               </h3>
               <button onClick={() => navigate('/borrower/loans')} className="text-[10px] font-bold text-blue-600 uppercase tracking-wider hover:bg-blue-50 px-6 py-2.5 rounded-full transition-all border border-blue-100 bg-white shadow-sm">
                  Full History Archive
               </button>
            </div>
            {myLoans.length === 0 ? (
               <div className="py-24 bg-[#161b22] rounded-[44px] border border-[#30363d] flex flex-col items-center justify-center text-center shadow-inner">
                  <div className="w-20 h-20 rounded-[32px] bg-[#21262d] text-[#6e7681] flex items-center justify-center mb-4">
                     <CreditCard size={40} />
                  </div>
                  <p className="text-lg font-bold text-[#e6edf3] uppercase tracking-tight">Zero Active Streams</p>
               </div>
            ) : (
               <div className="space-y-4">
                  {myLoans.slice(0,4).map(l => (
                     <div key={l.id} onClick={() => navigate('/borrower/loans')} className="bg-[#161b22] rounded-[40px] p-8 md:px-10 border border-[#30363d] flex flex-col md:flex-row md:items-center justify-between group hover:border-blue-600 hover:shadow-2xl transition-all cursor-pointer relative overflow-hidden active:scale-[0.99]">
                        <div className="flex items-center gap-8 relative z-10">
                           <div className="w-16 h-16 rounded-[24px] bg-[#21262d] text-[#8b949e] group-hover:bg-[#020617] group-hover:text-blue-400 transition-all shadow-inner border border-[#30363d] flex items-center justify-center shrink-0">
                              <Zap size={28} strokeWidth={2.5} />
                           </div>
                           <div className="min-w-0">
                              <h4 className="text-[20px] font-bold text-[#e6edf3] uppercase tracking-tight leading-none mb-3 group-hover:text-blue-600 transition-colors">{l.lenderName}</h4>
                              <div className="flex items-center gap-4 flex-wrap">
                                 <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100">K{Number(l.amount).toLocaleString()}</span>
                                 <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-none border-l pl-4 border-slate-100">DUE • {l.dueDate}</span>
                              </div>
                           </div>
                        </div>
                        <div className="flex items-center justify-between md:justify-end gap-10 relative z-10 mt-8 md:mt-0 pt-8 md:pt-0 border-t md:border-none border-slate-50">
                           <StatusBadge status={l.status} />
                           <ChevronRight size={20} className="text-slate-200 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                        </div>
                        <div className="absolute left-0 top-0 w-1.5 h-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                     </div>
                  ))}
               </div>
            )}
         </div>

         {/* Support Hub Area */}
         <div className="space-y-8">
            <div className="bg-blue-600 rounded-[44px] p-12 text-white relative overflow-hidden shadow-2xl group cursor-pointer" onClick={() => setSecurityModalOpen(true)}>
               <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 blur-[60px] rounded-full group-hover:bg-white/20 transition-all duration-700" />
               <h4 className="text-2xl font-bold uppercase tracking-tight mb-4">Security Protocol</h4>
               <p className="text-[11px] font-bold uppercase tracking-wider leading-loose opacity-80">
                  Your borrower node and asset historical data are encrypted. Synchronized only with authorized lenders for risk appraisal.
               </p>
               <button className="mt-10 w-full py-5 bg-white text-[#020617] rounded-[24px] text-[11px] font-bold uppercase tracking-wider hover:bg-blue-50 transition-all active:scale-95 border-none shadow-xl flex items-center justify-center gap-3">
                  <Info size={18} /> Access Whitepaper
               </button>
            </div>

            <div className="bg-[#161b22] rounded-[32px] border border-[#30363d] p-8 shadow-sm relative overflow-hidden group">
               <div className="relative z-10">
                  <h4 className="text-[12px] font-bold text-[#8b949e] uppercase tracking-wider mb-4">Network Infrastructure</h4>
                  <div className="space-y-8">
                     {[
                       { color: 'bg-emerald-500', label: 'Main Registry Sync', status: 'Online' },
                       { color: 'bg-blue-500', label: 'Authorized Lender Nodes', status: 'Linked' },
                       { color: 'bg-[#6e7681]', label: 'Disbursement Hub', status: 'Standby' }
                     ].map((node, i) => (
                        <div key={i} className="flex items-center justify-between group/node">
                           <div className="flex items-center gap-4">
                              <div className={`w-3 h-3 rounded-full ${node.color} animate-pulse shadow-xl shadow-current opacity-60`} />
                              <span className="text-[11px] font-bold text-[#e6edf3] uppercase tracking-wider">{node.label}</span>
                           </div>
                           <span className="text-[9px] font-bold text-[#8b949e] uppercase tracking-wider">{node.status}</span>
                        </div>
                     ))}
                  </div>
               </div>
               <div className="absolute -bottom-10 -right-10 opacity-[0.02] group-hover:scale-110 transition-transform duration-1000">
                  <Globe size={160} />
               </div>
            </div>
         </div>
      </div>

      {/* Security Protocol Modal */}
      <Modal isOpen={isSecurityModalOpen} onClose={() => setSecurityModalOpen(false)} title="Security Protocol • Encryption Hub">
         <div className="space-y-8 pb-4">
            <div className="p-10 bg-[#020617] rounded-[40px] text-white relative overflow-hidden shadow-2xl text-center">
               <div className="absolute inset-0 bg-blue-600/20 blur-[60px]" />
               <ShieldCheck size={56} className="mx-auto mb-4 text-blue-400" />
               <h4 className="text-[11px] font-bold uppercase tracking-wider opacity-80 mb-3">Data Integrity Status</h4>
               <p className="text-4xl font-bold tracking-tight uppercase">SECURED</p>
            </div>
            <div className="space-y-4">
               {[
                 'Personal NRC Identification Encrypted',
                 'Historical Credit Streams Hidden from Public',
                 'Authorized Lender Access Logged',
                 'Biometric Identity Synchronization Active'
               ].map((text, i) => (
                 <div key={i} className="flex items-center gap-4 p-5 bg-slate-50 rounded-[28px] border border-slate-100">
                    <CheckCircle size={18} className="text-blue-600 flex-shrink-0" />
                    <span className="text-[11px] font-bold text-slate-950 uppercase tracking-wider leading-relaxed">{text}</span>
                 </div>
               ))}
            </div>
            <button 
               onClick={() => setSecurityModalOpen(false)}
               className="w-full py-6 bg-[#020617] text-white rounded-[28px] font-bold text-[11px] uppercase tracking-wider hover:bg-blue-600 transition-all shadow-2xl border-none cursor-pointer"
            >
               I Understand
            </button>
         </div>
      </Modal>
    </div>
  );
}
