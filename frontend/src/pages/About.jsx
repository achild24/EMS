import React from 'react';
import { Building2, Target, Users, Code2, CheckCircle, Lightbulb } from 'lucide-react';

const techStack = [
  { name: 'React.js', desc: 'Frontend UI', color: 'bg-cyan-50 text-cyan-700 border-cyan-200' },
  { name: 'Node.js', desc: 'Runtime', color: 'bg-green-50 text-green-700 border-green-200' },
  { name: 'Express.js', desc: 'REST API', color: 'bg-slate-50 text-slate-700 border-slate-200' },
  { name: 'MongoDB Atlas', desc: 'Cloud DB', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { name: 'Tailwind CSS', desc: 'Styling', color: 'bg-sky-50 text-sky-700 border-sky-200' },
  { name: 'JWT', desc: 'Auth', color: 'bg-violet-50 text-violet-700 border-violet-200' },
  { name: 'Lucide React', desc: 'Icons', color: 'bg-pink-50 text-pink-700 border-pink-200' },
  { name: 'Axios', desc: 'HTTP Client', color: 'bg-blue-50 text-blue-700 border-blue-200' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 to-blue-950 text-white py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />
        <div className="absolute top-10 right-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/30">
            <Building2 size={28} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About EMS</h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            A lightweight, modern employee management system designed for HR teams who value simplicity and performance.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">

        {/* Mission */}
        <div className="card card-body">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <Target size={20} className="text-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Our Mission</h2>
          </div>
          <p className="text-slate-600 leading-relaxed">
            EMS aims to simplify HR operations by providing a clean, intuitive platform where admins can manage employee records,
            track employment status, and retrieve information quickly—without the overhead of complex enterprise tools.
            Every feature is designed with the end user in mind: fast, reliable, and easy to use.
          </p>
        </div>

        {/* Two columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Who its for */}
          <div className="card card-body">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                <Users size={20} className="text-emerald-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Who It's For</h2>
            </div>
            <ul className="space-y-3">
              {[
                'Small to medium-sized businesses',
                'HR teams managing up to 500 employees',
                'Companies wanting to avoid expensive SaaS platforms',
                'Developers learning MERN stack patterns',
              ].map(item => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                  <CheckCircle size={15} className="text-emerald-500 mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Design decisions */}
          <div className="card card-body">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center">
                <Lightbulb size={20} className="text-violet-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Design Decisions</h2>
            </div>
            <ul className="space-y-3">
              {[
                'No Redux — React useState & useEffect only',
                'No Mongoose — official MongoDB driver',
                'No public registration — secure admin seed',
                'REST API with Express controllers & routes',
              ].map(item => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                  <CheckCircle size={15} className="text-violet-500 mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tech stack */}
        <div className="card card-body">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
              <Code2 size={20} className="text-amber-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Technology Stack</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {techStack.map(({ name, desc, color }) => (
              <div key={name} className={`p-4 rounded-xl border ${color} text-center`}>
                <p className="font-semibold text-sm">{name}</p>
                <p className="text-xs opacity-70 mt-1">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
