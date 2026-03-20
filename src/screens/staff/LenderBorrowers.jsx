import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  UserPlus, 
  Search, 
  Eye, 
  Edit2, 
  Trash2, 
  Send, 
  ChevronRight, 
  AlertTriangle, 
  Shield, 
  Zap, 
  Phone, 
  Calendar, 
  Activity,
  Layers,
  Lock,
  Globe,
  Database,
  SearchCode,
  Fingerprint,
  Scan,
  ShieldCheck,
  TrendingDown,
  CheckCircle2,
  Mail,
  UserCheck
} from 'lucide-react';
import { mockBorrowers, mockLoans } from '../../data/mockData';
import { RiskBadge, Btn, PageHeader, EmptyState, ConfirmDialog } from '../../components/UI';
import Modal from '../../components/Modal';
import { useAuth } from '../../context/AuthContext';

const EMPTY_FORM = { name: '', nrc: '', phone: '', dob: '' };

export default function LenderBorrowers() {
  const navigate = useNavigate();
  const [borrowers, setBorrowers] = useState([...mockBorrowers]);
  const [search, setSearch]           = useState('');
  const [riskFilter, setRiskFilter]   = useState('ALL');
  const [addModal, setAddModal]       = useState(false);
  const [viewModal, setViewModal]     = useState(null);
  const [editModal, setEditModal]     = useState(null);
  const [shareModal, setShareModal]   = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [form, setForm]               = useState(EMPTY_FORM);
  const [errors, setErrors]           = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const { user } = useAuth();
  
  // Dev Override: Fully unlocked for development
  const isFree = false; 

  const filtered = borrowers.filter(b => {
    const matchSearch = b.name.toLowerCase().includes(search.toLowerCase()) || b.nrc.includes(search) || b.phone.includes(search);
    const matchRisk   = riskFilter === 'ALL' || b.risk === riskFilter;
    return matchSearch && matchRisk;
  });

  const validate = (f) => {
    const e = {};
    if (!f.name?.trim())  e.name  = 'Name required for node sync';
    if (!f.nrc?.trim())   e.nrc   = 'Valid NRC required';
    if (!f.phone?.trim()) e.phone = 'Mobile node required';
    if (!f.dob)          e.dob   = 'Birth date required';
    return e;
  };

  const handleAdd = (e) => {
    if(e) e.preventDefault();
    const e_res = validate(form);
    if (Object.keys(e_res).length) { setErrors(e_res); return; }
    
    setIsSubmitting(true);
    setTimeout(() => {
      const newB = {
        ...EMPTY_FORM, ...form,
        id: `B${Date.now()}`,
        risk: 'GREEN', totalLoans: 0, activeDefaults: 0, totalDefaults: 0,
        addedBy: user?.name || 'Lender', addedDate: new Date().toISOString().split('T')[0],
      };
      setBorrowers(prev => [newB, ...prev]);
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => {
        setAddModal(false);
        setShowSuccess(false);
        setForm(EMPTY_FORM);
      }, 2000);
    }, 1500);
  };

  const handleEdit = (e) => {
    if(e) e.preventDefault();
    const e_res = validate(form);
    if (Object.keys(e_res).length) { setErrors(e_res); return; }
    setIsSubmitting(true);
    setTimeout(() => {
      setBorrowers(prev => prev.map(b => b.id === editModal.id ? { ...b, ...form } : b));
      setIsSubmitting(false);
      setEditModal(null);
    }, 1200);
  };

  return (
    <div className="max-w-[1400px] mx-auto space-y-10 pb-20 animate-in fade-in duration-700 px-2 lg:px-4">
      {/* Immersive Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 bg-white p-8 md:p-12 rounded-[40px] border border-slate-100 shadow-sm relative overflow-hidden group">
        <div className="relative z-10 flex-1">
           <PageHeader 
             title="Borrower Ecosystem" 
             subtitle="Localized ledger for authorized entity and risk cluster management" 
           />
        </div>
        <button 
          onClick={() => setAddModal(true)}
          className="w-full lg:w-auto bg-[#020617] text-white px-10 py-5 rounded-[24px] font-bold text-[11px] uppercase tracking-wider hover:bg-blue-600 transition-all flex items-center justify-center gap-4 shadow-2xl active:scale-95 border-none cursor-pointer relative z-10 group"
        >
          <UserPlus size={20} className="group-hover:rotate-12 transition-transform" /> 
          Register New Entity
        </button>
        <div className="absolute top-0 right-0 w-64 h-full bg-blue-50/20 blur-[60px] rounded-full pointer-events-none" />
      </div>

      {/* Intelligence Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm hover:shadow-2xl transition-all group overflow-hidden relative">
           <div className="relative z-10 w-16 h-16 rounded-[24px] bg-blue-50 text-blue-600 flex items-center justify-center group-hover:rotate-12 transition-transform shadow-inner">
              <UserCheck size={28} strokeWidth={2.5} />
           </div>
           <div className="mt-6 relative z-10 text-left">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2 leading-none">Managed Cluster</p>
              <h3 className="text-3xl font-bold text-slate-950 tracking-tight uppercase">{borrowers.length} Entities</h3>
           </div>
           <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:scale-110 transition-transform">
              <Globe size={120} />
           </div>
        </div>
        <div className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm hover:shadow-2xl transition-all group overflow-hidden relative">
           <div className="relative z-10 w-16 h-16 rounded-[24px] bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:-rotate-12 transition-transform shadow-inner">
              <ShieldCheck size={28} strokeWidth={2.5} />
           </div>
           <div className="mt-6 relative z-10 text-left">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2 leading-none">Healthy Streams</p>
              <h3 className="text-3xl font-bold text-slate-950 tracking-tight uppercase">{((borrowers.filter(b=>b.risk==='GREEN').length / borrowers.length)*100).toFixed(0)}% Growth</h3>
           </div>
        </div>
        <div className="bg-[#020617] rounded-[40px] p-8 text-white shadow-2xl flex items-center group overflow-hidden relative border-l-8 border-l-red-600">
           <div className="absolute inset-x-0 bottom-0 h-1/2 bg-red-600/10 blur-[40px]"></div>
           <div className="relative z-10 w-16 h-16 rounded-[24px] bg-white/5 border border-white/10 text-red-500 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl">
              <AlertTriangle size={28} strokeWidth={2.5} />
           </div>
           <div className="ml-6 relative z-10">
              <p className="text-[10px] text-red-400/60 font-bold uppercase tracking-wider mb-1 leading-none">Risk Flagged</p>
              <h3 className="text-3xl font-bold text-white tracking-tight leading-none">{borrowers.filter(b=>b.risk==='RED').length} Incidents</h3>
           </div>
        </div>
      </div>

      {/* Control Strip */}
      <div className="flex flex-col xl:flex-row gap-6">
        <div className="flex-1 relative group">
          <Search size={22} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
          <input 
            value={search} onChange={e => setSearch(e.target.value)} 
            placeholder="Search Target ID, NRC or Phone Node..."
            className="w-full pl-16 pr-10 py-6 bg-white border border-slate-100 rounded-[28px] text-[12px] font-bold uppercase tracking-wider focus:border-blue-600 outline-none transition-all shadow-xl shadow-slate-200/50" 
          />
        </div>
        <div className="flex bg-white p-2.5 rounded-[32px] shadow-xl shadow-slate-200/50 border border-slate-50 overflow-x-auto no-scrollbar">
           {['ALL', 'GREEN', 'AMBER', 'RED'].map((r) => (
             <button 
               key={r}
               onClick={() => setRiskFilter(r)}
               className={`px-10 py-4 rounded-[22px] text-[10px] font-bold uppercase tracking-wider transition-all active:scale-95 whitespace-nowrap ${riskFilter === r ? 'bg-[#020617] text-white shadow-xl' : 'text-slate-400 hover:text-blue-600'}`}
             >
               {r === 'ALL' ? 'Total Sync' : r}
             </button>
           ))}
        </div>
      </div>

      {/* Entity Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map(b => (
          <div key={b.id} className="bg-white rounded-[44px] border border-slate-50 shadow-sm p-8 md:p-10 hover:border-blue-600 hover:shadow-2xl transition-all group relative overflow-hidden flex flex-col justify-between h-full cursor-pointer" onClick={()=>setViewModal(b)}>
             <div className="mb-8 relative z-10">
                <div className="flex items-start justify-between mb-8">
                   <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-[24px] bg-slate-50 text-slate-300 group-hover:bg-[#020617] group-hover:text-blue-400 transition-all shadow-inner border border-slate-100 flex items-center justify-center">
                        <Scan size={32} strokeWidth={2.5} />
                      </div>
                      <div className="min-w-0">
                         <h4 className="text-[20px] font-bold text-slate-950 uppercase tracking-tight leading-tight group-hover:text-blue-600 transition-colors truncate pr-4">{b.name}</h4>
                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-2 opacity-80">NRC: {b.nrc}</p>
                      </div>
                   </div>
                   <RiskBadge risk={b.risk} />
                </div>

                <div className="grid grid-cols-2 gap-4 text-center bg-slate-50/50 p-6 rounded-[32px] border border-slate-50 relative overflow-hidden group/stats">
                   <div className="absolute inset-0 bg-blue-600/5 translate-x-full group-hover/stats:translate-x-0 transition-transform duration-700"></div>
                   <div className="relative z-10">
                      <p className="text-3xl font-bold text-slate-950 tracking-tight leading-none">{b.totalLoans}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase mt-2 leading-none tracking-wider">Active Assets</p>
                   </div>
                   <div className="relative z-10 border-l border-slate-100">
                      <p className={`text-3xl font-bold tracking-tight leading-none ${b.totalDefaults > 0 ? 'text-red-600' : 'text-slate-950'}`}>{b.totalDefaults}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase mt-2 leading-none tracking-wider">Risk Flags</p>
                   </div>
                </div>
             </div>

             <div className="flex gap-4 relative z-10">
                <button 
                   onClick={(e) => { e.stopPropagation(); setViewModal(b); }}
                   className="flex-[2] py-5 bg-[#020617] text-white rounded-[24px] text-[10px] font-bold uppercase tracking-wider active:scale-95 transition-all hover:bg-blue-600 shadow-xl border-none cursor-pointer"
                >
                   Full profile
                </button>
                <button 
                   onClick={(e) => { e.stopPropagation(); setShareModal(b); }}
                   className="w-16 h-16 rounded-[24px] bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center active:scale-95 transition-all hover:bg-blue-600 hover:text-white shadow-inner border-none cursor-pointer"
                >
                   <Send size={22} strokeWidth={2.5} />
                </button>
                <button 
                   onClick={(e) => { e.stopPropagation(); setEditModal(b); setForm({ name: b.name, nrc: b.nrc, phone: b.phone, dob: b.dob }); }}
                   className="w-16 h-16 rounded-[24px] bg-slate-50 text-slate-400 border border-slate-100 flex items-center justify-center active:scale-95 transition-all hover:bg-amber-500 hover:text-white border-none cursor-pointer"
                >
                   <Edit2 size={20} strokeWidth={2.5} />
                </button>
             </div>
             <div className="absolute right-0 top-0 w-32 h-full bg-blue-600/5 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
        ))}
      </div>

      {/* Registration Modal */}
      <Modal isOpen={addModal} onClose={() => !isSubmitting && setAddModal(false)} title="Register Node Entity" size="md">
         {showSuccess ? (
            <div className="py-20 flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
               <div className="w-24 h-24 rounded-[32px] bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-xl shadow-emerald-500/10 mb-8">
                  <CheckCircle2 size={56} strokeWidth={2.5} />
               </div>
               <h3 className="text-2xl font-bold text-slate-950 uppercase tracking-tight">Entity Synchronized</h3>
               <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mt-3 max-w-xs">New borrower node has been successfully integrated into the central governance registry.</p>
            </div>
         ) : (
           <form onSubmit={handleAdd} className="space-y-6 pb-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1 leading-none">Legal Identifier Name</label>
                    <input className={`w-full px-6 py-4 border-2 rounded-[20px] text-[13px] font-bold uppercase tracking-wider outline-none transition-all ${errors.name ? 'border-red-500 bg-red-50/20' : 'border-slate-100 bg-slate-50 focus:border-blue-600 focus:bg-white'}`} value={form.name} onChange={e=>setForm({...form, name: e.target.value})} placeholder="FULL LEGAL NAME" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1 leading-none">Central NRC Node</label>
                    <input className={`w-full px-6 py-4 border-2 rounded-[20px] text-[13px] font-bold uppercase tracking-wider outline-none transition-all ${errors.nrc ? 'border-red-500 bg-red-50/20' : 'border-slate-100 bg-slate-50 focus:border-blue-600 focus:bg-white'}`} value={form.nrc} onChange={e=>setForm({...form, nrc: e.target.value})} placeholder="000000/00/1" />
                 </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1 leading-none">Mobile Network Hub</label>
                    <input className={`w-full px-6 py-4 border-2 rounded-[20px] text-[13px] font-bold uppercase tracking-wider outline-none transition-all ${errors.phone ? 'border-red-500 bg-red-50/20' : 'border-slate-100 bg-slate-50 focus:border-blue-600 focus:bg-white'}`} value={form.phone} onChange={e=>setForm({...form, phone: e.target.value})} placeholder="+260 9XX XXX" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1 leading-none">Entity Inception Date</label>
                    <input type="date" className={`w-full px-6 py-4 border-2 rounded-[20px] text-[13px] font-bold uppercase tracking-wider outline-none transition-all ${errors.dob ? 'border-red-500 bg-red-50/20' : 'border-slate-100 bg-slate-50 focus:border-blue-600 focus:bg-white'}`} value={form.dob} onChange={e=>setForm({...form, dob: e.target.value})} />
                 </div>
              </div>
              <div className="flex gap-4 pt-4">
                 <button type="submit" disabled={isSubmitting} className="flex-[2] py-5 bg-blue-600 text-white rounded-[24px] font-bold text-[11px] uppercase tracking-wider shadow-2xl shadow-blue-600/30 active:scale-95 transition-all text-center border-none cursor-pointer flex items-center justify-center gap-3">
                    {isSubmitting ? (
                      <>
                        <Activity size={18} className="animate-spin" />
                        Synchronizing...
                      </>
                    ) : 'Register Identity'}
                 </button>
                 <button type="button" onClick={()=>setAddModal(false)} className="flex-1 py-5 bg-slate-100 text-slate-400 rounded-[24px] text-[10px] font-bold uppercase tracking-wider hover:bg-slate-200 transition-all border-none cursor-pointer">Abort</button>
              </div>
           </form>
         )}
      </Modal>

      {/* Edit Modal */}
      <Modal isOpen={!!editModal} onClose={() => !isSubmitting && setEditModal(null)} title="Update profile Matrix" size="md">
         <form onSubmit={handleEdit} className="space-y-6 pb-2">
            <div className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 space-y-6">
               <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1 leading-none">Authorized Name</label>
                  <input className="w-full px-6 py-4 border-2 border-slate-100 bg-white rounded-[20px] text-[13px] font-bold uppercase tracking-wider focus:border-blue-600 outline-none transition-all" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} />
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1 leading-none">Phone Node</label>
                     <input className="w-full px-6 py-4 border-2 border-slate-100 bg-white rounded-[20px] text-[13px] font-bold uppercase tracking-wider focus:border-blue-600 outline-none transition-all" value={form.phone} onChange={e=>setForm({...form, phone: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1 leading-none">NRC Identifier</label>
                     <input className="w-full px-6 py-4 border-2 border-slate-100 bg-white rounded-[20px] text-[13px] font-bold uppercase tracking-wider focus:border-blue-600 outline-none transition-all" value={form.nrc} onChange={e=>setForm({...form, nrc: e.target.value})} />
                  </div>
               </div>
            </div>
            <div className="flex gap-4 pt-4">
               <button type="submit" disabled={isSubmitting} className="flex-[2] py-5 bg-amber-500 text-white rounded-[24px] font-bold text-[11px] uppercase tracking-wider shadow-2xl shadow-amber-500/30 active:scale-95 transition-all text-center border-none cursor-pointer flex items-center justify-center gap-3">
                  {isSubmitting ? <Activity size={18} className="animate-spin" /> : 'Apply Updates'}
               </button>
               <button type="button" onClick={()=>setEditModal(null)} className="flex-1 py-5 bg-slate-100 text-slate-400 rounded-[24px] text-[10px] font-bold uppercase tracking-wider hover:bg-slate-200 transition-all border-none cursor-pointer">Discard</button>
            </div>
         </form>
      </Modal>

      {/* Intelligence Profile View */}
      <Modal isOpen={!!viewModal} onClose={() => setViewModal(null)} title="Intelligence Profile • Identity profile" size="lg">
        {viewModal && (() => {
          const loans = mockLoans.filter(l => l.borrowerId === viewModal.id);
          const hasDefaults = viewModal.totalDefaults > 0;
          
          return (
            <div className="space-y-8 pb-4">
              <div className="relative p-12 bg-[#020617] rounded-[44px] text-white overflow-hidden shadow-2xl flex flex-col md:flex-row items-center gap-10">
                 <div className="absolute inset-x-0 bottom-0 h-1/2 bg-blue-600/10 blur-[60px]" />
                 <div className="relative z-10 w-24 h-24 rounded-[32px] bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 font-bold text-3xl shadow-2xl">
                    {viewModal.name.split(' ').map(n=>n[0]).join('').slice(0,2)}
                 </div>
                 <div className="relative z-10 flex-1 text-center md:text-left">
                    <h3 className="text-3xl font-bold uppercase tracking-tight mb-2">{viewModal.name}</h3>
                    <p className="text-blue-400 text-[10px] font-bold uppercase tracking-wider mb-6">{viewModal.nrc} • GLOBAL UNIT</p>
                    <RiskBadge risk={viewModal.risk} />
                 </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                 {[
                   { icon: Activity, label: 'Asset Stream', value: loans.filter(l=>l.status!=='paid').length, color: 'text-blue-600' },
                   { icon: AlertTriangle, label: 'Risk Flags', value: viewModal.totalDefaults, color: 'text-rose-500' },
                   { icon: Calendar, label: 'Birth Protocol', value: viewModal.dob, color: 'text-slate-400' },
                   { icon: Layers, label: 'Registry Date', value: viewModal.addedDate || '2025', color: 'text-slate-400' },
                 ].map((item, i) => (
                   <div key={i} className="flex flex-col gap-2 p-6 bg-white rounded-[32px] border border-slate-100 text-center shadow-sm hover:border-blue-600 transition-all group">
                      <div className="flex items-center justify-center gap-2 mb-1">
                         <item.icon size={12} className={item.color} />
                         <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{item.label}</p>
                      </div>
                      <p className={`text-xl font-bold ${item.label.includes('Risk') && item.value > 0 ? 'text-rose-600' : 'text-slate-900'}`}>{item.value}</p>
                   </div>
                 ))}
              </div>

              <div className="p-10 bg-[#020617] rounded-[44px] text-white relative overflow-hidden shadow-2xl text-center group">
                 <div className="absolute inset-0 bg-blue-600/5 blur-[40px]"></div>
                 <p className="text-[11px] font-bold text-blue-400 uppercase tracking-wider mb-4 flex items-center justify-center gap-3">
                    <Database size={16} /> Asset Historical Stream
                 </p>
                 <div className="space-y-4 relative z-10">
                    {loans.length === 0 ? (
                       <p className="text-[12px] font-bold uppercase tracking-wider opacity-40">Zero active assets found for this identity</p>
                    ) : (
                       loans.map(loan => (
                          <div key={loan.id} className="flex items-center justify-between p-6 bg-white/5 rounded-[24px] border border-white/5 hover:bg-white/10 transition-all group/loan">
                             <div className="text-left">
                                <p className="text-xl font-bold leading-none mb-1">K{loan.amount.toLocaleString()}</p>
                                <p className="text-[9px] font-bold text-blue-400/60 uppercase tracking-wider">{loan.loanType} • ID: {loan.id}</p>
                             </div>
                             <div className={`px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-wider shadow-xl ${
                                loan.status === 'active' ? 'bg-blue-500 text-white' :
                                loan.status === 'defaulted' ? 'bg-red-500 text-white' :
                                'bg-emerald-500 text-white'
                             }`}>
                                {loan.status}
                             </div>
                          </div>
                       ))
                    )}
                 </div>
              </div>

              <div className="flex justify-center pt-4">
                 <button className="px-12 py-5 bg-slate-100 text-slate-400 rounded-[24px] text-[11px] font-bold uppercase tracking-wider hover:bg-slate-900 hover:text-white transition-all shadow-xl active:scale-95 border-none cursor-pointer" onClick={() => setViewModal(null)}>Discard File</button>
              </div>
            </div>
          );
        })()}
      </Modal>

      <Modal isOpen={!!shareModal} onClose={() => setShareModal(null)} title="Secure Credential Stream">
         <div className="space-y-8 text-center px-6 py-4">
            <div className="w-24 h-24 bg-blue-50 rounded-[32px] flex items-center justify-center text-blue-600 mx-auto group-hover:scale-110 transition-transform shadow-inner">
               <Send size={40} strokeWidth={2.5} />
            </div>
            <div>
               <h4 className="text-xl font-bold text-slate-950 uppercase tracking-tight">Transmit Auth Nodes?</h4>
               <p className="text-[11px] text-slate-400 font-bold mt-3 leading-relaxed uppercase tracking-wider opacity-80">
                  Initializing secure channel to transmit encrypted credentials for <span className="text-blue-600">{shareModal?.name}</span> to: 
                  <br/><span className="text-[#020617] font-bold block mt-2 text-sm">{shareModal?.phone}</span>
               </p>
            </div>
            <div className="flex gap-4 pt-4">
               <button 
                  onClick={() => { alert(`PROTOCOL SUCCESS: Credentials transmitted to node ${shareModal?.phone} via secure SMS gateway.`); setShareModal(null); }} 
                  className="flex-[2] py-5 bg-[#020617] text-white rounded-[24px] text-[10px] font-bold uppercase tracking-wider shadow-2xl active:scale-95 transition-all border-none cursor-pointer"
               >
                  Authorize Now
               </button>
               <button onClick={()=>setShareModal(null)} className="flex-1 py-5 bg-slate-50 text-slate-400 rounded-[24px] text-[10px] font-bold uppercase tracking-wider border-none cursor-pointer">Abort</button>
            </div>
         </div>
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={() => { setBorrowers(prev => prev.filter(b => b.id !== deleteConfirm.id)); setDeleteConfirm(null); }}
        title="Purge Entity Node?"
        message={`Warning: This will permanently remove ${deleteConfirm?.name} from your localized ledger. All associated credit stream references will be archived. Are you certain?`}
        confirmLabel="De-Register Entity"
        isDanger
      />
    </div>
  );
}
