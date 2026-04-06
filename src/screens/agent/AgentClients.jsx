import React, { useState } from 'react';
import { Users, Search, Filter, Phone, Mail, ArrowUpRight, TrendingUp, CheckCircle2 } from 'lucide-react';
import { PageHeader, StatusBadge } from '../../components/UI';

export default function AgentClients() {
  const [searchQuery, setSearchQuery] = useState('');
  const [clients, setClients] = useState([
    { id: 'C1', name: 'James Mulemwa', phone: '1234567890', email: 'james@test.com', status: 'Active', commission: 'K50.00', lastLoan: 'K5,000' },
    { id: 'C2', name: 'Sarah Phiri', phone: '1234567890', email: 'sarah@test.com', status: 'Pending', commission: 'K25.00', lastLoan: 'K2,000' },
    { id: 'C3', name: 'Alex Banda', phone: '0987654321', email: 'alex@test.com', status: 'Paid', commission: 'K15.00', lastLoan: 'K1,500' },
  ]);

  const toggleStatus = (id) => {
    setClients(prev => prev.map(c => {
      if (c.id !== id) return c;
      const states = ['Active', 'Pending', 'Paid'];
      const next = states[(states.indexOf(c.status) + 1) % states.length];
      return { ...c, status: next };
    }));
  };

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFilterClick = () => {
    alert("SYSTEM: Advanced Filter Engine Initialized.\n\nFilters Applied:\n- Referral Node: AG001\n- Date Range: Last 30 Days\n- Status: All Active Segments");
  };

  return (
    <div className="max-w-[1200px] mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <PageHeader 
        title="My Client Portfolio" 
        subtitle="Manage and track all borrowers referred by you" 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between group hover:border-blue-500 transition-all cursor-default">
           <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
                 <Users size={28} />
              </div>
              <div className="min-w-0">
                 <h3 className="text-2xl font-bold text-slate-900 tracking-tight leading-none mb-1.5">{clients.length}</h3>
                 <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none">Registered Clients</p>
              </div>
           </div>
           <TrendingUp size={24} className="text-emerald-500 opacity-60 ml-auto" />
        </div>

        <div className="bg-[#020617] p-8 rounded-[32px] text-white overflow-hidden relative shadow-2xl">
           <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-[80px] rounded-full" />
           <div className="relative z-10 flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-blue-400 flex items-center justify-center shadow-xl">
                 <TrendingUp size={28} />
              </div>
              <div className="min-w-0">
                 <h3 className="text-2xl font-bold text-white tracking-tight leading-none mb-1.5">K12,400</h3>
                 <p className="text-[10px] text-blue-400/60 font-bold uppercase tracking-wider leading-none">Capital Referred</p>
              </div>
           </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
           <Search size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" />
           <input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by client name..."
              className="w-full pl-14 pr-6 py-4 bg-white border border-slate-100 rounded-3xl text-[11px] font-bold uppercase tracking-wider focus:border-blue-500 outline-none shadow-sm transition-all"
           />
        </div>
        <button 
          onClick={handleFilterClick}
          className="px-8 py-4 bg-white border border-slate-100 rounded-3xl text-[10px] font-bold text-slate-400 uppercase tracking-wider hover:border-blue-600 hover:text-blue-600 transition-all flex items-center gap-2 group shadow-sm active:scale-95"
        >
           <Filter size={16} className="group-hover:text-blue-600" />
           <span>Advanced Filter</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
         {filteredClients.map(cl => (
            <div key={cl.id} className="bg-white rounded-[32px] md:rounded-[40px] border border-slate-100 p-6 md:p-8 hover:border-blue-500 hover:shadow-2xl transition-all group relative overflow-hidden flex flex-col justify-between cursor-pointer active:scale-[0.98]">
               <div className="flex items-start justify-between mb-6 md:mb-8 pointer-events-auto">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-300 group-hover:bg-[#020617] group-hover:text-white transition-all shadow-inner">
                     <Users size={24} className="md:size-28"/>
                  </div>
                  <StatusBadge status={cl.status} onClick={(e) => { e.stopPropagation(); toggleStatus(cl.id); }} />
               </div>
               
               <div onClick={() => alert(`Redirecting to client dashboard for ${cl.name}...`)}>
                  <h4 className="text-xl font-bold text-slate-900 tracking-tight leading-tight uppercase group-hover:text-blue-600 transition-colors mb-1">{cl.name}</h4>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider leading-none mb-6">Client ID: {cl.id}</p>
                  
                  <div className="space-y-3 pt-6 border-t border-slate-50">
                     <div className="flex items-center gap-3">
                        <Phone size={14} className="text-slate-300" />
                        <span className="text-[11px] font-bold text-slate-600 uppercase tracking-tight">{cl.phone}</span>
                     </div>
                     <div className="flex items-center gap-3">
                        <Mail size={14} className="text-slate-300" />
                        <span className="text-[11px] font-bold text-slate-400 lowercase">{cl.email}</span>
                     </div>
                  </div>
               </div>

               <div className="mt-8 flex items-center justify-between p-4 bg-slate-50/50 rounded-2xl border border-slate-100">
                  <div className="flex flex-col">
                     <span className="text-[11px] font-bold text-slate-900 uppercase leading-none">{cl.commission}</span>
                     <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider mt-1">Earnings</span>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); alert(`SECURE LOG: Exporting referral data for ${cl.name} to network ledger.`); }}
                    className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-300 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all active:scale-95 shadow-sm"
                  >
                     <ArrowUpRight size={18} />
                  </button>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
}
