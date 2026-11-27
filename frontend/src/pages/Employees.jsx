import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Search, UserPlus, X, Users, SlidersHorizontal } from 'lucide-react';
import EmployeeTable from '../components/EmployeeTable';
import employeeService from '../services/employeeService';
import authService from '../services/authService';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const canManage = authService.getUser()?.role === 'admin'
    && process.env.REACT_APP_DEMO_MODE !== 'true';

  const fetchEmployees = useCallback(async (q = '') => {
    setLoading(true);
    setError('');
    try {
      const res = q ? await employeeService.search(q) : await employeeService.getAll();
      setEmployees(res.data);
    } catch {
      setError('Failed to load employees. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchEmployees(); }, [fetchEmployees]);

  useEffect(() => {
    const t = setTimeout(() => fetchEmployees(query), 400);
    return () => clearTimeout(t);
  }, [query, fetchEmployees]);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?\n\nThis action cannot be undone.`)) return;
    try {
      await employeeService.remove(id);
      setEmployees(prev => prev.filter(e => e._id !== id));
    } catch {
      alert('Failed to delete employee. Please try again.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">

      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Employee Directory</h1>
          <p className="page-subtitle">
            {loading ? 'Loading employee records...' : `${employees.length} employee${employees.length !== 1 ? 'records' : 'record'} found`}
            {query && ` for "${query}"`}
          </p>
        </div>
        {canManage && (
          <Link to="/admin/employees/add" className="btn-md btn-primary">
            <UserPlus size={16} /> Add Employee
          </Link>
        )}
      </div>

      {/* Search bar */}
      <div className="card card-body py-4">
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-lg">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search by name, ID, email, phone, department..."
              className="input pl-10 pr-10"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-0.5 rounded"
              >
                <X size={15} />
              </button>
            )}
          </div>
          {query && (
            <span className="text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full whitespace-nowrap">
              {employees.length} result{employees.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
          ⚠ {error}
        </div>
      )}

      {/* Table */}
      <div className="card overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">
            <div className="skeleton h-10 rounded-xl" />
            {[1,2,3,4,5].map(i => <div key={i} className="skeleton h-14 rounded-xl opacity-70" style={{ opacity: 1 - i * 0.15 }} />)}
          </div>
        ) : (
          <EmployeeTable employees={employees} onDelete={handleDelete} canManage={canManage} />
        )}
      </div>
    </div>
  );
}
