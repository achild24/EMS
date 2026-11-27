import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users, UserCheck, UserX, TrendingDown,
  UserPlus, ArrowRight, ArrowUpRight,
  BarChart2, Activity
} from 'lucide-react';
import employeeService from '../services/employeeService';
import authService from '../services/authService';

function StatCard({ icon: Icon, label, value, change, colorClass, bgClass, loading }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</p>
          {loading ? (
            <div className="skeleton h-9 w-16 mt-2 rounded-lg" />
          ) : (
            <p className="text-3xl font-bold text-slate-900 mt-2 tracking-tight">{value}</p>
          )}
        </div>
        <div className={`${bgClass} w-11 h-11 rounded-lg flex items-center justify-center`}>
          <Icon size={22} className={colorClass} />
        </div>
      </div>
      {!loading && (
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs text-slate-400">
          <Activity size={11} />
          <span>Updated in real time</span>
        </div>
      )}
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, active: 0, inactive: 0, resigned: 0, recent: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    employeeService.getDashboard()
      .then(res => setStats(res.data))
      .catch(() => setError('Failed to load dashboard data. Is the backend running?'))
      .finally(() => setLoading(false));
  }, []);

  const statCards = [
    { icon: Users,        label: 'Total Employees', value: stats.total,    colorClass: 'text-blue-600',    bgClass: 'bg-blue-100'   },
    { icon: UserCheck,    label: 'Active Employees', value: stats.active,   colorClass: 'text-emerald-600', bgClass: 'bg-emerald-100'},
    { icon: UserX,        label: 'On Leave / Inactive', value: stats.inactive, colorClass: 'text-amber-600', bgClass: 'bg-amber-100' },
    { icon: TrendingDown, label: 'Separated',        value: stats.resigned, colorClass: 'text-red-600',     bgClass: 'bg-red-100'    },
  ];

  const statusConfig = {
    Active:   { badge: 'badge-active',   dot: 'bg-emerald-500' },
    Inactive: { badge: 'badge-inactive', dot: 'bg-amber-500'   },
    Resigned: { badge: 'badge-resigned', dot: 'bg-red-500'     },
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">

      {/* Page header */}
      <div className="page-header">
        <div>
          <p className="text-sm font-medium text-slate-500">Welcome back, {authService.getUser()?.name || 'Administrator'}</p>
          <h1 className="page-title mt-1">Workforce Overview</h1>
          <p className="page-subtitle">Monitor employee records, status, and recent activity.</p>
        </div>
        <Link to="/admin/employees/add" className="btn-md btn-primary">
          <UserPlus size={16} /> Add Employee
        </Link>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
          ⚠ {error}
        </div>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 animate-children">
        {statCards.map(card => (
          <StatCard key={card.label} {...card} loading={loading} />
        ))}
      </div>

      {/* Activity bar */}
      {!loading && stats.total > 0 && (
        <div className="card card-body">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <BarChart2 size={18} className="text-blue-600" />
              <h2 className="font-semibold text-slate-900">Workforce Distribution</h2>
            </div>
            <span className="text-xs text-slate-400">{stats.total} total</span>
          </div>
          <div className="flex h-5 rounded-full overflow-hidden gap-0.5">
            {[
              { value: stats.active,   color: 'bg-emerald-500', label: 'Active'   },
              { value: stats.inactive, color: 'bg-amber-500',   label: 'Inactive' },
              { value: stats.resigned, color: 'bg-red-500',     label: 'Resigned' },
            ].filter(s => s.value > 0).map(s => (
              <div
                key={s.label}
                className={`${s.color} rounded-sm transition-all duration-700`}
                style={{ width: `${(s.value / stats.total) * 100}%` }}
                title={`${s.label}: ${s.value}`}
              />
            ))}
          </div>
          <div className="flex items-center gap-6 mt-3">
            {[
              { label: 'Active', value: stats.active, color: 'bg-emerald-500' },
              { label: 'Inactive', value: stats.inactive, color: 'bg-amber-500' },
              { label: 'Resigned', value: stats.resigned, color: 'bg-red-500' },
            ].map(s => (
              <div key={s.label} className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className={`w-2 h-2 rounded-full ${s.color}`} />
                {s.label} ({s.value})
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent employees */}
      <div className="card">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div>
            <h2 className="font-semibold text-slate-900">Recently Added</h2>
            <p className="text-xs text-slate-400 mt-0.5">Last 5 employees onboarded</p>
          </div>
          <Link to="/admin/employees" className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 transition-colors">
            View all <ArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <div className="p-6 space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center gap-4">
                <div className="skeleton w-11 h-11 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <div className="skeleton h-4 w-32 rounded" />
                  <div className="skeleton h-3 w-48 rounded" />
                </div>
                <div className="skeleton h-6 w-16 rounded-full" />
              </div>
            ))}
          </div>
        ) : stats.recent.length === 0 ? (
          <div className="p-16 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users size={28} className="text-slate-400" />
            </div>
            <p className="text-slate-500 font-medium">No employees yet</p>
            <p className="text-slate-400 text-sm mt-1">Add your first employee to get started</p>
            <Link to="/admin/employees/add" className="btn-md btn-primary mt-5 inline-flex">
              <UserPlus size={15} /> Add Employee
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {stats.recent.map((emp, i) => {
              const cfg = statusConfig[emp.employmentStatus] || { badge: 'badge', dot: 'bg-slate-400' };
              const initials = `${emp.firstName?.charAt(0) || ''}${emp.lastName?.charAt(0) || ''}`.toUpperCase();
              const bgColors = ['from-blue-400 to-blue-600','from-violet-400 to-violet-600','from-emerald-400 to-emerald-600','from-amber-400 to-amber-600','from-pink-400 to-pink-600'];
              return (
                <Link
                  key={emp._id}
                  to={`/admin/employees/${emp._id}`}
                  className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50/80 transition-colors group"
                >
                  <div className={`avatar-md bg-gradient-to-br ${bgColors[i % bgColors.length]}`}>
                    {initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 group-hover:text-blue-700 transition-colors truncate">
                      {emp.firstName} {emp.lastName}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5 truncate">
                      {emp.designation} · {emp.department}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className={cfg.badge}>
                      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                      {emp.employmentStatus}
                    </span>
                    <span className="text-xs text-slate-400">
                      {new Date(emp.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </span>
                    <ArrowUpRight size={14} className="text-slate-300 group-hover:text-blue-500 transition-colors" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
