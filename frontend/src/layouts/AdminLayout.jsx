import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Bell, Search, HelpCircle, Building2 } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import authService from '../services/authService';

function AdminLayout() {
  const location = useLocation();
  const user = authService.getUser();
  const titles = {
    '/admin/dashboard': 'Dashboard',
    '/admin/employees': 'Employee Directory',
  };
  const title = Object.entries(titles).find(([path]) =>
    location.pathname === path || (path !== '/admin/dashboard' && location.pathname.startsWith(path))
  )?.[1] || 'Human Resources';

  return (
    <div className="flex min-h-screen bg-[#f3f6fa]">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 h-[72px] bg-white/95 backdrop-blur border-b border-slate-200 flex items-center justify-between px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-[0.18em]">People Operations</p>
            <h1 className="text-lg font-bold text-slate-900 mt-0.5">{title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="hidden lg:flex items-center gap-2 w-56 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-400 hover:border-slate-300">
              <Search size={15} /> Search workspace
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100" title="Help">
              <HelpCircle size={19} />
            </button>
            <button className="relative w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100" title="Notifications">
              <Bell size={19} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
            </button>
            <div className="hidden sm:flex items-center gap-2.5 border-l border-slate-200 pl-4 ml-1">
              <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center text-sm font-bold">
                {user?.name?.charAt(0)?.toUpperCase() || 'A'}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800 leading-none">{user?.name || 'Administrator'}</p>
                <p className="text-xs text-slate-400 mt-1 capitalize">{user?.role || 'HR Admin'}</p>
              </div>
            </div>
          </div>
        </header>
        <main className="px-6 lg:px-8 py-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
