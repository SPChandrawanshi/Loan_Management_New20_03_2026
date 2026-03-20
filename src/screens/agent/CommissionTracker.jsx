import React, { useState } from 'react';
import { DollarSign, TrendingUp, Clock, History, ArrowUpRight, CheckCircle2, Search, Filter, Wallet, ArrowDownCircle, Download } from 'lucide-react';
import { PageHeader, StatusBadge } from '../../components/UI';
import Modal from '../../components/Modal';

export default function CommissionTracker() {
  const [history, setHistory] = useState([
    { id: 'TX10293', date: 'Mar 12, 2026', client: 'James Mulemwa', amount: 'K50.00', status: 'paid', type: 'Referral Bonus' },
    { id: 'TX10294', date: 'Mar 15, 2026', client: 'Sarah Phiri', amount: 'K25.00', status: 'pending', type: 'Agent Commission' },
    { id: 'TX10295', date: 'Mar 18, 2026', client: 'Banda Chilufya', amount: 'K150.00', status: 'paid', type: 'Direct Lead' },
  ]);

  const toggleStatus = (id) => {
    setHistory(prev => prev.map(tx => {
      if (tx.id !== id) return tx;
      const states = ['paid', 'pending'];
      const next = states[(states.indexOf(tx.status) + 1) % states.length];
      return { ...tx, status: next };
    }));
  };

  const handleDownload = () => {
    alert("SYSTEM: Compiling Financial profile...\n\n- Statement ID: STMT-2026-03\n- Formats: PDF, XLSX, CSV\n- Status: READY FOR DOWNLOAD");
  };

  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedTx, setSelectedTx] = useState(null);
  const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false);

  const filtered = history.filter(tx => filterStatus === 'all' || tx.status === filterStatus);

  return (
    <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in duration-700 pb-20 px-2 lg:px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <PageHeader 
          title="Commissions & Earnings" 
          subtitle="Detailed breakdown of your referral bonuses" 
        />
        <button 
          onClick={() => setIsPayoutModalOpen(true)}
          className="bg-[#020617] text-white px-8 py-4 rounded-2xl font-bold text-[10px] uppercase tracking-wider hover:bg-blue-600 transition-all flex items-center gap-3 shadow-xl shadow-blue-900/10 active:scale-95 border-none cursor-pointer"
        >
          <Wallet size={16} /> Request Payout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Metric 1 - Clickable to Filter */}
        <button 
          onClick={() => setFilterStatus('paid')}
          className={`p-8 rounded-[40px] border transition-all text-left flex flex-col items-center justify-center group cursor-pointer ${filterStatus === 'paid' ? 'bg-blue-600 border-blue-600 shadow-2xl shadow-blue-600/20 text-white' : 'bg-white border-slate-100 shadow-sm hover:border-blue-500 hover:shadow-xl text-slate-900'}`}
        >
           <div className={`w-16 h-16 rounded-[22px] flex items-center justify-center mb-6 shadow-inner transition-transform group-hover:scale-110 ${filterStatus === 'paid' ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-600'}`}>
              <DollarSign size={32} strokeWidth={2.5} />
           </div>
           <h3 className={`text-[11px] font-bold uppercase tracking-wider mb-1 ${filterStatus === 'paid' ? 'text-blue-100/60' : 'text-slate-400'}`}>Total Earnings</h3>
           <p className="text-3xl font-bold tracking-tight">K1,250.00</p>
        </button>

        {/* Metric 2 - Clickable to Filter */}
        <button 
          onClick={() => setFilterStatus('pending')}
          className={`p-8 rounded-[40px] border transition-all text-left flex flex-col items-center justify-center group cursor-pointer ${filterStatus === 'pending' ? 'bg-amber-500 border-amber-500 shadow-2xl shadow-amber-600/20 text-white' : 'bg-white border-slate-100 shadow-sm hover:border-amber-500 hover:shadow-xl text-slate-900'}`}
        >
           <div className={`w-16 h-16 rounded-[22px] flex items-center justify-center mb-6 shadow-inner transition-transform group-hover:scale-110 ${filterStatus === 'pending' ? 'bg-white/20 text-white' : 'bg-amber-50 text-amber-600'}`}>
              <Clock size={32} strokeWidth={2.5} />
           </div>
           <h3 className={`text-[11px] font-bold uppercase tracking-wider mb-1 ${filterStatus === 'pending' ? 'text-amber-100/60' : 'text-slate-400'}`}>Pending Payout</h3>
           <p className="text-3xl font-bold tracking-tight">K42.50</p>
        </button>

        {/* Metric 3 - Growth */}
        <div className="bg-[#020617] p-8 rounded-[40px] text-white overflow-hidden relative shadow-2xl flex flex-col items-center justify-center cursor-default">
           <div className="absolute inset-0 bg-blue-600/10 blur-[80px] rounded-full" />
           <div className="relative z-10 flex flex-col items-center">
              <div className="w-16 h-16 rounded-[22px] bg-white/5 border border-white/10 text-emerald-400 flex items-center justify-center mb-6 shadow-xl">
                 <TrendingUp size={32} strokeWidth={2.5} />
              </div>
              <h3 className="text-[11px] font-bold text-blue-400/60 uppercase tracking-wider mb-1 leading-none">M-o-M Growth</h3>
              <p className="text-3xl font-bold text-white tracking-tight">+24%</p>
           </div>
        </div>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
         <div className="p-8 border-b border-slate-50 flex items-center justify-between sticky top-0 z-10 bg-white/80 backdrop-blur-md">
            <div className="flex items-center gap-4">
              <h4 className="text-[12px] font-bold text-slate-900 uppercase tracking-wider">Transaction Analytics</h4>
              {filterStatus !== 'all' && (
                <button 
                  onClick={() => setFilterStatus('all')}
                  className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider hover:bg-blue-600 hover:text-white transition-all cursor-pointer"
                >
                  Clear Filter ×
                </button>
              )}
            </div>
            <div className="flex items-center gap-3">
               <button 
                 onClick={handleDownload}
                 className="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:bg-blue-600 hover:text-white transition-all shadow-inner border border-slate-200/50 cursor-pointer active:scale-95"
               >
                  <Download size={18} />
               </button>
               <button 
                 onClick={() => alert("SYSTEM: Synchronizing Financial History Registry...")}
                 className="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:bg-blue-600 hover:text-white transition-all shadow-inner border border-slate-200/50 cursor-pointer active:scale-95"
               >
                  <History size={18} />
               </button>
            </div>
         </div>
         <div className="overflow-x-auto overflow-y-auto max-h-[600px] custom-scrollbar">
            <table className="w-full text-left">
               <thead className="bg-slate-50/50">
                  <tr>
                     <th className="px-10 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Transaction ID</th>
                     <th className="px-10 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Entity / Client</th>
                     <th className="px-10 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Type</th>
                     <th className="px-10 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Yield</th>
                     <th className="px-10 py-6 text-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-50">
                  {filtered.map(tx => (
                     <tr 
                      key={tx.id} 
                      onClick={() => setSelectedTx(tx)}
                      className="hover:bg-blue-50/50 transition-all group cursor-pointer active:bg-blue-100/50"
                    >
                        <td className="px-10 py-6">
                           <p className="text-[12px] font-bold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">{tx.id}</p>
                           <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-1">{tx.date}</p>
                        </td>
                        <td className="px-10 py-6">
                           <div className="flex flex-col">
                              <span className="text-[12px] font-bold text-slate-900 uppercase leading-none mb-1 group-hover:translate-x-1 transition-transform">{tx.client}</span>
                              <span className="text-[8px] text-blue-600 font-bold uppercase tracking-wider opacity-60">Verified Node</span>
                           </div>
                        </td>
                        <td className="px-10 py-6">
                           <span className="px-3 py-1 bg-slate-100 rounded-lg text-[9px] font-bold text-slate-500 uppercase tracking-wider">{tx.type}</span>
                        </td>
                        <td className="px-10 py-6 text-right">
                           <p className="text-[14px] font-bold text-slate-950 tracking-tight">{tx.amount}</p>
                        </td>
                        <td className="px-10 py-6">
                           <div className="flex justify-center">
                              <StatusBadge status={tx.status} onClick={(e) => { e.stopPropagation(); toggleStatus(tx.id); }} />
                           </div>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>

      {/* Transaction Details Modal */}
      <Modal isOpen={!!selectedTx} onClose={() => setSelectedTx(null)} title="Intelligence Report • Payment">
         {selectedTx && (
           <div className="space-y-8">
              <div className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 flex flex-col items-center text-center">
                 <div className="w-20 h-20 rounded-[28px] bg-white shadow-xl flex items-center justify-center text-blue-600 mb-6 border border-slate-100">
                    <CheckCircle2 size={40} strokeWidth={2.5} />
                 </div>
                 <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Net Distribution</h4>
                 <p className="text-4xl font-bold text-slate-950 tracking-tight">{selectedTx.amount}</p>
              </div>

              <div className="space-y-4">
                 {[
                   { label: 'Reference ID', value: selectedTx.id },
                   { label: 'Origin Entity', value: selectedTx.client },
                   { label: 'Network Type', value: selectedTx.type },
                   { label: 'Sync Date', value: selectedTx.date }
                 ].map((row, i) => (
                   <div key={i} className="flex justify-between items-center px-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{row.label}</span>
                      <span className="text-[11px] font-bold text-slate-950 uppercase">{row.value}</span>
                   </div>
                 ))}
              </div>

              <button 
                onClick={() => setSelectedTx(null)}
                className="w-full py-5 bg-[#020617] text-white rounded-[24px] font-bold text-[10px] uppercase tracking-wider hover:bg-blue-600 transition-all active:scale-95 shadow-2xl shadow-slate-200 cursor-pointer border-none"
              >
                Dismiss Intelligence
              </button>
           </div>
         )}
      </Modal>

      {/* Payout Request Modal */}
      <Modal isOpen={isPayoutModalOpen} onClose={() => setIsPayoutModalOpen(false)} title="money Exit Protocol">
         <div className="space-y-8">
            <div className="p-8 bg-blue-600 rounded-[32px] text-white relative overflow-hidden shadow-2xl">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-[60px] rounded-full" />
               <h4 className="text-[10px] font-bold uppercase tracking-wider opacity-60 mb-2">Available for Exit</h4>
               <p className="text-4xl font-bold tracking-tight">K42.50</p>
            </div>

            <div className="space-y-4 flex flex-col px-1">
               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2">Payout Method</label>
               <select className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl text-[11px] font-bold uppercase tracking-wider focus:border-blue-600 outline-none">
                  <option>Mobile Money (Zamtel/Airtel)</option>
                  <option>Bank Transfer (Standard Chartered)</option>
                  <option>Crypto money (USDT)</option>
               </select>

               <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex gap-4 mt-2">
                  <ArrowDownCircle size={20} className="text-amber-600 flex-shrink-0" />
                  <p className="text-[9px] text-amber-800 font-bold leading-relaxed uppercase">Withdrawal limit is K100.00. You need K57.50 more to initiate protocol.</p>
               </div>
            </div>

            <button 
               className="w-full py-5 bg-slate-100 text-slate-400 rounded-[24px] font-bold text-[10px] uppercase tracking-wider cursor-not-allowed border-none"
               disabled
            >
               Insufficient money
            </button>
         </div>
      </Modal>
    </div>
  );
}
