import React, { useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Menu, ChevronRight, LogOut } from 'lucide-react';
import { useAuth, normalizeRole } from '../context/AuthContext';
import { getSidebarConfigForRole } from '../config/sidebarMenus';
import { pathStringToTo, isSidebarItemActive } from '../utils/navActive';
import logo from '../assets/finance_logo.webp';

/**
 * Single sidebar body used by all dashboard layouts.
 * Menu is a flat list from config/sidebarMenus.js (no nested submenus).
 */
export default function RoleSidebarNav({
  routeRole,
  isCollapsed,
  setIsSidebarCollapsed,
  onLinkClick,
}) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const effectiveRole = useMemo(() => {
    const fromAuth = normalizeRole(user?.role);
    const fromLs = normalizeRole(localStorage.getItem('role'));
    const fromRoute = normalizeRole(routeRole);
    return fromAuth || fromLs || fromRoute;
  }, [user?.role, routeRole]);

  const config = useMemo(() => {
    return (
      getSidebarConfigForRole(effectiveRole) ||
      getSidebarConfigForRole(routeRole)
    );
  }, [effectiveRole, routeRole]);

  const nav = config?.nav || [];
  const branding = config?.branding || {};

  const allPaths = useMemo(() => nav.map((item) => item.path), [nav]);

  useEffect(() => {
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.log('[sidebar] Current role:', effectiveRole, '| route:', routeRole, '| menu:', config ? 'ok' : 'missing');
    }
  }, [effectiveRole, routeRole, config]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const profileSub =
    branding.profileBadgeFromUserNrc && user?.nrc
      ? user.nrc
      : branding.profileBadge;

  const titleAccent = branding.titleAccentClass || 'text-blue-500';

  return (
    <>
      <div
        className={`flex items-center gap-3 px-6 py-6 border-b border-[#30363d] ${isCollapsed ? 'flex-col gap-6 justify-center' : ''}`}
      >
        {branding.sidebarHeader === 'logo' ? (
          <div className="w-16 h-16 flex items-center justify-center bg-transparent overflow-hidden flex-shrink-0">
            <img src={branding.logoSrc || logo} alt="Logo" className="w-full h-full object-contain" />
          </div>
        ) : (
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-blue-600 shadow-lg shadow-blue-600/20 text-white font-bold text-sm flex-shrink-0">
            <LayoutDashboard size={20} />
          </div>
        )}
        {!isCollapsed ? (
          <div className="flex-1 flex flex-col animate-in fade-in slide-in-from-left-2 duration-300">
            <h1 className="text-[11px] font-bold text-white tracking-tight uppercase leading-none">
              Global <span className={titleAccent}>Loan</span>
            </h1>
            <p
              className={`text-[10px] font-bold uppercase tracking-wider mt-1 opacity-80 leading-none ${branding.sidebarHeader === 'logo' ? 'text-blue-600' : titleAccent}`}
            >
              {branding.subtitle}
            </p>
          </div>
        ) : null}
        <button
          type="button"
          onClick={() => setIsSidebarCollapsed(!isCollapsed)}
          className="relative z-10 cursor-pointer hidden lg:flex w-8 h-8 items-center justify-center rounded-xl bg-[#161b22]/10 text-white hover:bg-blue-600 transition-all border border-[#30363d] active:scale-95 group"
        >
          <Menu
            size={16}
            className={`${isCollapsed ? '' : 'rotate-180'} transition-transform duration-500`}
          />
        </button>
      </div>

      {!isCollapsed && (
        <div className="mx-4 mt-6 mb-3 p-4 rounded-3xl bg-[#0d1117] border border-[#30363d] flex items-center gap-4 group transition-all hover:bg-[#1c2128] animate-in fade-in zoom-in-95 duration-300 shadow-sm">
          <div className="w-10 h-10 rounded-2xl bg-blue-600/10 border border-blue-600/20 flex items-center justify-center text-blue-500 font-bold text-sm flex-shrink-0 group-hover:scale-110 transition-transform">
            {user?.initials || branding.defaultInitials}
          </div>
          <div className="min-w-0">
            <p className="text-[#e6edf3] text-xs font-bold uppercase tracking-tight truncate">
              {user?.name || (routeRole === 'agent' ? 'Agent' : '')}
            </p>
            <p className="text-[#8b949e] text-[9px] font-bold uppercase tracking-wider">{profileSub}</p>
          </div>
        </div>
      )}

      <nav
        className={`flex-1 px-3 py-4 space-y-1 overflow-y-auto min-h-0 custom-scrollbar mt-2 ${isCollapsed ? 'flex flex-col items-center' : ''}`}
      >
        {nav.map((item) => {
          const Icon = item.icon;
          const active = isSidebarItemActive(location, item.path, allPaths);
          return (
            <Link
              key={item.key}
              to={pathStringToTo(item.path)}
              onClick={onLinkClick}
              title={isCollapsed ? item.label : ''}
              className={`flex items-center gap-4 rounded-2xl text-[11px] font-bold uppercase tracking-wider transition-all ${isCollapsed ? 'w-12 h-12 justify-center px-0 py-0' : 'px-4 py-3'} ${active ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/30' : 'text-[#8b949e] hover:bg-[#1c2128] hover:text-white'}`}
            >
              <Icon size={18} className={active ? 'text-white' : 'text-[#6e7681]'} />
              {!isCollapsed && (
                <div className="flex flex-col min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="leading-tight">{item.label}</span>
                    {active && <ChevronRight size={14} className="ml-auto flex-shrink-0 text-white/50" />}
                  </div>
                  <span className="text-[7px] text-white/40 font-bold uppercase tracking-widest mt-0.5 leading-none">
                    {item.detail}
                  </span>
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      <div
        className={`px-4 pb-8 pt-4 border-t border-[#30363d] mt-auto ${isCollapsed ? 'flex justify-center' : ''}`}
      >
        <button
          type="button"
          onClick={handleLogout}
          title={isCollapsed ? 'Sign Out' : ''}
          className={`relative z-10 cursor-pointer flex items-center gap-4 rounded-2xl text-rose-500 hover:bg-rose-500/10 hover:text-rose-400 transition-all text-[11px] font-bold uppercase tracking-wider ${isCollapsed ? 'w-12 h-12 justify-center px-0' : 'w-full px-4 py-4'}`}
        >
          <LogOut size={18} />
          {!isCollapsed && (
            <span className="animate-in fade-in slide-in-from-left-2 duration-300">Sign Out</span>
          )}
        </button>
      </div>
    </>
  );
}
