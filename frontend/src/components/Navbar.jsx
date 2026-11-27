import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import {
  Building2, Menu, X, ChevronDown,
  LayoutDashboard, LogOut, LogIn, User, Sparkles
} from 'lucide-react';
import authService from '../services/authService';

export default function Navbar() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const isLoggedIn = authService.isLoggedIn();
  const user = authService.getUser();

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target))
        setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = async () => {
    await authService.logout();
    setDropdownOpen(false);
    setMobileOpen(false);
    navigate('/login');
  };

  const navLink = ({ isActive }) => [
    'relative text-sm font-medium transition-colors duration-200 py-1',
    isActive
      ? 'text-blue-400 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-blue-400 after:rounded-full'
      : 'text-slate-300 hover:text-white',
  ].join(' ');

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-white/5 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-shadow">
                <Building2 size={18} className="text-white" />
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-slate-900" />
            </div>
            <div>
              <span className="text-white font-bold text-lg tracking-tight leading-none">NexusHR</span>
              <p className="text-slate-400 text-[10px] leading-none mt-0.5 tracking-wide">People Operations</p>
            </div>
          </Link>

          {/* ── Desktop Nav ── */}
          <nav className="hidden md:flex items-center gap-7">
            <NavLink to="/" className={navLink} end>Home</NavLink>
            <NavLink to="/about" className={navLink}>About</NavLink>
            <NavLink to="/contact" className={navLink}>Contact</NavLink>
          </nav>

          {/* ── Right side ── */}
          <div className="hidden md:flex items-center gap-3">
            {/* Account dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/8 transition-all duration-200"
              >
                {isLoggedIn ? (
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-xs font-bold text-white">
                      {user?.name?.charAt(0).toUpperCase() || 'A'}
                    </div>
                    <span className="max-w-[100px] truncate">{user?.name || 'Admin'}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <User size={15} />
                    <span>Account</span>
                  </div>
                )}
                <ChevronDown size={14} className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-dropdown border border-slate-100 py-2 animate-scale-in z-50">
                  {isLoggedIn ? (
                    <>
                      <div className="px-4 py-2.5 border-b border-slate-100">
                        <p className="text-xs text-slate-400 font-medium">Signed in as</p>
                        <p className="text-sm font-semibold text-slate-900 mt-0.5 truncate">{user?.email}</p>
                      </div>
                      <button
                        onClick={() => { navigate('/admin/dashboard'); setDropdownOpen(false); }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                      >
                        <LayoutDashboard size={15} className="text-blue-500" /> Dashboard
                      </button>
                      <div className="border-t border-slate-100 mt-1 pt-1">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <LogOut size={15} /> Logout
                        </button>
                      </div>
                    </>
                  ) : (
                    <button
                      onClick={() => { navigate('/login'); setDropdownOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                    >
                      <LogIn size={15} className="text-blue-500" /> Login to Portal
                    </button>
                  )}
                </div>
              )}
            </div>

            {!isLoggedIn && (
              <Link
                to="/login"
                className="btn-md btn-primary text-sm"
              >
                <LogIn size={15} /> Login
              </Link>
            )}
          </div>

          {/* ── Mobile toggle ── */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      {mobileOpen && (
        <div className="md:hidden bg-slate-900 border-t border-white/5 px-4 py-3 space-y-1 animate-fade-in">
          {[
            { to: '/', label: 'Home', end: true },
            { to: '/about', label: 'About' },
            { to: '/contact', label: 'Contact' },
          ].map(({ to, label, end }) => (
            <NavLink
              key={to} to={to} end={end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive ? 'bg-blue-600/20 text-blue-400' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
            >
              {label}
            </NavLink>
          ))}
          <div className="border-t border-white/5 pt-2 mt-2">
            {isLoggedIn ? (
              <>
                <button
                  onClick={() => { navigate('/admin/dashboard'); setMobileOpen(false); }}
                  className="w-full text-left px-3 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white rounded-xl transition-colors"
                >
                  Dashboard
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2.5 text-sm text-red-400 hover:bg-red-900/20 rounded-xl transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <NavLink
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white rounded-xl transition-colors"
              >
                Login
              </NavLink>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
