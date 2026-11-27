import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, MessageSquare } from 'lucide-react';

const contacts = [
  { icon: Mail, label: 'Email', value: 'support@ems.com', sub: 'We reply within 24 hours', color: 'bg-blue-50 text-blue-600 border-blue-100' },
  { icon: Phone, label: 'Phone', value: '+91 98765 43210', sub: 'Mon–Fri, 9am–6pm IST', color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
  { icon: MapPin, label: 'Office', value: 'Mumbai, India', sub: '123 HR Street, 400001', color: 'bg-violet-50 text-violet-600 border-violet-100' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 to-blue-950 text-white py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />
        <div className="absolute top-0 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="relative">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/30">
            <MessageSquare size={28} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-slate-400 text-lg max-w-lg mx-auto">
            We'd love to hear from you. Reach out for support, feedback, or general enquiries.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Contact info cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {contacts.map(({ icon: Icon, label, value, sub, color }) => (
            <div key={label} className="card card-body flex items-start gap-4">
              <div className={`w-11 h-11 ${color} border rounded-xl flex items-center justify-center shrink-0`}>
                <Icon size={20} />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{label}</p>
                <p className="text-slate-900 font-semibold mt-0.5">{value}</p>
                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                  <Clock size={10} /> {sub}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="max-w-2xl mx-auto">
          <div className="card card-body">
            {submitted ? (
              <div className="text-center py-12 animate-fade-in">
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckCircle size={36} className="text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                <p className="text-slate-500 text-sm">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                  className="btn-md btn-secondary mt-6"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold text-slate-900 mb-6">Send a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="label">Your Name</label>
                      <input
                        value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                        className="input" placeholder="John Doe" required
                      />
                    </div>
                    <div>
                      <label className="label">Email Address</label>
                      <input
                        type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                        className="input" placeholder="john@company.com" required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="label">Subject</label>
                    <input
                      value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}
                      className="input" placeholder="How can we help?" required
                    />
                  </div>
                  <div>
                    <label className="label">Message</label>
                    <textarea
                      value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                      className="input resize-none" rows={5} placeholder="Tell us more about your enquiry..." required
                    />
                  </div>
                  <button type="submit" disabled={loading} className="btn-lg btn-primary w-full">
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <><Send size={16} /> Send Message</>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
