import React, { useState } from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard, Users, UserPlus, LogOut,
  Building2, ChevronLeft, ChevronRight, Building, CalendarDays,
  Settings, ShieldCheck
} from 'lucide-react';
import authService from '../services/authService';

const navItems = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Overview' },
  { to: '/admin/employees', icon: Users, label: 'Employee Directory' },
  { to: '/admin/employees/add', icon: UserPlus, label: 'Onboard Employee', adminOnly: true },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const user = authService.getUser();
  const visibleNavItems = navItems.filter(item => !item.adminOnly || user?.role === 'admin');

  const handleLogout = async () => {
    await authService.logout();
    navigate('/login');
  };

  const linkClass = ({ isActive }) => [
    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group relative',
    isActive
      ? 'bg-[#dceaff] text-[#1d4ed8]'
      : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900',
    collapsed ? 'justify-center' : '',
  ].join(' ');

  return (
    <aside
      className={`${collapsed ? 'w-[72px]' : 'w-[248px]'} bg-white border-r border-slate-200 min-h-screen flex flex-col transition-all duration-300 ease-in-out shrink-0 relative`}
    >
      {/* Collapse button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-white border border-slate-200 hover:bg-slate-50 text-slate-500 rounded-full flex items-center justify-center shadow-sm z-10"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* Logo */}
      <div className={`h-[72px] px-4 border-b border-slate-200 flex items-center ${collapsed ? 'justify-center' : ''}`}>
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 bg-slate-900 rounded-lg flex items-center justify-center shrink-0">
            <Building2 size={18} className="text-white" />
          </div>
          {!collapsed && (
            <div>
              <p className="text-slate-900 font-bold leading-none">NexusHR</p>
              <p className="text-slate-400 text-[10px] uppercase tracking-wider leading-none mt-1.5">ERP Workspace</p>
            </div>
          )}
        </Link>
      </div>

      {/* User card */}
      {!collapsed && (
        <div className="mx-3 my-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-slate-900 rounded-lg flex items-center justify-center shrink-0">
              <span className="text-white text-sm font-bold">
                {user?.name?.charAt(0).toUpperCase() || 'A'}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-slate-800 text-sm font-semibold leading-none truncate">{user?.name || 'Admin'}</p>
              <p className="text-slate-400 text-xs mt-0.5 capitalize">{user?.role || 'admin'}</p>
            </div>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-2 py-2 space-y-1">
        {!collapsed && (
          <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-widest px-3 mb-3">Main Menu</p>
        )}
        {visibleNavItems.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} className={linkClass} title={collapsed ? label : ''}>
            <Icon size={18} className="shrink-0" />
            {!collapsed && <span>{label}</span>}
            {collapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                {label}
              </div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-2 py-3 border-t border-slate-200">
        <button
          onClick={handleLogout}
          title={collapsed ? 'Logout' : ''}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200 group relative ${collapsed ? 'justify-center' : ''}`}
        >
          <LogOut size={18} className="shrink-0" />
          {!collapsed && <span>Logout</span>}
          {collapsed && (
            <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
              Logout
            </div>
          )}
        </button>
      </div>
    </aside>
  );
}
