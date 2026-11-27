import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Pencil, Trash2, ArrowUpRight } from 'lucide-react';

const statusConfig = {
  Active:   'badge-active',
  Inactive: 'badge-inactive',
  Resigned: 'badge-resigned',
};

const typeConfig = {
  'Full Time': 'badge-fulltime',
  'Part Time': 'badge-parttime',
  Contract:   'badge-contract',
  Intern:     'badge-intern',
};

const bgColors = [
  'from-blue-400 to-blue-600',
  'from-violet-400 to-violet-600',
  'from-emerald-400 to-emerald-600',
  'from-amber-400 to-amber-600',
  'from-pink-400 to-pink-600',
  'from-cyan-400 to-cyan-600',
  'from-rose-400 to-rose-600',
  'from-indigo-400 to-indigo-600',
];

export default function EmployeeTable({ employees, onDelete, canManage = true }) {
  const navigate = useNavigate();

  if (!employees || employees.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <svg className="w-7 h-7 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0" />
          </svg>
        </div>
        <p className="font-semibold text-slate-700">No employees found</p>
        <p className="text-sm text-slate-400 mt-1">Try adjusting your search or add a new employee</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="data-table">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Contact</th>
            <th>Department</th>
            <th>Joining Date</th>
            <th>Type</th>
            <th>Status</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp, i) => {
            const initials = `${emp.firstName?.charAt(0) || ''}${emp.lastName?.charAt(0) || ''}`.toUpperCase();
            const bg = bgColors[i % bgColors.length];
            return (
              <tr key={emp._id} className="group">
                {/* Employee info */}
                <td>
                  <div className="flex items-center gap-3">
                    <div className={`avatar-sm bg-gradient-to-br ${bg}`}>{initials}</div>
                    <div>
                      <button
                        onClick={() => navigate(`/admin/employees/${emp._id}`)}
                        className="text-sm font-semibold text-slate-900 hover:text-blue-700 transition-colors leading-none"
                      >
                        {emp.firstName} {emp.lastName}
                      </button>
                      <p className="text-xs text-slate-400 mt-1 font-mono">{emp.employeeId}</p>
                    </div>
                  </div>
                </td>

                {/* Contact */}
                <td>
                  <p className="text-sm text-slate-700">{emp.email}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{emp.phone}</p>
                </td>

                {/* Department */}
                <td>
                  <p className="text-sm font-medium text-slate-800">{emp.department}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{emp.designation}</p>
                </td>

                {/* Joining date */}
                <td className="text-sm text-slate-600 whitespace-nowrap">
                  {emp.joiningDate
                    ? new Date(emp.joiningDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                    : '—'}
                </td>

                {/* Type */}
                <td>
                  <span className={typeConfig[emp.employmentType] || 'badge bg-slate-100 text-slate-600'}>
                    {emp.employmentType}
                  </span>
                </td>

                {/* Status */}
                <td>
                  <span className={`${statusConfig[emp.employmentStatus] || 'badge bg-slate-100 text-slate-600'} flex items-center gap-1.5 w-fit`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      emp.employmentStatus === 'Active' ? 'bg-emerald-500' :
                      emp.employmentStatus === 'Inactive' ? 'bg-amber-500' : 'bg-red-500'
                    }`} />
                    {emp.employmentStatus}
                  </span>
                </td>

                {/* Actions */}
                <td>
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => navigate(`/admin/employees/${emp._id}`)}
                      className="btn-icon btn-ghost text-blue-600 hover:bg-blue-50"
                      title="View"
                    >
                      <Eye size={15} />
                    </button>
                    {canManage && (
                      <>
                        <button
                          onClick={() => navigate(`/admin/employees/${emp._id}/edit`)}
                          className="btn-icon btn-ghost text-amber-600 hover:bg-amber-50"
                          title="Edit"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          onClick={() => onDelete(emp._id, `${emp.firstName} ${emp.lastName}`)}
                          className="btn-icon btn-ghost text-red-600 hover:bg-red-50"
                          title="Delete"
                        >
                          <Trash2 size={15} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
