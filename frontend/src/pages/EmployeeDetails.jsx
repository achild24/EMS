import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2, Mail, Phone, MapPin, Calendar, Briefcase, Hash } from 'lucide-react';
import employeeService from '../services/employeeService';
import authService from '../services/authService';

const bgColors = ['from-blue-400 to-blue-600','from-violet-400 to-violet-600','from-emerald-400 to-emerald-600','from-amber-400 to-amber-600','from-pink-400 to-pink-600'];

const statusConfig = {
  Active:   { badge: 'badge-active',   dot: 'bg-emerald-500' },
  Inactive: { badge: 'badge-inactive', dot: 'bg-amber-500'   },
  Resigned: { badge: 'badge-resigned', dot: 'bg-red-500'     },
};
const typeConfig = {
  'Full Time': 'badge-fulltime',
  'Part Time': 'badge-parttime',
  Contract:   'badge-contract',
  Intern:     'badge-intern',
};

function InfoItem({ icon: Icon, label, value, mono }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3 py-3 border-b border-slate-50 last:border-0">
      <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
        <Icon size={14} className="text-slate-500" />
      </div>
      <div>
        <p className="text-xs text-slate-400 uppercase tracking-wide font-medium">{label}</p>
        <p className={`text-sm font-semibold text-slate-800 mt-0.5 ${mono ? 'font-mono' : ''}`}>{value}</p>
      </div>
    </div>
  );
}

export default function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const canManage = authService.getUser()?.role === 'admin'
    && process.env.REACT_APP_DEMO_MODE !== 'true';
  const [emp, setEmp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    employeeService.getById(id)
      .then(res => setEmp(res.data))
      .catch(() => setError('Employee not found or failed to load.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${emp.firstName} ${emp.lastName}"?\n\nThis action cannot be undone.`)) return;
    try {
      await employeeService.remove(id);
      navigate('/admin/employees');
    } catch {
      alert('Failed to delete. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-5 animate-fade-in">
        <div className="skeleton h-10 w-32 rounded-xl" />
        <div className="skeleton h-48 rounded-2xl" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="skeleton h-64 rounded-2xl" />
          <div className="skeleton h-64 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <p className="text-red-500 font-medium">{error}</p>
        <button onClick={() => navigate(-1)} className="btn-md btn-secondary mt-4">Go Back</button>
      </div>
    );
  }

  const initials = `${emp.firstName?.charAt(0) || ''}${emp.lastName?.charAt(0) || ''}`.toUpperCase();
  const bg = bgColors[0];
  const sCfg = statusConfig[emp.employmentStatus] || { badge: 'badge', dot: 'bg-slate-400' };
  const tBadge = typeConfig[emp.employmentType] || 'badge bg-slate-100 text-slate-600';

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft size={16} /> Back to Employees
      </button>

      {/* Profile header card */}
      <div className="card card-body">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
          <div className="flex items-center gap-5">
            <div className={`avatar-xl bg-gradient-to-br ${bg} shadow-lg`}>
              {initials}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{emp.firstName} {emp.lastName}</h1>
              <p className="text-slate-500 mt-1">{emp.designation} · {emp.department}</p>
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <span className={`${sCfg.badge} flex items-center gap-1.5`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${sCfg.dot}`} />
                  {emp.employmentStatus}
                </span>
                <span className={tBadge}>{emp.employmentType}</span>
                <span className="badge bg-slate-100 text-slate-600 font-mono text-xs">
                  <Hash size={10} /> {emp.employeeId}
                </span>
              </div>
            </div>
          </div>

          {canManage && (
            <div className="flex items-center gap-2">
              <Link to={`/admin/employees/${id}/edit`} className="btn-md btn-secondary">
                <Pencil size={15} /> Edit
              </Link>
              <button onClick={handleDelete} className="btn-md btn-danger">
                <Trash2 size={15} /> Delete
              </button>
            </div>
          )}
        </div>

        {/* Quick contact strip */}
        <div className="flex flex-wrap gap-4 mt-6 pt-5 border-t border-slate-100">
          {[
            { icon: Mail, value: emp.email },
            { icon: Phone, value: emp.phone },
            { icon: MapPin, value: [emp.city, emp.state].filter(Boolean).join(', ') },
          ].filter(c => c.value).map(({ icon: Icon, value }) => (
            <div key={value} className="flex items-center gap-1.5 text-sm text-slate-600">
              <Icon size={14} className="text-slate-400 shrink-0" /> {value}
            </div>
          ))}
        </div>
      </div>

      {/* Detail grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Personal */}
        <div className="card card-body">
          <h2 className="form-section-title">
            <div className="w-7 h-7 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            Personal Details
          </h2>
          <div>
            <InfoItem icon={Hash}     label="Employee ID"   value={emp.employeeId}   mono />
            <InfoItem icon={Mail}     label="Email"         value={emp.email} />
            <InfoItem icon={Phone}    label="Phone"         value={emp.phone} />
            <InfoItem icon={Calendar} label="Date of Birth" value={emp.dateOfBirth ? new Date(emp.dateOfBirth).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : null} />
            <InfoItem icon={MapPin}   label="Gender"        value={emp.gender} />
          </div>
        </div>

        {/* Professional */}
        <div className="card card-body">
          <h2 className="form-section-title">
            <div className="w-7 h-7 bg-violet-100 rounded-lg flex items-center justify-center">
              <Briefcase size={14} className="text-violet-600" />
            </div>
            Professional Details
          </h2>
          <div>
            <InfoItem icon={Briefcase} label="Department"   value={emp.department} />
            <InfoItem icon={Briefcase} label="Designation"  value={emp.designation} />
            <InfoItem icon={Calendar}  label="Joining Date" value={emp.joiningDate ? new Date(emp.joiningDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : null} />
            <InfoItem icon={Briefcase} label="Emp. Type"    value={emp.employmentType} />
            <InfoItem icon={Briefcase} label="Emp. Status"  value={emp.employmentStatus} />
          </div>
        </div>

        {/* Address */}
        {(emp.address || emp.city) && (
          <div className="card card-body">
            <h2 className="form-section-title">
              <div className="w-7 h-7 bg-emerald-100 rounded-lg flex items-center justify-center">
                <MapPin size={14} className="text-emerald-600" />
              </div>
              Address
            </h2>
            <div>
              {emp.address && <InfoItem icon={MapPin} label="Street" value={emp.address} />}
              {emp.city && <InfoItem icon={MapPin} label="City" value={emp.city} />}
              {emp.state && <InfoItem icon={MapPin} label="State" value={emp.state} />}
              {emp.pinCode && <InfoItem icon={MapPin} label="PIN Code" value={emp.pinCode} />}
            </div>
          </div>
        )}

        {/* Timestamps */}
        <div className="card card-body">
          <h2 className="form-section-title">
            <div className="w-7 h-7 bg-amber-100 rounded-lg flex items-center justify-center">
              <Calendar size={14} className="text-amber-600" />
            </div>
            Record Info
          </h2>
          <div>
            <InfoItem icon={Calendar} label="Record Created" value={emp.createdAt ? new Date(emp.createdAt).toLocaleString('en-IN') : null} />
            <InfoItem icon={Calendar} label="Last Updated"   value={emp.updatedAt ? new Date(emp.updatedAt).toLocaleString('en-IN') : null} />
          </div>
        </div>
      </div>
    </div>
  );
}
