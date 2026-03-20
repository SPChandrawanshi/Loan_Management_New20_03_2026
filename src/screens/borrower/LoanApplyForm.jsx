import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CreditCard, Calendar, FileText, MapPin, 
  MessageCircle, Building, Info, ChevronRight, ChevronLeft, CheckCircle
} from 'lucide-react';

export default function LoanApplyForm() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    amount: '',
    duration: 1,
    description: '',
    method: 'cash',
    address: '',
    whatsapp: '',
    bankName: '',
    accountNumber: '',
    accountName: '',
  });

  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-4 text-center space-y-8 animate-in zoom-in-95 duration-700">
        <div className="w-24 h-24 rounded-[40px] bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-2xl shadow-emerald-500/20 animate-bounce">
           <CheckCircle size={48} strokeWidth={3} />
        </div>
        <div className="space-y-4">
           <h2 className="text-4xl font-bold text-[#020617] uppercase tracking-tight leading-none">Application Submitted!</h2>
           <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider max-w-sm mx-auto leading-loose">
              Your loan application has been received and is being processed. Admin verification is in progress.
           </p>
        </div>
        <button 
          onClick={() => navigate('/borrower/dashboard')}
          className="px-12 py-5 bg-[#020617] text-white rounded-[24px] font-bold text-[12px] uppercase tracking-wider hover:bg-emerald-600 transition-all shadow-2xl active:scale-95 border-none cursor-pointer"
        >
           Go Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      {/* Stepper */}
      <div className="flex items-center justify-between mb-12 relative px-4">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0" />
        {[1, 2, 3].map(s => (
          <div key={s} className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all shadow-sm ${
            step === s ? 'bg-blue-600 text-white scale-110' : 
            step > s ? 'bg-green-500 text-white' : 'bg-white text-gray-400 border border-gray-100'
          }`}>
            {step > s ? <CheckCircle size={18} /> : s}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-blue-900/5 p-8 md:p-12">
        {step === 1 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-2">Loan Details</h2>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">How much do you need?</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Amount Requested ($)</label>
                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
                  <input 
                    type="number" 
                    placeholder="0.00" 
                    value={form.amount} 
                    onChange={e => update('amount', e.target.value)}
                    className="w-full pl-10 pr-6 py-4 bg-gray-50 border-none rounded-2xl text-lg font-bold focus:ring-4 focus:ring-blue-500/10 outline-none transition-all cursor-text text-slate-950" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Duration (Months: 1-12)</label>
                <div className="flex items-center gap-4">
                  <input type="range" min="1" max="12" value={form.duration} onChange={e => update('duration', e.target.value)}
                    className="flex-1 h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                  <span className="w-12 text-center font-bold text-blue-600">{form.duration}m</span>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Why do you need this loan?</label>
                <textarea 
                  rows="3" 
                  placeholder="Description..." 
                  value={form.description} 
                  onChange={e => update('description', e.target.value)}
                  className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/10 outline-none transition-all cursor-text text-slate-950" 
                />
              </div>
            </div>

            <button 
              onClick={() => {
                if (!form.amount || parseFloat(form.amount) <= 0) {
                  alert('REGISTRATION ERROR: Please input a valid capital amount to initialize this loan stream.');
                  return;
                }
                setStep(2);
              }}
              className="w-full py-5 bg-blue-600 text-white rounded-[24px] font-bold text-[12px] uppercase tracking-wider shadow-2xl shadow-blue-200 hover:bg-[#020617] transition-all active:scale-95 flex items-center justify-center gap-3 border-none cursor-pointer group"
            >
              Next Step <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-2">Disbursement Method</h2>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">How should we send the money?</p>
            </div>

            <div className="flex p-1 bg-gray-100 rounded-2xl">
               <button onClick={() => update('method', 'cash')}
                 className={`flex-1 py-3 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border-none ${form.method === 'cash' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400 bg-transparent'}`}>
                 Cash Delivery
               </button>
               <button onClick={() => update('method', 'wire')}
                 className={`flex-1 py-3 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border-none ${form.method === 'wire' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400 bg-transparent'}`}>
                 Wire Transfer
               </button>
            </div>

            <div className="space-y-6">
              {form.method === 'cash' ? (
                <>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Delivery Address</label>
                    <input type="text" placeholder="House No, Street, City" value={form.address} onChange={e => update('address', e.target.value)}
                      className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/10 outline-none transition-all cursor-text text-slate-950" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">WhatsApp Contact</label>
                    <input type="tel" placeholder="+123..." value={form.whatsapp} onChange={e => update('whatsapp', e.target.value)}
                      className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/10 outline-none transition-all cursor-text text-slate-950" />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Bank Name</label>
                    <input type="text" placeholder="e.g. Chase" value={form.bankName} onChange={e => update('bankName', e.target.value)}
                      className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/10 outline-none transition-all cursor-text text-slate-950" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Account (CLABE)</label>
                      <input type="text" placeholder="Account #" value={form.accountNumber} onChange={e => update('accountNumber', e.target.value)}
                        className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/10 outline-none transition-all cursor-text text-slate-950" />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Account Name</label>
                      <input type="text" placeholder="Full Name" value={form.accountName} onChange={e => update('accountName', e.target.value)}
                        className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/10 outline-none transition-all cursor-text text-slate-950" />
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setStep(1)}
                className="w-1/3 py-5 bg-slate-100 text-slate-400 rounded-[24px] font-bold text-[11px] uppercase tracking-wider hover:text-slate-900 transition-all active:scale-95 flex items-center justify-center gap-2 border-none cursor-pointer"
              >
                <ChevronLeft size={18} /> Back
              </button>
              <button 
                onClick={() => {
                  const isCash = form.method === 'cash';
                  if (isCash ? !form.address : (!form.bankName || !form.accountNumber)) {
                    alert('VALIDATION ERROR: Please complete the disbursement details to proceed.');
                    return;
                  }
                  setStep(3);
                }}
                className="flex-[2] py-5 bg-blue-600 text-white rounded-[24px] font-bold text-[11px] uppercase tracking-wider shadow-2xl shadow-blue-200 hover:bg-[#020617] transition-all active:scale-95 flex items-center justify-center gap-3 border-none cursor-pointer group"
              >
                Review <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500 text-center">
            <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mx-auto mb-6">
              <Info size={40} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-2">Review Application</h2>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Almost there!</p>
            </div>

            <div className="bg-gray-50 rounded-3xl p-6 text-left space-y-4">
               <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Requested Amount</span>
                  <span className="text-lg font-bold text-gray-900">${form.amount}</span>
               </div>
               <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Initiation Fee (1%)</span>
                  <span className="text-sm font-bold text-gray-600">${fees.initiation}</span>
               </div>
               <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Method Fee (2%)</span>
                  <span className="text-sm font-bold text-gray-600">${fees.delivery}</span>
               </div>
               <div className="flex justify-between items-center pt-2">
                  <span className="text-[11px] font-bold text-gray-900 uppercase tracking-wider">Total Fees Due</span>
                  <span className="text-lg font-bold text-blue-600">${fees.total}</span>
               </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setStep(2)}
                className="w-1/3 py-5 bg-slate-100 text-slate-400 rounded-[24px] font-bold text-[11px] uppercase tracking-wider hover:text-slate-900 transition-all active:scale-95 border-none cursor-pointer"
              >
                Edit
              </button>
              <button 
                onClick={() => setSubmitted(true)}
                className="flex-[2] py-5 bg-[#020617] text-white rounded-[24px] font-bold text-[11px] uppercase tracking-wider shadow-2xl hover:bg-emerald-600 transition-all active:scale-95 border-none cursor-pointer"
              >
                Submit Application
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
