import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User, Briefcase, MapPin, ChevronRight
} from 'lucide-react';
import employeeService from '../services/employeeService';

const EMPTY_FORM = {
  firstName: '', lastName: '', gender: '', dateOfBirth: '',
  email: '', phone: '', address: '', city: '', state: '', pinCode: '',
  department: '', designation: '', joiningDate: '',
  employmentType: 'Full Time', employmentStatus: 'Active',
};

const STEPS = [
  { id: 'personal',      label: 'Personal',      icon: User      },
  { id: 'professional',  label: 'Professional',   icon: Briefcase },
  { id: 'address',       label: 'Address',        icon: MapPin    },
];

function FormField({ label, name, type = 'text', value, onChange, required, placeholder, children }) {
  return (
    <div>
      <label className={`label ${required ? 'label-required' : ''}`}>{label}</label>
      {children || (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder || ''}
          className="input"
        />
      )}
    </div>
  );
}

export default function EmployeeForm({ editMode = false, employeeId = null }) {
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY_FORM);
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(editMode);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editMode && employeeId) {
      setFetching(true);
      employeeService.getById(employeeId)
        .then(res => {
          const emp = res.data;
          setForm({
            firstName: emp.firstName || '',
            lastName: emp.lastName || '',
            gender: emp.gender || '',
            dateOfBirth: emp.dateOfBirth?.substring(0, 10) || '',
            email: emp.email || '',
            phone: emp.phone || '',
            address: emp.address || '',
            city: emp.city || '',
            state: emp.state || '',
            pinCode: emp.pinCode || '',
            department: emp.department || '',
            designation: emp.designation || '',
            joiningDate: emp.joiningDate?.substring(0, 10) || '',
            employmentType: emp.employmentType || 'Full Time',
            employmentStatus: emp.employmentStatus || 'Active',
          });
        })
        .catch(() => setError('Failed to load employee data.'))
        .finally(() => setFetching(false));
    }
  }, [editMode, employeeId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (editMode) {
        await employeeService.update(employeeId, form);
      } else {
        await employeeService.create(form);
      }
      navigate('/admin/employees');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="space-y-4">
        <div className="skeleton h-14 rounded-2xl" />
        <div className="skeleton h-64 rounded-2xl" />
      </div>
    );
  }

  const isLastStep = step === STEPS.length - 1;

  return (
    <div className="max-w-3xl animate-fade-in">
      {/* Stepper */}
      <div className="card card-body mb-6">
        <div className="flex items-center">
          {STEPS.map((s, i) => {
            const done = i < step;
            const active = i === step;
            const Icon = s.icon;
            return (
              <React.Fragment key={s.id}>
                <button
                  type="button"
                  onClick={() => setStep(i)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200 text-sm font-medium ${
                    active ? 'bg-blue-100 text-blue-700' :
                    done  ? 'text-emerald-600 hover:bg-emerald-50' :
                    'text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                    active ? 'bg-blue-600 text-white' :
                    done  ? 'bg-emerald-500 text-white' :
                    'bg-slate-100 text-slate-400'
                  }`}>
                    {done ? '✓' : <Icon size={14} />}
                  </div>
                  <span className="hidden sm:block">{s.label}</span>
                </button>
                {i < STEPS.length - 1 && (
                  <ChevronRight size={16} className="text-slate-200 mx-1 shrink-0" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm mb-5 animate-fade-in">
          ⚠ {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>

        {/* Step 0: Personal */}
        {step === 0 && (
          <div className="form-section animate-fade-in">
            <div className="form-section-title">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <User size={16} className="text-blue-600" />
              </div>
              Personal Details
            </div>
            <div className="form-grid">
              <FormField label="First Name" name="firstName" value={form.firstName} onChange={handleChange} required placeholder="John" />
              <FormField label="Last Name" name="lastName" value={form.lastName} onChange={handleChange} required placeholder="Doe" />

              <FormField label="Gender" name="gender" value={form.gender} onChange={handleChange} required>
                <select name="gender" value={form.gender} onChange={handleChange} required className="input">
                  <option value="">Select gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </FormField>

              <FormField label="Date of Birth" name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={handleChange} />
              <FormField label="Email Address" name="email" type="email" value={form.email} onChange={handleChange} required placeholder="john@company.com" />
              <FormField label="Mobile Number" name="phone" value={form.phone} onChange={handleChange} required placeholder="+91 98765 43210" />
            </div>
          </div>
        )}

        {/* Step 1: Professional */}
        {step === 1 && (
          <div className="form-section animate-fade-in">
            <div className="form-section-title">
              <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center">
                <Briefcase size={16} className="text-violet-600" />
              </div>
              Professional Details
            </div>
            <div className="form-grid">
              <FormField label="Department" name="department" value={form.department} onChange={handleChange} required placeholder="Engineering" />
              <FormField label="Designation" name="designation" value={form.designation} onChange={handleChange} required placeholder="Software Engineer" />
              <FormField label="Joining Date" name="joiningDate" type="date" value={form.joiningDate} onChange={handleChange} required />

              <FormField label="Employment Type" name="employmentType" value={form.employmentType} onChange={handleChange} required>
                <select name="employmentType" value={form.employmentType} onChange={handleChange} required className="input">
                  <option>Full Time</option>
                  <option>Part Time</option>
                  <option>Contract</option>
                  <option>Intern</option>
                </select>
              </FormField>

              <FormField label="Employment Status" name="employmentStatus" value={form.employmentStatus} onChange={handleChange} required>
                <select name="employmentStatus" value={form.employmentStatus} onChange={handleChange} required className="input">
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Resigned</option>
                </select>
              </FormField>
            </div>
          </div>
        )}

        {/* Step 2: Address */}
        {step === 2 && (
          <div className="form-section animate-fade-in">
            <div className="form-section-title">
              <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                <MapPin size={16} className="text-emerald-600" />
              </div>
              Address Details
            </div>
            <div className="space-y-5">
              <div>
                <label className="label">Street Address</label>
                <input name="address" value={form.address} onChange={handleChange} className="input" placeholder="123 Main Street, Apt 4B" />
              </div>
              <div className="form-grid-3">
                <FormField label="City" name="city" value={form.city} onChange={handleChange} placeholder="Mumbai" />
                <FormField label="State" name="state" value={form.state} onChange={handleChange} placeholder="Maharashtra" />
                <FormField label="PIN Code" name="pinCode" value={form.pinCode} onChange={handleChange} placeholder="400001" />
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn-md btn-secondary"
          >
            Cancel
          </button>

          <div className="flex items-center gap-3">
            {step > 0 && (
              <button type="button" onClick={() => setStep(s => s - 1)} className="btn-md btn-secondary">
                ← Back
              </button>
            )}
            {!isLastStep ? (
              <button type="button" onClick={() => setStep(s => s + 1)} className="btn-md btn-primary">
                Continue <ChevronRight size={15} />
              </button>
            ) : (
              <button type="submit" disabled={loading} className="btn-md btn-primary min-w-[140px]">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Saving...
                  </span>
                ) : editMode ? '✓ Update Employee' : '✓ Add Employee'}
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
