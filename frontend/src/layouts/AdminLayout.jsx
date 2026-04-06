import logo from '../assets/finance_logo.webp';
import React, { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import RoleSidebarNav from '../components/RoleSidebarNav';
import { useSidebarRoleConfig } from '../hooks/useSidebarRoleConfig';
import { isMobileNavItemActive, pathStringToTo } from '../utils/navActive';

export default function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const location = useLocation();
  const { user } = useAuth();
  const { mobileNav, branding } = useSidebarRoleConfig('admin');

  React.useEffect(() => {
    const mainContent = document.querySelector('main');
    if (mainContent) mainContent.scrollTop = 0;
  }, [location.pathname, location.search]);

  const headerAvatarClass =
    branding.headerAvatarClass ||
    'bg-blue-600 shadow-blue-600/20 group-hover:bg-blue-500';
  const headerLabelClass = branding.headerProfileLabelClass || 'text-blue-500';

  return (
    <div className="flex h-screen bg-[#0d1117] overflow-hidden">
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-[#020617]/80 backdrop-blur-md z-50 lg:hidden animate-in fade-in duration-300" onClick={() => setIsSidebarOpen(false)} />
      )}

      <aside className={`fixed inset-y-0 left-0 w-[260px] z-[60] lg:hidden transform transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col bg-[#161b22] border-r border-[#30363d] shadow-2xl ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <RoleSidebarNav
          routeRole="admin"
          isCollapsed={false}
          setIsSidebarCollapsed={setIsSidebarCollapsed}
          onLinkClick={() => setIsSidebarOpen(false)}
        />
        <button onClick={() => setIsSidebarOpen(false)} className="relative z-10 cursor-pointer absolute top-6 right-4 w-10 h-10 rounded-2xl bg-blue-600 text-white shadow-xl shadow-blue-600/20 flex items-center justify-center hover:bg-blue-500 hover:scale-110 transition-all border border-blue-400">
          <X size={20} />
        </button>
      </aside>

      <aside className={`hidden lg:flex flex-col flex-shrink-0 h-screen sticky top-0 bg-[#161b22] shadow-2xl border-r border-[#30363d] overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] z-50 ${isSidebarCollapsed ? 'w-20' : 'w-[260px]'}`}>
        <RoleSidebarNav
          routeRole="admin"
          isCollapsed={isSidebarCollapsed}
          setIsSidebarCollapsed={setIsSidebarCollapsed}
          onLinkClick={() => {}}
        />
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-between px-5 md:px-10 py-1 bg-[#161b22]/95 border-b border-[#30363d] sticky top-0 z-40 shadow-sm backdrop-blur-md">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="relative z-10 cursor-pointer lg:hidden w-8 h-8 flex items-center justify-center rounded-lg bg-[#0d1117] text-[#e6edf3] hover:bg-blue-600 hover:text-white transition-all border border-[#30363d] active:scale-95 group">
              <Menu size={22} strokeWidth={2.5} className="group-hover:rotate-180 transition-transform duration-500" />
            </button>
            <div className="flex items-center gap-2 lg:hidden">
              <img src={logo} alt="Logo" className="w-8 h-8 object-contain" />
              <h1 className="text-[11px] font-bold text-white tracking-tight uppercase leading-none">GLOBAL<span className="text-blue-500"> LOAN</span></h1>
            </div>
            {isSidebarCollapsed && (
              <div className="hidden lg:flex flex-col animate-in fade-in slide-in-from-left-4 duration-500">
                <h1 className="text-[12px] font-bold text-white tracking-tight uppercase leading-none">LOAN<span className="text-blue-500">APP</span></h1>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 md:gap-6">
            <div className="hidden sm:flex relative group md:w-80">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
              <input type="text" placeholder={branding.searchPlaceholder || 'Search Records...'} onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()}
                className="pl-11 pr-4 py-3 bg-[#0d1117] border border-[#30363d] rounded-2xl text-[10px] font-bold uppercase tracking-wider text-[#e6edf3] placeholder:text-[#6e7681] focus:border-blue-600 focus:bg-[#1c2128] outline-none w-full transition-all shadow-sm cursor-text" />
            </div>
            <Link to={branding.profilePath || '/admin/profile'} className="flex items-center gap-2 p-1 md:p-1.5 pr-4 md:pr-5 rounded-2xl bg-[#0d1117] border border-[#30363d] hover:border-blue-500/50 transition-all active:scale-95 group shadow-sm">
              <div className={`w-7.5 h-7.5 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-xl ${headerAvatarClass}`}>
                {user?.initials || branding.defaultInitials || 'AD'}
              </div>
              <div className="hidden sm:flex flex-col min-w-0">
                <span className="text-[11px] font-bold text-[#e6edf3] uppercase tracking-tight leading-none mb-0.5 whitespace-nowrap">{user?.name?.split(' ')[0]}</span>
                <span className={`text-[8px] font-bold uppercase tracking-wider leading-none ${headerLabelClass}`}>{branding.headerProfileLabel || 'Admin'}</span>
              </div>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 lg:p-5 pb-32 lg:pb-8 overflow-y-auto w-full max-w-[1600px] mx-auto not-italic bg-[#0d1117]">
          <div className="animate-in fade-in duration-500">
            <Outlet key={`${location.pathname}${location.search}`} />
          </div>
        </main>

        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-[#161b22]/95 backdrop-blur-xl border-t border-[#30363d] shadow-lg z-40 px-2 pb-safe-area-inset-bottom">
          <div className="flex justify-around items-center max-w-md mx-auto h-16">
            {mobileNav.map(({ path, label, icon: Icon }) => {
              const active = isMobileNavItemActive(location, path);
              return (
                <Link key={path} to={pathStringToTo(path)}
                  className={`relative flex flex-col items-center justify-center w-14 h-12 transition-all duration-300 ${active ? 'text-blue-500 translate-y-[-2px]' : 'text-[#6e7681]'}`}>
                  {active && <div className="absolute top-[-8px] w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />}
                  <Icon size={20} strokeWidth={active ? 3 : 2} />
                  <span className={`text-[8px] font-bold mt-1 uppercase tracking-wider ${active ? 'opacity-100' : 'opacity-60'}`}>{label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
