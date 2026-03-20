import React, { useState } from 'react';
import { Camera, FileText, CheckCircle2, AlertCircle, Upload, ArrowUpRight } from 'lucide-react';
import { PageHeader } from '../../components/UI';

export default function BorrowerCollateral() {
  const [uploads, setUploads] = useState([
    { id: 1, name: 'Toyota Vitz 2012 Logbook', status: 'verified', date: '2026-01-10', type: 'PDF' },
    { id: 2, name: 'White Card (NRC)', status: 'warning', date: '2026-03-01', type: 'JPG', note: 'Expiring soon' },
  ]);

  return (
    <div className="max-w-[1000px] mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <PageHeader 
        title="Collateral & Documents" 
        subtitle="Manage assets and legal documents for your loans" 
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Upload Card */}
        <div 
          onClick={() => alert('INITIALIZING SECURE UPLOADER: Select document node to initiate encrypted asset stream.')}
          className="bg-white p-6 rounded-[28px] border-2 border-dashed border-slate-100 flex flex-col items-center justify-center text-center group hover:border-blue-500 hover:bg-blue-50/20 transition-all cursor-pointer h-full min-h-[160px]"
        >
           <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
              <Camera size={24} />
           </div>
           <h3 className="text-[12px] font-bold text-slate-900 uppercase tracking-tight mb-1">Upload New Asset</h3>
           <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider max-w-[180px]">Drag photos or legal docs here</p>
        </div>

        {/* Status Card */}
        <div className="bg-[#020617] p-6 rounded-[28px] text-white overflow-hidden relative shadow-2xl flex flex-col justify-center min-h-[160px]">
           <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/20 blur-[50px] rounded-full" />
           <div className="relative z-10 w-full">
              <div className="flex items-center gap-2 mb-3">
                 <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                 <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider">Verification Active</p>
              </div>
              <h3 className="text-[16px] font-bold uppercase tracking-tight mb-1">Network Safety <span className="text-blue-500 text-lg">92%</span></h3>
              <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider leading-relaxed">Encrypted asset storage across lender network.</p>
           </div>
        </div>
      </div>

      <div className="space-y-4">
         <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-2">Your Verified Assets</h4>
         <div className="grid grid-cols-1 gap-3">
            {uploads.map(doc => (
               <div key={doc.id} className="bg-white p-5 rounded-3xl border border-slate-100 flex items-center justify-between group hover:border-blue-500 transition-all">
                  <div className="flex items-center gap-4">
                     <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${doc.status === 'verified' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                        <FileText size={20} />
                     </div>
                     <div>
                        <h5 className="text-[13px] font-bold text-slate-900 uppercase tracking-tight leading-none mb-1.5">{doc.name}</h5>
                        <div className="flex items-center gap-2">
                           <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{doc.type} • {doc.date}</span>
                        </div>
                     </div>
                  </div>
                  <div className="flex items-center gap-4">
                     {doc.status === 'verified' ? (
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-full">
                           <CheckCircle2 size={12} />
                           <span className="text-[9px] font-bold uppercase tracking-wider">Verified</span>
                        </div>
                     ) : (
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 text-amber-600 rounded-full">
                           <AlertCircle size={12} />
                           <span className="text-[9px] font-bold uppercase tracking-wider">{doc.note}</span>
                        </div>
                     )}
                     <button 
                        onClick={() => alert(`OPENING SECURE VIEWER: Authorized record for ${doc.name} (ID: ${doc.id}). Hash verified.`)}
                        className="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:bg-blue-600 hover:text-white transition-all border-none cursor-pointer active:scale-95"
                      >
                        <ArrowUpRight size={18} />
                     </button>
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
}
