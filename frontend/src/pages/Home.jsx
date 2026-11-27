import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Users, Shield, BarChart3, Search,
  PlusCircle, CheckCircle, Zap, Globe, Clock,
  ChevronRight, Star, Mail, Phone, MapPin
} from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Employee Records',
    desc: 'Store complete employee profiles with personal and professional details in a structured format.',
    color: 'bg-blue-500',
    light: 'bg-blue-50',
    text: 'text-blue-600',
  },
  {
    icon: PlusCircle,
    title: 'Quick Onboarding',
    desc: 'Add new employees with auto-generated IDs and comprehensive forms covering all required information.',
    color: 'bg-violet-500',
    light: 'bg-violet-50',
    text: 'text-violet-600',
  },
  {
    icon: Search,
    title: 'Smart Search',
    desc: 'Find any employee instantly by ID, name, email, phone or department with real-time results.',
    color: 'bg-emerald-500',
    light: 'bg-emerald-50',
    text: 'text-emerald-600',
  },
  {
    icon: BarChart3,
    title: 'Live Dashboard',
    desc: 'Real-time overview of workforce metrics including total, active, inactive and resigned employees.',
    color: 'bg-amber-500',
    light: 'bg-amber-50',
    text: 'text-amber-600',
  },
  {
    icon: Shield,
    title: 'Secure Access',
    desc: 'JWT-based authentication with role-based access control keeps sensitive HR data protected.',
    color: 'bg-red-500',
    light: 'bg-red-50',
    text: 'text-red-600',
  },
  {
    icon: Zap,
    title: 'Full CRUD',
    desc: 'Complete create, read, update and delete operations with confirmation dialogs and instant feedback.',
    color: 'bg-cyan-500',
    light: 'bg-cyan-50',
    text: 'text-cyan-600',
  },
];

const stats = [
  { label: 'Stack', value: 'MERN' },
  { label: 'Auth', value: 'JWT' },
  { label: 'Database', value: 'Atlas' },
  { label: 'UI', value: 'Tailwind' },
];

const techBadges = [
  'React.js', 'Node.js', 'Express.js', 'MongoDB Atlas',
  'Tailwind CSS', 'JWT Auth', 'REST API', 'Lucide Icons'
];

export default function Home() {
  return (
    <div className="min-h-screen">

      {/* ══ HERO ══ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-hero-pattern opacity-30" />
        {/* Glow blobs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-indigo-600/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-300 px-4 py-1.5 rounded-full text-xs font-medium mb-6 backdrop-blur-sm">
            <Star size={12} className="fill-blue-400 text-blue-400" />
            Powered by MERN Stack
            <Star size={12} className="fill-blue-400 text-blue-400" />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-none mb-6">
            Employee Management
            <span className="block mt-1 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Built for Modern Teams
            </span>
          </h1>

          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            A modern HR solution to onboard employees, track records, and gain insights — all in one clean, fast interface.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login" className="btn-lg btn-primary group">
              Get Started
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/about" className="btn-lg btn-secondary bg-white/5 border-white/10 text-white hover:bg-white/10">
              Learn More
            </Link>
          </div>

          {/* Stats strip */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {stats.map(s => (
              <div key={s.label} className="bg-white/5 border border-white/8 rounded-2xl px-4 py-4 backdrop-blur-sm">
                <p className="text-2xl font-bold text-white">{s.value}</p>
                <p className="text-xs text-slate-400 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-50 to-transparent" />
      </section>

      {/* ══ FEATURES ══ */}
      <section className="py-24 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-3">What's Included</p>
            <h2 className="text-4xl font-bold text-slate-900">Everything Your HR Team Needs</h2>
            <p className="text-slate-500 mt-3 max-w-xl mx-auto">
              A complete toolkit for managing your workforce without the complexity of enterprise platforms.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-children">
            {features.map(({ icon: Icon, title, desc, color, light, text }) => (
              <div key={title} className="card-hover card-body animate-fade-in group">
                <div className={`${light} w-11 h-11 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200`}>
                  <Icon size={20} className={text} />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
                <div className="flex items-center gap-1 mt-4 text-xs font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Learn more</span>
                  <ChevronRight size={12} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ ABOUT ══ */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-3">About the System</p>
            <h2 className="text-4xl font-bold text-slate-900 mb-5">Built for Modern HR Teams</h2>
            <p className="text-slate-500 leading-relaxed mb-6">
              EMS is a lightweight, full-stack employee management system designed for businesses that need a clean HR tool without the overhead of large SaaS platforms.
            </p>
            <ul className="space-y-3">
              {[
                'Zero Redux — pure React hooks for state',
                'No Mongoose — official MongoDB driver only',
                'JWT authentication — stateless and secure',
                'Responsive design — works on all devices',
              ].map(item => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-slate-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle size={12} className="text-emerald-600" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <div className="flex flex-wrap gap-2">
                {techBadges.map(t => (
                  <span key={t} className="bg-slate-100 text-slate-600 text-xs font-medium px-3 py-1.5 rounded-full border border-slate-200">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Visual card */}
          <div className="relative">
            <div className="card card-body bg-gradient-to-br from-blue-900 to-slate-900 text-white p-8 space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="ml-2 text-slate-400 text-xs font-mono">dashboard.jsx</span>
              </div>
              {[
                { label: 'Total Employees', value: '48', color: 'bg-blue-500/20 text-blue-300' },
                { label: 'Active', value: '42', color: 'bg-emerald-500/20 text-emerald-300' },
                { label: 'Inactive', value: '4', color: 'bg-amber-500/20 text-amber-300' },
                { label: 'Resigned', value: '2', color: 'bg-red-500/20 text-red-300' },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-slate-300 text-sm">{label}</span>
                  <span className={`text-sm font-bold px-3 py-1 rounded-full ${color}`}>{value}</span>
                </div>
              ))}
            </div>
            {/* Decoration */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-500/10 rounded-2xl border border-blue-500/20 backdrop-blur-sm flex items-center justify-center">
              <Globe size={28} className="text-blue-400" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 backdrop-blur-sm flex items-center justify-center">
              <Clock size={22} className="text-emerald-400" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ CONTACT ══ */}
      <section className="py-24 px-4 bg-gradient-to-br from-slate-900 to-blue-950 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-3">Get in Touch</p>
          <h2 className="text-4xl font-bold mb-4">Contact Information</h2>
          <p className="text-slate-400 mb-14">Have questions? Reach out to our team and we'll be happy to help.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Mail, label: 'Email', value: 'support@ems.com', color: 'bg-blue-500/10 border-blue-500/20 text-blue-400' },
              { icon: Phone, label: 'Phone', value: '+91 98765 43210', color: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' },
              { icon: MapPin, label: 'Location', value: 'Mumbai, India', color: 'bg-violet-500/10 border-violet-500/20 text-violet-400' },
            ].map(({ icon: Icon, label, value, color }) => (
              <div key={label} className="bg-white/5 border border-white/8 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/8 transition-colors">
                <div className={`w-12 h-12 ${color} border rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <Icon size={22} />
                </div>
                <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">{label}</p>
                <p className="text-white font-medium">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link to="/contact" className="btn-md btn-primary">
              Send a Message <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
