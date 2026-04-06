import React, { useState } from 'react';
import {
  CreditCard,
  ChevronRight,
  Zap,
  Info,
  DollarSign,
  Activity,
  ShieldCheck,
  ArrowUpRight,
  Shield,
  Target,
  FileText,
  Lock,
  Wallet,
  AlertTriangle,
  Calendar
} from 'lucide-react';
import { mockLoans } from '../../data/mockData';
import { PageHeader, StatusBadge } from '../../components/UI';
import Modal from '../../components/Modal';

export default function BorrowerLoans() {
  const [loans] = useState([...mockLoans]);
  const [viewModal, setViewModal] = useState(null);

  const totalDebt = loans.reduce((sum, l) => sum + (l.status !== 'paid' ? l.amount : 0), 0);
  const activeLoans = loans.filter(l => l.status !== 'paid');

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-500">
      <PageHeader title="My Loans" subtitle="Track and manage your active loans and repayments" />

      {/* Small & Attractive Horizontal Exposure Card */}
      <div className="relative bg-[#020617] rounded-[32px] p-6 md:p-8 text-white overflow-hidden shadow-xl group border border-white/5">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0F172A] to-[#020617] opacity-90 transition-transform duration-1000 group-hover:scale-110"></div>
        <div className="absolute top-0 right-1/4 w-32 h-32 bg-blue-600/10 blur-[80px] rounded-full"></div>

        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-8">
          {/* Left: Exposure Data */}
          <div className="flex-1 text-center lg:text-left space-y-4">
            <div className="inline-flex items-center gap-2 px-2 py-1 bg-emerald-500/10 backdrop-blur-xl rounded-full border border-emerald-500/20 w-fit mx-auto lg:mx-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
              <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider leading-none">Status: Good</p>
            </div>

            <div>
              <p className="text-[10px] font-bold text-blue-400/60 uppercase tracking-wider mb-1 leading-none">Total Amount Due</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-none mb-3">K{totalDebt.toLocaleString()}</h2>
            </div>

            <div className="flex gap-2 justify-center lg:justify-start">
              <div className="px-3 py-1.5 bg-white/5 border border-white/5 rounded-xl text-center">
                <p className="text-[10px] font-bold text-white uppercase tracking-tight">{activeLoans.length} Loans</p>
              </div>
            </div>
          </div>

          {/* Right: Small Action Sidebox */}
          <div className="w-full lg:w-[180px]">
            <div className="bg-white/5 backdrop-blur-md p-5 rounded-2xl text-white flex flex-col items-center gap-1 shadow-lg text-center border border-white/10">
              <Wallet size={18} className="mb-1 text-blue-200 opacity-60" />
              <h4 className="text-xs font-bold uppercase leading-none">New Offer</h4>
              <p className="text-[10px] font-bold text-blue-100/60 mt-1 uppercase">K15k Credit</p>
              <button onClick={() => navigate('/borrower/apply')} className="w-full px-4 py-2 bg-white text-[#020617] rounded-lg text-[9px] font-bold uppercase tracking-wider shadow-md active:scale-95 transition-all mt-3 border-none cursor-pointer relative z-50">Apply</button>
            </div>
          </div>
        </div>
      </div>

      {/* Integrated Node Update - Non-overlapping */}
      <div className="bg-[#020617] p-3 px-5 rounded-2xl shadow-lg flex items-center gap-4 text-white border border-white/5 transition-all hover:scale-[1.01] group mx-1">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white flex-shrink-0 shadow-2xl group-hover:rotate-6 transition-all duration-300">
          <Zap size={16} className="fill-white" />
        </div>
        <div className="flex-1">
          <p className="text-[10px] font-bold uppercase mb-0.5">Credit Alert</p>
          <p className="text-[9px] text-blue-400 font-bold uppercase tracking-wider opacity-80 leading-none">New Credit Limit: K15,000 Available</p>
        </div>
        <button onClick={() => alert('SYNCHRONIZING SECURE CHANNEL: Network authority has authorized a credit limit increase of K15,000 for your node. Visit Apply to initialize.')} className="px-3 py-1 bg-white/5 hover:bg-white/10 rounded-md text-[9px] font-bold uppercase tracking-wider transition-all border-none cursor-pointer">View</button>
      </div>

      <div className="space-y-4 px-1 pb-16">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active Loans</h3>
          <Target size={14} className="text-slate-200" />
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {loans.map((loan) => (
            <div
              key={loan.id}
              onClick={() => setViewModal(loan)}
              className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm transition-all hover:border-blue-500 group cursor-pointer border-l-4 border-l-transparent hover:border-l-blue-600 relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-50 text-slate-400 group-hover:bg-[#020617] group-hover:text-white transition-all flex items-center justify-center">
                    <FileText size={18} />
                  </div>
                  <div>
                    <h4 className="text-[13px] font-bold text-slate-900 uppercase group-hover:text-blue-600 transition-colors tracking-tight leading-none mb-1">Lender: {loan.lenderName}</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase opacity-70">ID: {loan.id}</p>
                  </div>
                </div>
                <StatusBadge status={loan.status} />
              </div>

              <div className="flex items-end justify-between pt-5 border-t border-gray-50 relative z-10">
                <div>
                  <p className="text-lg font-bold text-slate-950 tracking-tight leading-none mb-1 grayscale group-hover:grayscale-0 transition-all">K{loan.amount.toLocaleString()}</p>
                  <p className="text-[8px] text-slate-400 font-bold uppercase tracking-wider leading-none opacity-80">{loan.loanType}</p>
                </div>
                <div className="text-right flex items-center gap-4">
                  <div className="px-3 py-1.5 bg-gray-50 rounded-full text-[8px] font-bold text-slate-500 uppercase tracking-wider group-hover:bg-blue-600 group-hover:text-white transition-all">
                    {loan.status === 'paid' ? 'Settled' : `${loan.dueDate}`}
                  </div>
                  <ChevronRight size={16} className="text-slate-200 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal isOpen={!!viewModal} onClose={() => setViewModal(null)} title="Loan Tracking" size="sm">
        {viewModal && (() => {
          const totalPaid = (viewModal.instalmentSchedule || []).reduce((s, i) => i.status === 'paid' ? s + i.amount : s, 0);
          const balance = viewModal.amount - totalPaid;

          return (
            <div className="space-y-6 pb-2">
              <div className="bg-[#020617] p-6 rounded-[32px] text-center text-white relative overflow-hidden shadow-xl">
                <div className="absolute inset-0 bg-blue-900/10 blur-3xl"></div>
                <p className="relative z-10 text-[9px] font-bold text-blue-400 uppercase tracking-wider mb-1 opacity-70">Remaining Balance</p>
                <h3 className="relative z-10 text-2xl font-bold tracking-tight leading-none mb-3">K{balance.toLocaleString()}</h3>
                <div className="relative z-10 flex gap-2 justify-center">
                  <div className="px-2 py-0.5 bg-white/5 border border-white/5 rounded-full">
                    <p className="text-[8px] font-bold text-white uppercase tracking-wider">Paid: K{totalPaid.toLocaleString()}</p>
                  </div>
                  <div className="px-2 py-0.5 bg-white/5 border border-white/5 rounded-full">
                    <p className="text-[8px] font-bold text-blue-400 uppercase tracking-wider">Total: K{viewModal.amount.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                 <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 px-1">Repayment Schedule</h4>
                 <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden text-left">
                    <table className="w-full border-collapse">
                       <thead>
                          <tr className="bg-slate-50/50">
                             <th className="px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">#</th>
                             <th className="px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Amount</th>
                             <th className="px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center">Status</th>
                             <th className="px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Date</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-gray-50">
                          {viewModal.instalmentSchedule?.map((ins) => {
                             const isMissed = ins.status === 'missed';
                             return (
                                <tr key={ins.id} className={`transition-all ${isMissed ? 'bg-red-50/50' : ''}`}>
                                   <td className="px-4 py-4">
                                      <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold ${isMissed ? 'bg-red-500 text-white' : 'bg-[#020617] text-white'}`}>
                                         {ins.id}
                                      </div>
                                   </td>
                                   <td className="px-4 py-4">
                                      <p className={`text-sm font-bold tracking-tight ${isMissed ? 'text-red-900' : 'text-slate-950'}`}>K{ins.amount.toLocaleString()}</p>
                                   </td>
                                   <td className="px-4 py-4 text-center">
                                      <StatusBadge status={ins.status} />
                                   </td>
                                   <td className="px-4 py-4 text-right">
                                      <p className={`text-[10px] font-bold uppercase tracking-tight ${isMissed ? 'text-red-600' : 'text-slate-500'}`}>
                                         {ins.status === 'paid' ? ins.paidDate : ins.dueDate}
                                      </p>
                                      {isMissed && (
                                         <p className="text-[8px] font-bold text-red-400 uppercase tracking-wider mt-0.5 animate-pulse">Action Due</p>
                                      )}
                                   </td>
                                </tr>
                             );
                          })}
                       </tbody>
                    </table>
                 </div>
              </div>

              <div className="flex justify-center pt-2">
                 <button 
                  onClick={() => setViewModal(null)} 
                  className="px-8 py-3 bg-[#020617] text-white rounded-xl text-[9px] font-bold uppercase tracking-wider shadow-md active:scale-95 transition-all"
                 >
                    Close Tracker
                 </button>
              </div>
            </div>
          );
        })()}
      </Modal>

    </div>
  );
}
