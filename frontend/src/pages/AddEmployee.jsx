import React from 'react';
import { useParams } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { UserPlus } from 'lucide-react';

export default function AddEmployee() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Add New Employee</h1>
          <p className="page-subtitle">Complete the form below to onboard a new team member.</p>
        </div>
      </div>
      <EmployeeForm />
    </div>
  );
}
