import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CreditCard, Calendar, FileText, MapPin, 
  MessageCircle, Building, Info, ChevronRight, ChevronLeft, CheckCircle
} from 'lucide-react';
import api from '../../api/axios';

const LOAN_AMOUNT_OPTIONS = [
  { value: 25000, label: 'K25,000' },
  { value: 50000, label: 'K50,000' },
  { value: 75000, label: 'K75,000' },
  { value: 100000, label: 'K100,000' },
  { value: 150000, label: 'K150,000' },
  { value: 200000, label: 'K200,000' },
  { value: 250000, label: 'K250,000' },
  { value: 300000, label: 'K300,000' },
  { value: 400000, label: 'K400,000' },
  { value: 500000, label: 'K500,000' },
  { value: 750000, label: 'K750,000' },
  { value: 1000000, label: 'K1,000,000' },
];

const LOAN_DURATION_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 18, 24, 30, 36, 48, 60].map((m) => ({
  value: m,
  label: `${m} month${m === 1 ? '' : 's'}`,
}));

const FEE_PCT_OPTIONS = [0, 0.5, 1, 1.5, 2, 2.5, 3];

const selectClass =
  'w-full px-4 py-3.5 bg-[#0d1117] border-2 border-[#30363d] rounded-2xl text-[11px] font-bold text-white outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 cursor-pointer';

export default function LoanApplyForm() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    amount: '300000',
    duration: 9,
    initiationFeePercent: 1,
    methodFeePercent: 2,
    description: '',
    method: 'cash',
    address: '',
    whatsapp: '',
    bankName: '',
    accountNumber: '',
    accountName: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-4 text-center space-y-8 animate-in zoom-in-95 duration-700">
        <div className="w-24 h-24 rounded-2xl bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-2xl shadow-emerald-500/20 animate-bounce">
           <CheckCircle size={48} strokeWidth={3} />
        </div>
        <div className="space-y-4">
           <h2 className="text-[12px] font-bold text-white uppercase tracking-tight leading-none">Application Submitted!</h2>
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
            step > s ? 'bg-green-500 text-white' : 'bg-[#161b22] text-gray-400 border border-gray-100'
          }`}>
            {step > s ? <CheckCircle size={18} /> : s}
          </div>
        ))}
      </div>

      <div className="bg-[#161b22] rounded-3xl border border-gray-100 shadow-xl shadow-blue-900/5 p-5 md:p-12">
        {step === 1 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-[13px] font-bold text-white tracking-tight mb-2">Loan Details</h2>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">How much do you need?</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">
                  Requested amount (choose one)
                </label>
                <select
                  value={form.amount}
                  onChange={(e) => update('amount', e.target.value)}
                  className={selectClass}
                >
                  {LOAN_AMOUNT_OPTIONS.map(({ value, label }) => (
                    <option key={value} value={String(value)} className="bg-[#0d1117] text-white">
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">
                  Duration (choose one)
                </label>
                <select
                  value={form.duration}
                  onChange={(e) => update('duration', Number(e.target.value))}
                  className={selectClass}
                >
                  {LOAN_DURATION_OPTIONS.map(({ value, label }) => (
                    <option key={value} value={value} className="bg-[#0d1117] text-white">
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Why do you need this loan?</label>
                <textarea 
                  rows="3" 
                  placeholder="Description..." 
                  value={form.description} 
                  onChange={e => update('description', e.target.value)}
                  className="w-full px-6 py-4 bg-[#0d1117] border-2 border-transparent rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500/50 focus:bg-[#161b22] outline-none transition-all cursor-text text-white" 
                />
              </div>
            </div>

            <button 
              onClick={() => {
                if (!form.amount || parseFloat(form.amount) <= 0) {
                  alert('Please choose a loan amount.');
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
              <h2 className="text-[13px] font-bold text-white tracking-tight mb-2">Disbursement Method</h2>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">How should we send the money?</p>
            </div>

            <div className="flex p-1 bg-gray-100 rounded-2xl">
               <button onClick={() => update('method', 'cash')}
                 className={`flex-1 py-3 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border-none ${form.method === 'cash' ? 'bg-[#161b22] text-blue-600 shadow-sm' : 'text-gray-400 bg-transparent'}`}>
                 Cash Delivery
               </button>
               <button onClick={() => update('method', 'wire')}
                 className={`flex-1 py-3 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border-none ${form.method === 'wire' ? 'bg-[#161b22] text-blue-600 shadow-sm' : 'text-gray-400 bg-transparent'}`}>
                 Wire Transfer
               </button>
            </div>

            <div className="space-y-6">
              {form.method === 'cash' ? (
                <>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Delivery Address</label>
                    <input type="text" placeholder="House No, Street, City" value={form.address} onChange={e => update('address', e.target.value)}
                      className="w-full px-6 py-4 bg-[#0d1117] border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/10 outline-none transition-all cursor-text text-white" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">WhatsApp Contact</label>
                    <input type="tel" placeholder="+123..." value={form.whatsapp} onChange={e => update('whatsapp', e.target.value)}
                      className="w-full px-6 py-4 bg-[#0d1117] border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/10 outline-none transition-all cursor-text text-white" />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Bank Name</label>
                    <input type="text" placeholder="e.g. Chase" value={form.bankName} onChange={e => update('bankName', e.target.value)}
                      className="w-full px-6 py-4 bg-[#0d1117] border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/10 outline-none transition-all cursor-text text-white" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Account (CLABE)</label>
                      <input type="text" placeholder="Account #" value={form.accountNumber} onChange={e => update('accountNumber', e.target.value)}
                        className="w-full px-6 py-4 bg-[#0d1117] border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/10 outline-none transition-all cursor-text text-white" />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Account Name</label>
                      <input type="text" placeholder="Full Name" value={form.accountName} onChange={e => update('accountName', e.target.value)}
                        className="w-full px-6 py-4 bg-[#0d1117] border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/10 outline-none transition-all cursor-text text-white" />
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setStep(1)}
                className="w-1/3 py-5 bg-[#1c2128] text-slate-400 rounded-[24px] font-bold text-[11px] uppercase tracking-wider hover:text-slate-900 transition-all active:scale-95 flex items-center justify-center gap-2 border-none cursor-pointer"
              >
                <ChevronLeft size={18} /> Back
              </button>
              <button 
                onClick={() => {
                  const isCash = form.method === 'cash';
                  if (isCash ? !form.address : (!form.bankName || !form.accountNumber)) {
                    alert('Please complete the disbursement details to proceed.');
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
              <h2 className="text-[13px] font-bold text-white tracking-tight mb-2">Review Application</h2>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Almost there!</p>
            </div>
            
            {(() => {
              const amt = parseFloat(form.amount) || 0;
              const initPct = Number(form.initiationFeePercent) || 0;
              const methodPct = Number(form.methodFeePercent) || 0;
              const initiation = amt * (initPct / 100);
              const methodFee = amt * (methodPct / 100);
              const totalFees = initiation + methodFee;
              return (
                <div className="bg-[#0d1117] rounded-3xl p-6 text-left space-y-4 border border-[#30363d]">
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                    Adjust below — only listed options. Total fees update automatically.
                  </p>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-[#30363d]">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider shrink-0">
                      Requested amount
                    </span>
                    <select
                      value={form.amount}
                      onChange={(e) => update('amount', e.target.value)}
                      className={`${selectClass} sm:max-w-[220px]`}
                    >
                      {LOAN_AMOUNT_OPTIONS.map(({ value, label }) => (
                        <option key={value} value={String(value)} className="bg-[#0d1117]">
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-[#30363d]">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider shrink-0">
                      Duration
                    </span>
                    <select
                      value={form.duration}
                      onChange={(e) => update('duration', Number(e.target.value))}
                      className={`${selectClass} sm:max-w-[220px]`}
                    >
                      {LOAN_DURATION_OPTIONS.map(({ value, label }) => (
                        <option key={value} value={value} className="bg-[#0d1117]">
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-[#30363d]">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider shrink-0">
                      Initiation fee
                    </span>
                    <select
                      value={form.initiationFeePercent}
                      onChange={(e) => update('initiationFeePercent', Number(e.target.value))}
                      className={`${selectClass} sm:max-w-[220px]`}
                    >
                      {FEE_PCT_OPTIONS.map((p) => (
                        <option key={p} value={p} className="bg-[#0d1117]">
                          {p}% of principal
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-[#30363d]">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider shrink-0">
                      Method / delivery fee
                    </span>
                    <select
                      value={form.methodFeePercent}
                      onChange={(e) => update('methodFeePercent', Number(e.target.value))}
                      className={`${selectClass} sm:max-w-[220px]`}
                    >
                      {FEE_PCT_OPTIONS.map((p) => (
                        <option key={p} value={p} className="bg-[#0d1117]">
                          {p}% of principal
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="rounded-2xl bg-[#161b22] border border-[#30363d] px-4 py-3 space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase">
                      <span>Initiation ({initPct}%)</span>
                      <span className="text-slate-200">${initiation.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase">
                      <span>Method ({methodPct}%)</span>
                      <span className="text-slate-200">${methodFee.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-[#30363d]">
                      <span className="text-[11px] font-bold text-white uppercase tracking-wider">
                        Total fees due
                      </span>
                      <span className="text-[11px] font-bold text-blue-400">${totalFees.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              );
            })()}

            <div className="flex gap-4">
              <button 
                onClick={() => setStep(2)}
                className="w-1/3 py-5 bg-[#1c2128] text-slate-400 rounded-[24px] font-bold text-[11px] uppercase tracking-wider hover:text-slate-900 transition-all active:scale-95 border-none cursor-pointer"
              >
                Edit
              </button>
              <button 
                onClick={async () => {
                  setSubmitting(true);
                  setError('');
                  try {
                    const res = await api.post('/client/loan-request', {
                      amount: parseFloat(form.amount),
                      duration: parseInt(form.duration, 10),
                      description: form.description || '',
                      method: form.method,
                      address: form.address,
                      whatsapp: form.whatsapp,
                      bankName: form.bankName,
                      accountNumber: form.accountNumber,
                      accountName: form.accountName,
                    });
                    if (res.data.success) {
                      setSubmitted(true);
                      setForm({
                        amount: '300000',
                        duration: 9,
                        initiationFeePercent: 1,
                        methodFeePercent: 2,
                        description: '',
                        method: 'cash',
                        address: '',
                        whatsapp: '',
                        bankName: '',
                        accountNumber: '',
                        accountName: '',
                      });
                    }
                  } catch (err) {
                    setError(err.response?.data?.message || 'Failed to submit loan');
                  } finally {
                    setSubmitting(false);
                  }
                }}
                disabled={submitting}
                className="flex-[2] py-5 bg-[#020617] relative text-white rounded-[24px] font-bold text-[11px] uppercase tracking-wider shadow-2xl hover:bg-emerald-600 transition-all active:scale-95 border-none cursor-pointer disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Submit Application'}
                {error && <p className="text-red-500 text-[10px] text-center w-full absolute -top-5 left-0">{error}</p>}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
