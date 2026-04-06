import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, User, DollarSign, Clock, Zap, ShieldAlert } from 'lucide-react';

export default function PaymentCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  // Fake data for demo
  const duePayments = [
    { day: 10, name: 'James Mwansa', amount: 'K5,200', status: 'overdue' },
    { day: 15, name: 'Sarah Phiri', amount: 'K1,200', status: 'upcoming' },
    { day: 18, name: 'Banda Chilufya', amount: 'K2,400', status: 'upcoming' },
    { day: 22, name: 'John Phiri', amount: 'K8,000', status: 'paid' },
  ];

  const daysInMonth = (month) => new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const startDay = (month) => new Date(month.getFullYear(), month.getMonth(), 1).getDay();

  const handlePrev = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  const handleNext = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));

  return (
    <div className="max-w-[1400px] mx-auto space-y-6 md:space-y-8 animate-in fade-in duration-700 pb-20">
      {/* Refined Header - Smaller and more focused */}
      <div className="bg-[#020617] rounded-3xl md:rounded-[40px] p-6 md:p-8 text-white relative overflow-hidden shadow-2xl group border border-blue-900/20">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 blur-[100px] rounded-full group-hover:bg-blue-600/20 transition-all duration-1000" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
               <div className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full backdrop-blur-md">
                  <p className="text-[9px] font-bold text-blue-400 uppercase tracking-wider">Live Payment Schedule</p>
               </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight uppercase leading-none mb-1 md:mb-2">money <span className="text-blue-500">Timeline</span></h1>
            <p className="text-slate-400 text-[10px] md:text-[11px] font-bold uppercase tracking-wider opacity-80">Upcoming Payments & Tracking</p>
          </div>
          
          <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl md:rounded-3xl border border-white/10 backdrop-blur-xl">
            <button onClick={handlePrev} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white hover:bg-blue-600 transition-all active:scale-90 shadow-lg shadow-black/20"><ChevronLeft size={20}/></button>
            <div className="px-4 md:px-6 text-center min-w-[120px] md:min-w-[150px]">
               <p className="text-[12px] md:text-[14px] font-bold text-white uppercase leading-none">{currentMonth.toLocaleDateString('en-US', { month: 'long' })}</p>
               <p className="text-[9px] text-blue-400 font-bold uppercase tracking-wider mt-1">{currentMonth.getFullYear()}</p>
            </div>
            <button onClick={handleNext} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white hover:bg-blue-600 transition-all active:scale-90 shadow-lg shadow-black/20"><ChevronRight size={20}/></button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar Grid - Bolder and more defined */}
        <div className="lg:col-span-2 space-y-6">
           <div className="bg-white rounded-3xl md:rounded-[48px] p-6 md:p-10 border border-slate-100 shadow-xl relative overflow-hidden">
             <div className="grid grid-cols-7 mb-6">
               {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, idx) => (
                 <div key={idx} className="text-center text-[10px] md:text-[12px] font-bold text-slate-400 tracking-wider py-4">{d}</div>
               ))}
             </div>
             <div className="grid grid-cols-7 gap-2 md:gap-3">
               {Array.from({ length: startDay(currentMonth) }).map((_, i) => (
                 <div key={`empty-${i}`} className="aspect-square rounded-2xl bg-slate-50/50" />
               ))}
               {Array.from({ length: daysInMonth(currentMonth) }).map((_, i) => {
                 const day = i + 1;
                 const due = duePayments.find(p => p.day === day);
                 return (
                   <div key={day} 
                     onClick={() => alert(`Details for day ${day}: ${due ? due.name : 'No payments scheduled'}`)}
                     className={`aspect-square p-2 md:p-4 rounded-2xl md:rounded-3xl border-2 transition-all cursor-pointer relative group flex flex-col justify-between ${
                       due ? 'border-blue-100 bg-blue-600/5 hover:border-blue-600 hover:bg-blue-600/10' : 'border-slate-50 bg-white hover:border-blue-100 hover:bg-slate-50'
                     }`}
                   >
                     <span className={`text-[12px] md:text-[14px] font-bold ${due ? 'text-blue-600' : 'text-slate-400 group-hover:text-blue-400'}`}>{day}</span>
                     {due && (
                        <div className={`w-2.5 h-2.5 rounded-full shadow-lg ${
                           due.status === 'overdue' ? 'bg-rose-500 animate-pulse' :
                           due.status === 'paid' ? 'bg-emerald-500' : 'bg-blue-500'
                        }`} />
                     )}
                     
                     {due && (
                        <div className="absolute inset-x-0 bottom-[-100%] bg-[#020617] text-white opacity-0 lg:group-hover:opacity-100 lg:group-hover:bottom-2 transition-all duration-300 rounded-2xl md:rounded-[24px] p-3 flex flex-col items-center justify-center z-20 shadow-2xl border border-white/10 mx-2 pointer-events-none">
                           <p className="text-[9px] font-bold text-center uppercase tracking-tight leading-tight mb-1">{due.name}</p>
                           <p className="text-[10px] font-bold text-blue-400">{due.amount}</p>
                        </div>
                     )}
                   </div>
                 );
               })}
             </div>
           </div>
        </div>

        {/* Improved Active Alerts - Modern Side Box */}
        <div className="space-y-6">
            <div className="bg-white p-8 md:p-10 rounded-3xl md:rounded-[48px] border border-slate-100 shadow-xl flex flex-col h-full relative overflow-hidden">
              <div className="flex items-center justify-between mb-8 border-b border-slate-50 pb-6">
                 <div className="flex flex-col">
                    <h2 className="text-[12px] font-bold text-slate-900 uppercase tracking-wider leading-none">Active Alerts</h2>
                    <p className="text-[9px] text-slate-400 font-bold uppercase mt-1">Real-time Node Status</p>
                 </div>
                 <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                    <ShieldAlert size={20} strokeWidth={2.5} />
                 </div>
              </div>
              
              <div className="space-y-4 flex-1">
                {duePayments.map((p, i) => (
                  <div key={i} className="flex gap-4 p-5 rounded-[28px] bg-white border border-slate-100 hover:border-blue-400 hover:shadow-xl transition-all group relative overflow-hidden">
                    <div className={`w-12 h-12 rounded-[18px] flex items-center justify-center font-bold text-white shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform ${
                      p.status === 'overdue' ? 'bg-rose-500 shadow-rose-200' :
                      p.status === 'paid' ? 'bg-emerald-500 shadow-emerald-200' : 'bg-blue-600 shadow-blue-200'
                    }`}>
                      {p.day}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-[12px] font-bold text-slate-900 truncate uppercase leading-none">{p.name}</h3>
                        <span className={`text-[7px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                          p.status === 'overdue' ? 'bg-rose-50 text-rose-500 border border-rose-100' :
                          p.status === 'paid' ? 'bg-emerald-50 text-emerald-500 border border-emerald-100' : 
                          'bg-blue-50 text-blue-600 border border-blue-100'
                        }`}>{p.status}</span>
                      </div>
                      <p className="text-[14px] font-bold text-slate-950 tracking-tight leading-none">{p.amount}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-4 pt-6 border-t border-slate-50">
                 <button 
                  onClick={() => alert("Broadcasting payment reminders to all active borrowers...")}
                  className="w-full py-5 bg-[#020617] text-white rounded-[24px] font-bold text-[10px] uppercase tracking-wider hover:bg-blue-600 hover:scale-[1.02] transition-all active:scale-95 flex items-center justify-center gap-3 shadow-xl shadow-slate-200 group relative z-10 overflow-hidden border-none cursor-pointer">
                    Broadcast Reminders <Zap size={16} className="group-hover:animate-bounce" />
                    <div className="absolute top-0 right-[-50%] w-full h-full bg-blue-600/20 skew-x-[45deg] group-hover:translate-x-[-100%] transition-transform duration-1000" />
                 </button>
                 <div className="flex items-center justify-center gap-2 opacity-60">
                    <Clock size={12} className="text-slate-400" />
                    <p className="text-[8px] text-slate-500 text-center font-bold uppercase tracking-wider">Last Updated: Just Now</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>

  );
}
