import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400">
      {/* Top wave */}
      <div className="bg-slate-50 h-6 rounded-b-[2.5rem]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-white/8">

          {/* Brand */}
          <div className="md:col-span-1 space-y-4">
            <Link to="/" className="flex items-center gap-2.5 group w-fit">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center shadow shadow-blue-500/20">
                <Building2 size={18} className="text-white" />
              </div>
              <div>
                <span className="text-white font-bold text-lg leading-none">NexusHR</span>
                <p className="text-slate-500 text-[10px] leading-none mt-0.5">People Operations</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-500">
              A secure employee management platform for workforce records, onboarding, and people operations.
            </p>
            <div className="flex items-center gap-2">
              {[Github, Linkedin, Twitter].map((Icon, i) => (
                <button
                  key={i}
                  className="w-8 h-8 bg-white/5 hover:bg-blue-600/20 hover:text-blue-400 text-slate-500 rounded-lg flex items-center justify-center transition-all duration-200"
                >
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-widest mb-4">Navigation</p>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About' },
                { to: '/contact', label: 'Contact' },
                { to: '/login', label: 'Admin Login' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-slate-500 hover:text-blue-400 transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div>
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-widest mb-4">Features</p>
            <ul className="space-y-2.5">
              {['Employee Management', 'Dashboard Analytics', 'Search & Filter', 'Role-based Access', 'CRUD Operations'].map(f => (
                <li key={f} className="text-sm text-slate-500">{f}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-widest mb-4">Contact Us</p>
            <ul className="space-y-3">
              {[
                { icon: Mail, text: 'support@ems.com' },
                { icon: Phone, text: '+91 98765 43210' },
                { icon: MapPin, text: 'Mumbai, India' },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2.5 text-sm text-slate-500">
                  <div className="w-7 h-7 bg-white/5 rounded-lg flex items-center justify-center shrink-0">
                    <Icon size={13} className="text-blue-400" />
                  </div>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-xs text-slate-600">
          <p>&copy; {year} Employee Management System. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <span>Built with</span>
            <span className="text-red-400">♥</span>
            <span>using MERN Stack</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
